import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPayPalWebhook, getPayPalOrder, capturePayPalOrder } from "@/lib/paypal";
import { settlePayment } from "@/lib/payment-settlement";
import { assessBookingPaymentIntegrity } from "@/lib/booking-payment-integrity";
import { writeAuditLog } from "@/lib/audit";
import { queueNotification } from "@/lib/notifications";
import { CANCELLATION_POLICY_PATH, CURRENT_CANCELLATION_POLICY_VERSION, CURRENT_TERMS_VERSION, TERMS_PATH } from "@/lib/policies";

export const runtime = "nodejs";
const MAX_WEBHOOK_BYTES = 256 * 1024;

async function readBody(request: Request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_WEBHOOK_BYTES) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > MAX_WEBHOOK_BYTES) { await reader.cancel(); return null; }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(bytes);
}

function minor(value: unknown) {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed * 100) : null;
}

async function recordFinanceException(input: { code: string; entityType: string; entityId: string; bookingId?: string; message: string; details: unknown }) {
  await prisma.financeException.upsert({
    where: { code_entityType_entityId: { code: input.code, entityType: input.entityType, entityId: input.entityId } },
    create: {
      code: input.code,
      severity: "HIGH",
      status: "OPEN",
      entityType: input.entityType,
      entityId: input.entityId,
      bookingId: input.bookingId,
      message: input.message,
      details: input.details as any,
    },
    update: { lastDetectedAt: new Date(), status: "OPEN", details: input.details as any, message: input.message },
  });
}

export async function POST(request: Request) {
  const raw = await readBody(request);
  if (raw === null) return NextResponse.json({ error: "Webhook payload too large." }, { status: 413 });
  let event: any;
  try { event = JSON.parse(raw || "{}"); } catch { return NextResponse.json({ error: "Invalid webhook payload." }, { status: 400 }); }

  try {
    const verified = await verifyPayPalWebhook(request.headers, event);
    if (!verified) return NextResponse.json({ error: "Invalid PayPal webhook signature." }, { status: 401 });

    const eventType = typeof event.event_type === "string" ? event.event_type : "";
    const eventId = typeof event.id === "string" ? event.id : "";
    const resource = event.resource || {};

    if (eventType === "PAYMENT.CAPTURE.COMPLETED" || eventType === "CHECKOUT.ORDER.APPROVED") {
      const eventCaptureId = eventType === "PAYMENT.CAPTURE.COMPLETED" && typeof resource.id === "string" ? resource.id : null;
      const orderId = eventType === "CHECKOUT.ORDER.APPROVED" ? resource.id : resource.supplementary_data?.related_ids?.order_id;
      if (typeof orderId !== "string" || !orderId) return NextResponse.json({ error: "PayPal order event is missing its order identifier." }, { status: 400 });

      const payment = await prisma.payment.findFirst({
        where: { transactionId: orderId, provider: "PAYPAL" },
        include: { booking: { include: { customer: true } } },
      });
      if (!payment) {
        await recordFinanceException({ code: "PAYPAL_CAPTURE_UNMATCHED", entityType: "PayPalCapture", entityId: eventCaptureId || orderId, message: "A verified PayPal capture could not be matched to a local payment.", details: { eventId, orderId, captureId: eventCaptureId } });
        return NextResponse.json({ ok: true, reviewRequired: true });
      }

      const order = await getPayPalOrder(orderId);
      const capturedOrder = order.status === "APPROVED" ? await capturePayPalOrder(orderId, payment.id) : order;
      const unit = capturedOrder.purchase_units?.[0];
      const capture = unit?.payments?.captures?.[0];
      const captureId = typeof capture?.id === "string" ? capture.id : "";
      const remoteAmount = minor(capture?.amount?.value);
      const remoteCurrency = String(capture?.amount?.currency_code || "").toUpperCase();
      if (
        capturedOrder.status !== "COMPLETED" ||
        !captureId ||
        (eventCaptureId && eventCaptureId !== captureId) ||
        capture?.status !== "COMPLETED" ||
        unit?.custom_id !== payment.bookingId ||
        unit?.invoice_id !== payment.id ||
        String(unit?.amount?.currency_code || "").toUpperCase() !== payment.currency.toUpperCase() ||
        String(unit?.amount?.value || "") !== (payment.amountMinor / 100).toFixed(2) ||
        remoteAmount !== payment.amountMinor ||
        remoteCurrency !== payment.currency.toUpperCase()
      ) {
        await recordFinanceException({ code: "PAYPAL_CAPTURE_MISMATCH", entityType: "Payment", entityId: payment.id, bookingId: payment.bookingId, message: "PayPal capture details do not match the booking payment ledger.", details: { eventId, orderId, captureId, remoteAmount, currency: remoteCurrency } });
        return NextResponse.json({ ok: true, reviewRequired: true });
      }

      const result = await prisma.$transaction(async (tx) => {
        const current = await tx.payment.findUnique({ where: { id: payment.id } });
        if (!current) throw new Error("PAYMENT_NOT_FOUND");
        if (current.status === "PAID") {
          if (current.providerCaptureId && current.providerCaptureId !== captureId) throw new Error("CAPTURE_ID_MISMATCH");
          return { duplicate: true, remainingMinor: 0, fullyPaid: false };
        }
        if (current.provider !== "PAYPAL" || current.transactionId !== orderId) throw new Error("PROVIDER_MISMATCH");
        const booking = await tx.booking.findUnique({ where: { id: current.bookingId } });
        if (!booking || booking.status === "CANCELLED") throw new Error("BOOKING_NOT_PAYABLE");
        const paidPayments = await tx.payment.findMany({ where: { bookingId: booking.id, status: "PAID" }, select: { amountMinor: true, currency: true } });
        const integrity = assessBookingPaymentIntegrity({
          totalMinor: booking.totalMinor,
          depositMinor: booking.depositMinor,
          balanceMinor: booking.balanceMinor,
          bookingCurrency: booking.currency,
          paidPayments,
        });
        if (!integrity.ok) throw new Error(integrity.error);
        const settled = settlePayment({
          bookingTotalMinor: booking.totalMinor,
          bookingDepositMinor: booking.depositMinor,
          bookingBalanceMinor: booking.balanceMinor,
          alreadyPaidMinor: integrity.paidMinor,
          incomingAmountMinor: current.amountMinor,
        });
        await tx.payment.update({ where: { id: current.id }, data: { status: "PAID", providerCaptureId: captureId, receivedAt: capture.create_time ? new Date(capture.create_time) : new Date() } });
        await tx.booking.update({ where: { id: booking.id }, data: { balanceMinor: settled.remainingMinor, status: settled.fullyPaid ? "CONFIRMED" : booking.status } });
        return { duplicate: false, remainingMinor: settled.remainingMinor, fullyPaid: settled.fullyPaid };
      }, { isolationLevel: "Serializable" });

      if (!result.duplicate) {
        const baseUrl = (process.env.BETTER_AUTH_URL || process.env.URL || "https://rosesafarisafrica.com").replace(/\/$/, "");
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
          payload: { bookingReference: payment.booking.reference, remainingFormatted: `${payment.currency} ${(result.remainingMinor / 100).toFixed(2)}`, portalUrl: `${baseUrl}/account`, ...policyPayload },
          dedupeKey: `PAYMENT_RECEIVED:${payment.id}`,
        }).catch((error) => console.error("PayPal webhook notification error", error));
        if (result.fullyPaid) {
          await queueNotification({
            type: "BOOKING_CONFIRMED",
            recipientEmail: payment.booking.customer.email,
            recipientName: payment.booking.customer.name,
            subject: "Your Rose Safaris Africa booking is confirmed",
            payload: { bookingReference: payment.booking.reference, portalUrl: `${baseUrl}/account`, ...policyPayload },
            dedupeKey: `BOOKING_CONFIRMED:${payment.booking.id}`,
          }).catch((error) => console.error("PayPal booking confirmation notification error", error));
        }
        await writeAuditLog({ action: "PAYPAL_PAYMENT_CAPTURED", entityType: "Payment", entityId: payment.id, metadata: { eventId, orderId, captureId, amountMinor: payment.amountMinor, currency: payment.currency } });
      }
      return NextResponse.json({ ok: true, duplicate: result.duplicate });
    }

    if (eventType === "PAYMENT.CAPTURE.DENIED" || eventType === "PAYMENT.CAPTURE.DECLINED") {
      const orderId = resource.supplementary_data?.related_ids?.order_id;
      if (typeof orderId === "string") {
        await prisma.payment.updateMany({ where: { transactionId: orderId, provider: "PAYPAL", status: "PENDING" }, data: { status: "FAILED" } });
      }
      return NextResponse.json({ ok: true });
    }

    if (eventType === "PAYMENT.CAPTURE.REFUNDED" || eventType === "PAYMENT.CAPTURE.REVERSED") {
      const captureId = typeof resource.id === "string" ? resource.id : event.resource?.supplementary_data?.related_ids?.capture_id;
      if (typeof captureId === "string") {
        const payment = await prisma.payment.findFirst({ where: { providerCaptureId: captureId }, include: { booking: true } });
        if (payment) await recordFinanceException({
          code: eventType === "PAYMENT.CAPTURE.REFUNDED" ? "PAYPAL_REFUND_WEBHOOK_REVIEW" : "PAYPAL_CAPTURE_REVERSAL",
          entityType: "Payment",
          entityId: payment.id,
          bookingId: payment.bookingId,
          message: eventType === "PAYMENT.CAPTURE.REFUNDED" ? "PayPal reports a capture refund; reconcile it against the approved refund ledger." : "PayPal reports a capture reversal; finance review is required.",
          details: { eventId, captureId, resource },
        });
      }
      return NextResponse.json({ ok: true, reviewRequired: true });
    }

    if (eventType.startsWith("CUSTOMER.DISPUTE.")) {
      const disputeId = typeof resource.dispute_id === "string" ? resource.dispute_id : typeof resource.id === "string" ? resource.id : eventId;
      if (eventType === "CUSTOMER.DISPUTE.RESOLVED") {
        const resolved = await prisma.financeException.updateMany({
          where: { entityType: "PayPalDispute", entityId: disputeId, status: "OPEN" },
          data: { status: "RESOLVED", resolvedAt: new Date(), resolutionNote: "PayPal reported that the customer dispute was resolved.", lastDetectedAt: new Date() },
        });
        if (resolved.count === 0) {
          await prisma.financeException.upsert({
            where: { code_entityType_entityId: { code: "PAYPAL_DISPUTE_RESOLVED", entityType: "PayPalDispute", entityId: disputeId } },
            create: {
              code: "PAYPAL_DISPUTE_RESOLVED",
              severity: "INFO",
              status: "RESOLVED",
              entityType: "PayPalDispute",
              entityId: disputeId,
              message: "PayPal reported that the customer dispute was resolved.",
              details: { eventId, eventType, resource },
              resolvedAt: new Date(),
              resolutionNote: "Resolved by PayPal webhook.",
            },
            update: { status: "RESOLVED", resolvedAt: new Date(), lastDetectedAt: new Date(), details: { eventId, eventType, resource } },
          });
        }
        await writeAuditLog({ action: "PAYPAL_DISPUTE_RESOLVED", entityType: "PayPalDispute", entityId: disputeId, metadata: { eventId, eventType } });
        return NextResponse.json({ ok: true, resolved: true });
      }
      await recordFinanceException({
        code: "PAYPAL_DISPUTE_REVIEW",
        entityType: "PayPalDispute",
        entityId: disputeId,
        message: "A PayPal customer dispute requires review in the PayPal Resolution Centre.",
        details: { eventId, eventType, resource },
      });
      return NextResponse.json({ ok: true, reviewRequired: true });
    }

    // Approval and order lifecycle notifications are informational only.
    // Payment settlement is deliberately based on a verified capture event.
    return NextResponse.json({ ok: true, ignored: true, eventType });
  } catch (error) {
    console.error("PayPal webhook processing failed", { eventType: event.event_type, eventId: event.id, message: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Unable to process PayPal webhook." }, { status: 500 });
  }
}
