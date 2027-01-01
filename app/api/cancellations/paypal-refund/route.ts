import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { allocateRefundAcrossPayments } from "@/lib/refund-allocation";
import { refundPayPalCapture } from "@/lib/paypal";
import { writeAuditLog } from "@/lib/audit";
import { queueNotification } from "@/lib/notifications";

const ACTIVE = ["PENDING", "PROCESSING", "NEEDS_ATTENTION", "PROCESSED"] as const;

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;

  try {
    const body = await request.json();
    const cancellationRequestId = typeof body?.cancellationRequestId === "string" ? body.cancellationRequestId : "";
    if (!cancellationRequestId) return NextResponse.json({ error: "Cancellation request ID is required." }, { status: 400 });

    const cancellation = await prisma.cancellationRequest.findUnique({
      where: { id: cancellationRequestId },
      include: {
        booking: {
          include: {
            customer: true,
            payments: { where: { provider: "PAYPAL", status: "PAID" }, orderBy: { createdAt: "asc" } },
            refunds: { include: { allocations: true } },
          },
        },
        refund: { include: { allocations: true } },
      },
    });
    if (!cancellation) return NextResponse.json({ error: "Cancellation request not found." }, { status: 404 });
    if (cancellation.status !== "APPROVED") return NextResponse.json({ error: "The cancellation must be approved before a PayPal refund can be initiated." }, { status: 409 });
    if (!cancellation.approvedRefundMinor || cancellation.approvedRefundMinor <= 0) return NextResponse.json({ error: "There is no approved refund amount to process." }, { status: 409 });
    if (cancellation.booking.currency.toUpperCase() !== "USD") return NextResponse.json({ error: "PayPal refunds currently support USD booking payments only." }, { status: 409 });
    if (cancellation.refund && cancellation.refund.status !== "FAILED" && cancellation.refund.status !== "VOIDED") {
      return NextResponse.json({ error: `A refund is already ${cancellation.refund.status.toLowerCase()} for this cancellation.` }, { status: 409 });
    }
    if (cancellation.refund) return NextResponse.json({ error: "This cancellation already has a failed refund record. Reconcile its provider status before attempting another refund." }, { status: 409 });

    const payments = cancellation.booking.payments.filter((payment) => payment.providerCaptureId);
    const used = new Map<string, number>();
    for (const payment of payments) used.set(payment.id, 0);
    for (const refund of cancellation.booking.refunds) {
      for (const allocation of refund.allocations) {
        if ((ACTIVE as readonly string[]).includes(allocation.status)) used.set(allocation.paymentId, (used.get(allocation.paymentId) || 0) + allocation.amountMinor);
      }
    }
    const allocations = allocateRefundAcrossPayments({
      refundMinor: cancellation.approvedRefundMinor,
      payments: payments.map((payment) => ({
        paymentId: payment.id,
        transactionReference: payment.providerCaptureId!,
        amountMinor: payment.amountMinor,
        allocatedMinor: used.get(payment.id) || 0,
        currency: payment.currency,
        createdAt: payment.createdAt,
      })),
    });

    const refund = await prisma.refund.create({
      data: {
        bookingId: cancellation.bookingId,
        cancellationRequestId,
        amountMinor: cancellation.approvedRefundMinor,
        currency: cancellation.booking.currency,
        provider: "PAYPAL",
        reference: `PAYPAL-PENDING-${cancellation.id}-${Date.now()}`,
        providerStatus: "initiating",
        status: "PENDING",
        notes: "PayPal refund initiation in progress.",
        allocations: {
          create: allocations.map((allocation) => ({
            paymentId: allocation.paymentId,
            amountMinor: allocation.amountMinor,
            currency: cancellation.booking.currency,
            providerTransactionReference: allocation.transactionReference,
            status: "PENDING",
            providerStatus: "initiating",
          })),
        },
      },
      include: { allocations: true },
    });

    for (const allocation of refund.allocations) {
      try {
        const result = await refundPayPalCapture({
          captureId: allocation.providerTransactionReference,
          amountMinor: allocation.amountMinor,
          currency: allocation.currency,
          requestId: allocation.id,
          note: `Rose Safaris Africa refund for booking ${cancellation.booking.reference}`,
        });
        await prisma.refundAllocation.update({
          where: { id: allocation.id, status: "PENDING" },
          data: {
            providerRefundId: result.id,
            providerStatus: result.status.toLowerCase(),
            status: result.status === "COMPLETED" ? "PROCESSED" : "PROCESSING",
            processedAt: result.status === "COMPLETED" ? new Date() : null,
          },
        });
      } catch (error) {
        console.error("PayPal refund outcome requires reconciliation", { allocationId: allocation.id, message: error instanceof Error ? error.message : "unknown" });
        await prisma.refundAllocation.updateMany({
          where: { id: allocation.id, status: "PENDING", providerRefundId: null },
          data: { status: "NEEDS_ATTENTION", providerStatus: "unknown" },
        });
      }
    }

    const finalState = await prisma.$transaction(async (tx) => {
      const current = await tx.refund.findUnique({ where: { id: refund.id }, include: { allocations: true } });
      if (!current) throw new Error("REFUND_NOT_FOUND");
      const statuses = current.allocations.map((item) => item.status);
      const status = statuses.length && statuses.every((item) => item === "PROCESSED") ? "PROCESSED"
        : statuses.includes("NEEDS_ATTENTION") ? "NEEDS_ATTENTION"
        : statuses.some((item) => item === "PENDING" || item === "PROCESSING") ? "PROCESSING" : "FAILED";
      const updated = await tx.refund.update({
        where: { id: current.id },
        data: {
          status,
          providerStatus: status.toLowerCase(),
          providerRefundId: current.allocations.length === 1 ? current.allocations[0].providerRefundId : null,
          providerTransactionReference: current.allocations.length === 1 ? current.allocations[0].providerTransactionReference : null,
          processedAt: status === "PROCESSED" ? new Date() : null,
        },
      });
      if (status === "PROCESSED") await tx.cancellationRequest.update({ where: { id: cancellationRequestId }, data: { status: "REFUNDED", reviewedAt: new Date(), reviewedByUserId: auth.session?.user.id } });
      return { refund: updated, allocations: current.allocations };
    }, { isolationLevel: "Serializable" });

    await writeAuditLog({
      actorUserId: auth.session?.user.id,
      action: "PAYPAL_REFUND_INITIATED",
      entityType: "Refund",
      entityId: finalState.refund.id,
      metadata: { bookingId: cancellation.bookingId, bookingReference: cancellation.booking.reference, amountMinor: cancellation.approvedRefundMinor, currency: cancellation.booking.currency, allocations: finalState.allocations.map((item) => ({ paymentId: item.paymentId, amountMinor: item.amountMinor, providerRefundId: item.providerRefundId, status: item.status })) },
    });
    await queueNotification({
      type: "CANCELLATION_DECISION",
      recipientEmail: cancellation.booking.customer.email,
      recipientName: cancellation.booking.customer.name,
      subject: `Rose Safaris Africa refund update for ${cancellation.booking.reference}`,
      payload: {
        bookingReference: cancellation.booking.reference,
        status: finalState.refund.status === "PROCESSED" ? "REFUNDED" : "REFUND_PROCESSING",
        message: finalState.refund.status === "PROCESSED" ? "Your approved refund has been processed by PayPal." : "Your approved refund has been submitted to PayPal or requires provider-status review.",
        portalUrl: `${(process.env.BETTER_AUTH_URL || process.env.URL || "https://rosesafarisafrica.com").replace(/\/$/, "")}/account`,
      },
      dedupeKey: `PAYPAL_REFUND:${finalState.refund.id}:${finalState.refund.status}`,
    }).catch((error) => console.error("PayPal refund notification error", error));

    return NextResponse.json({ refund: finalState.refund, allocations: finalState.allocations }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    console.error("PayPal refund initiation failed", { message });
    if (message === "INSUFFICIENT_REFUNDABLE_PAYMENT_CAPACITY") return NextResponse.json({ error: "The approved refund exceeds the remaining amount available across captured PayPal payments." }, { status: 409 });
    if (message === "PAYPAL_NOT_CONFIGURED") return NextResponse.json({ error: "PayPal is not configured for refunds." }, { status: 503 });
    return NextResponse.json({ error: "Unable to initiate the PayPal refund. Review the refund ledger before retrying." }, { status: 500 });
  }
}
