import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPayPalOrder, capturePayPalOrder } from "@/lib/paypal";
import { settlePayment } from "@/lib/payment-settlement";
import { assessBookingPaymentIntegrity } from "@/lib/booking-payment-integrity";
import { queueNotification } from "@/lib/notifications";
import { writeAuditLog } from "@/lib/audit";
import { CANCELLATION_POLICY_PATH, CURRENT_CANCELLATION_POLICY_VERSION, CURRENT_TERMS_VERSION, TERMS_PATH } from "@/lib/policies";

export const runtime = "nodejs";

function minor(value: unknown) {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.round(parsed * 100);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const paymentId = url.searchParams.get("paymentId") || "";
  const orderId = url.searchParams.get("token") || "";
  const baseUrl = (process.env.BETTER_AUTH_URL || process.env.URL || "https://rosesafarisafrica.com").replace(/\/$/, "");
  if (!paymentId || !orderId) return NextResponse.redirect(new URL("/account?payment=unverified", baseUrl));

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.email) return NextResponse.redirect(new URL("/account?payment=sign-in-required", baseUrl));

  try {
    const payment = await prisma.payment.findFirst({
      where: { id: paymentId, transactionId: orderId, provider: "PAYPAL" },
      include: { booking: { include: { customer: true } } },
    });
    if (!payment) return NextResponse.redirect(new URL("/account?payment=not-found", baseUrl));
    const ownsBooking = payment.booking.customer.userId === session.user.id ||
      (!payment.booking.customer.userId && payment.booking.customer.email.toLowerCase() === session.user.email.toLowerCase());
    if (!ownsBooking) return NextResponse.redirect(new URL("/account?payment=not-found", baseUrl));

    const order = await getPayPalOrder(orderId);
    const purchaseUnit = order.purchase_units?.[0];
    const expectedAmount = (payment.amountMinor / 100).toFixed(2);
    if (
      purchaseUnit?.custom_id !== payment.bookingId ||
      purchaseUnit?.invoice_id !== payment.id ||
      String(purchaseUnit?.amount?.currency_code || "").toUpperCase() !== payment.currency.toUpperCase() ||
      String(purchaseUnit?.amount?.value || "") !== expectedAmount
    ) {
      console.error("PayPal order did not match local booking payment", { paymentId, orderId });
      return NextResponse.redirect(new URL("/account?payment=verification-required", baseUrl));
    }

    let captured = order;
    if (order.status === "APPROVED") captured = await capturePayPalOrder(orderId, payment.id);
    const capture = captured.purchase_units?.[0]?.payments?.captures?.[0];
    const captureId = typeof capture?.id === "string" ? capture.id : "";
    if (
      captured.status !== "COMPLETED" ||
      capture?.status !== "COMPLETED" ||
      !captureId ||
      minor(capture?.amount?.value) !== payment.amountMinor ||
      String(capture?.amount?.currency_code || "").toUpperCase() !== payment.currency.toUpperCase()
    ) {
      return NextResponse.redirect(new URL("/account?payment=pending", baseUrl));
    }

    const settlement = await prisma.$transaction(async (tx) => {
      const current = await tx.payment.findUnique({ where: { id: payment.id } });
      if (!current) throw new Error("PAYMENT_NOT_FOUND");
      if (current.status === "PAID") return { duplicate: true, remainingMinor: 0, fullyPaid: false };
      if (current.provider !== "PAYPAL" || current.transactionId !== orderId) throw new Error("PAYMENT_PROVIDER_MISMATCH");
      const booking = await tx.booking.findUnique({ where: { id: current.bookingId } });
      if (!booking || booking.status === "CANCELLED") throw new Error("BOOKING_NOT_PAYABLE");
      const paidPayments = await tx.payment.findMany({
        where: { bookingId: booking.id, status: "PAID" },
        select: { amountMinor: true, currency: true },
      });
      const integrity = assessBookingPaymentIntegrity({
        totalMinor: booking.totalMinor,
        depositMinor: booking.depositMinor,
        balanceMinor: booking.balanceMinor,
        bookingCurrency: booking.currency,
        paidPayments,
      });
      if (!integrity.ok) throw new Error(integrity.error);
      const result = settlePayment({
        bookingTotalMinor: booking.totalMinor,
        bookingDepositMinor: booking.depositMinor,
        bookingBalanceMinor: booking.balanceMinor,
        alreadyPaidMinor: integrity.paidMinor,
        incomingAmountMinor: current.amountMinor,
      });
      await tx.payment.update({
        where: { id: current.id },
        data: { status: "PAID", providerCaptureId: captureId, receivedAt: capture.create_time ? new Date(capture.create_time) : new Date() },
      });
      await tx.booking.update({
        where: { id: booking.id },
        data: { balanceMinor: result.remainingMinor, status: result.fullyPaid ? "CONFIRMED" : booking.status },
      });
      return { duplicate: false, remainingMinor: result.remainingMinor, fullyPaid: result.fullyPaid };
    }, { isolationLevel: "Serializable" });

    if (!settlement.duplicate) {
      const policyPayload = {
        termsUrl: `${baseUrl}${TERMS_PATH}`,
        cancellationUrl: `${baseUrl}${CANCELLATION_POLICY_PATH}`,
        policyVersion: `Terms ${CURRENT_TERMS_VERSION}; Cancellation ${CURRENT_CANCELLATION_POLICY_VERSION}`,
      };
      await queueNotification({
        type: "PAYMENT_RECEIVED",
        recipientEmail: payment.booking.customer.email,
        recipientName: payment.booking.customer.name,
        subject: "Payment received by Rose Safaris Africa",
        payload: {
          bookingReference: payment.booking.reference,
          remainingFormatted: `${payment.currency} ${(settlement.remainingMinor / 100).toFixed(2)}`,
          portalUrl: `${baseUrl}/account`,
          ...policyPayload,
        },
        dedupeKey: `PAYMENT_RECEIVED:${payment.id}`,
      }).catch((error) => console.error("PayPal payment notification error", error));
      if (settlement.fullyPaid) {
        await queueNotification({
          type: "BOOKING_CONFIRMED",
          recipientEmail: payment.booking.customer.email,
          recipientName: payment.booking.customer.name,
          subject: "Your Rose Safaris Africa booking is confirmed",
          payload: { bookingReference: payment.booking.reference, portalUrl: `${baseUrl}/account`, ...policyPayload },
          dedupeKey: `BOOKING_CONFIRMED:${payment.booking.id}`,
        }).catch((error) => console.error("PayPal booking confirmation notification error", error));
      }
      await writeAuditLog({
        action: "PAYPAL_PAYMENT_CAPTURED",
        entityType: "Payment",
        entityId: payment.id,
        metadata: { bookingId: payment.bookingId, orderId, captureId, amountMinor: payment.amountMinor, currency: payment.currency },
      }).catch((error) => console.error("PayPal payment audit error", error));
    }
    return NextResponse.redirect(new URL(`/account?reference=${encodeURIComponent(orderId)}`, baseUrl));
  } catch (error) {
    console.error("PayPal capture callback failed", { paymentId, orderId, message: error instanceof Error ? error.message : "unknown" });
    return NextResponse.redirect(new URL("/account?payment=verification-required", baseUrl));
  }
}
