import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { enforceRateLimit, requestIp } from "@/lib/rate-limit";
import { BOOKING_CURRENCY } from "@/lib/currency";
import { createPayPalOrder } from "@/lib/paypal";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const limit = await enforceRateLimit(`checkout:${requestIp(request)}`, 10, 60);
  if (!limit.allowed) return NextResponse.json({ error: "Too many payment attempts. Please try again shortly." }, { status: 429, headers: { "Retry-After": String(limit.retryAfter) } });

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.email) return NextResponse.json({ error: "You must be signed in to make a payment." }, { status: 401 });

  if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
    return NextResponse.json({ error: "PayPal payments are not configured yet." }, { status: 503 });
  }

  // The Netlify plan does not provide separate sandbox credentials. Fail closed
  // on deploy previews and local hosts so production Live credentials cannot be
  // used outside the canonical Rose Safaris domain.
  if ((process.env.PAYPAL_ENVIRONMENT || "live").toLowerCase() === "live") {
    const rawHost = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0].trim();
    const host = rawHost.replace(/:\\d+$/, "").toLowerCase();
    if (!["rosesafarisafrica.com", "www.rosesafarisafrica.com"].includes(host)) {
      return NextResponse.json({ error: "Live PayPal checkout is available only on the Rose Safaris Africa production website." }, { status: 503 });
    }
  }

  let paymentId = "";
  let bookingSnapshot: { id: string; reference: string; currency: string } | null = null;
  let amountMinor = 0;
  const localReference = `RSA-PAYPAL-${randomUUID().replace(/-/g, "").toUpperCase()}`;

  try {
    const body = await request.json();
    const bookingId = typeof body.bookingId === "string" ? body.bookingId : "";
    const requestedAmount = Number(body.amountMinor);
    if (!bookingId) return NextResponse.json({ error: "Booking is required." }, { status: 400 });

    const customer = await prisma.customer.findFirst({
      where: { OR: [{ userId: session.user.id }, { userId: null, email: session.user.email }] },
      orderBy: { userId: "desc" },
    });
    if (!customer) return NextResponse.json({ error: "Customer profile not found." }, { status: 404 });

    const booking = await prisma.booking.findFirst({ where: { id: bookingId, customerId: customer.id } });
    if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    if (booking.status === "CANCELLED") return NextResponse.json({ error: "Cancelled bookings cannot be paid online." }, { status: 409 });
    if (booking.currency.toUpperCase() !== BOOKING_CURRENCY) return NextResponse.json({ error: "This booking currency is not supported by PayPal checkout." }, { status: 409 });
    if (booking.balanceMinor <= 0) return NextResponse.json({ error: "This booking is already fully paid." }, { status: 409 });

    bookingSnapshot = { id: booking.id, reference: booking.reference, currency: booking.currency };
    await prisma.$transaction(async (tx) => {
      const locked = await tx.booking.update({ where: { id: booking.id }, data: { updatedAt: new Date() } });
      if (locked.status === "CANCELLED" || locked.balanceMinor <= 0) throw new Error("BOOKING_NOT_PAYABLE");

      const paid = await tx.payment.aggregate({ where: { bookingId: booking.id, status: "PAID" }, _sum: { amountMinor: true } });
      const expected = (paid._sum.amountMinor ?? 0) === 0 ? locked.depositMinor : locked.balanceMinor;
      amountMinor = Number.isInteger(requestedAmount) && requestedAmount > 0 ? requestedAmount : expected;
      if (amountMinor !== expected || amountMinor <= 0 || amountMinor > locked.totalMinor) throw new Error("PAYMENT_AMOUNT_MISMATCH");

      // A pending PayPal order may still be approved and captured later. Do not
      // expire it based only on age; that could allow two live charges for one booking.
      // Legacy Paystack attempts are also held until the historical provider is reconciled.
      const pending = await tx.payment.findFirst({
        where: { bookingId: booking.id, provider: { in: ["PAYPAL", "PAYSTACK"] }, status: "PENDING" },
        orderBy: { createdAt: "desc" },
        select: { id: true, provider: true },
      });
      if (pending) throw new Error(pending.provider === "PAYSTACK" ? "LEGACY_PAYSTACK_PAYMENT_PENDING" : "PAYMENT_IN_PROGRESS");

      const created = await tx.payment.create({
        data: {
          bookingId: booking.id,
          amountMinor,
          currency: BOOKING_CURRENCY,
          providerAmountMinor: amountMinor,
          providerCurrency: BOOKING_CURRENCY,
          fxRateBps: 10000,
          method: "PAYPAL",
          provider: "PAYPAL",
          status: "PENDING",
          transactionId: localReference,
        },
      });
      paymentId = created.id;
    }, { isolationLevel: "Serializable" });

    const baseUrl = (process.env.BETTER_AUTH_URL || process.env.URL || "https://rosesafarisafrica.com").replace(/\/$/, "");
    const order = await createPayPalOrder({
      paymentId,
      bookingId: bookingSnapshot.id,
      bookingReference: bookingSnapshot.reference,
      amountMinor,
      currency: BOOKING_CURRENCY,
      customerEmail: session.user.email,
      returnUrl: `${baseUrl}/api/payments/paypal/capture?paymentId=${encodeURIComponent(paymentId)}`,
      cancelUrl: `${baseUrl}/account?payment=cancelled`,
    });
    await prisma.payment.update({ where: { id: paymentId, status: "PENDING" }, data: { transactionId: order.id } });
    return NextResponse.json({ authorizationUrl: order.approvalUrl, orderId: order.id, reference: order.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (paymentId) await prisma.payment.updateMany({ where: { id: paymentId, status: "PENDING", transactionId: localReference }, data: { status: "FAILED" } }).catch(() => undefined);
    if (message === "PAYMENT_IN_PROGRESS") return NextResponse.json({ error: "A PayPal payment is already in progress for this booking. Please check your payment status before trying again." }, { status: 409 });
    if (message === "LEGACY_PAYSTACK_PAYMENT_PENDING") return NextResponse.json({ error: "An earlier Paystack payment is still awaiting confirmation. Please verify or contact Rose Safaris Africa before starting another payment, to avoid a duplicate charge." }, { status: 409 });
    if (message === "BOOKING_NOT_PAYABLE") return NextResponse.json({ error: "This booking is no longer available for payment." }, { status: 409 });
    if (message === "PAYMENT_AMOUNT_MISMATCH") return NextResponse.json({ error: "Please pay the current deposit or remaining balance shown for this booking." }, { status: 400 });
    console.error("PayPal checkout initialization failed", { message });
    return NextResponse.json({ error: message === "PAYPAL_NOT_CONFIGURED" ? "PayPal is not configured yet." : "Unable to start PayPal checkout. Please try again shortly." }, { status: message === "PAYPAL_NOT_CONFIGURED" ? 503 : 502 });
  }
}
