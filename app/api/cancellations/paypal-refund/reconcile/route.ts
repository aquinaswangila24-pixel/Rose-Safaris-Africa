import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { paypalRequest } from "@/lib/paypal";
import { writeAuditLog } from "@/lib/audit";

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  try {
    const body = await request.json();
    const refundId = typeof body?.refundId === "string" ? body.refundId : "";
    if (!refundId) return NextResponse.json({ error: "Refund ID is required." }, { status: 400 });
    const existing = await prisma.refund.findUnique({ where: { id: refundId }, include: { allocations: true, cancellationRequest: true } });
    if (!existing) return NextResponse.json({ error: "Refund not found." }, { status: 404 });
    if (existing.provider !== "PAYPAL") return NextResponse.json({ error: "This is not a PayPal refund." }, { status: 409 });

    const reconciled = [];
    for (const allocation of existing.allocations) {
      if (allocation.status === "PROCESSED") continue;
      if (!allocation.providerRefundId) continue;
      const remote = await paypalRequest<Record<string, any>>(`/v2/payments/refunds/${encodeURIComponent(allocation.providerRefundId)}`);
      const amountMinor = Math.round(Number(remote.amount?.value) * 100);
      if (
        !Number.isInteger(amountMinor) ||
        amountMinor !== allocation.amountMinor ||
        String(remote.amount?.currency_code || "").toUpperCase() !== allocation.currency.toUpperCase() ||
        remote.id !== allocation.providerRefundId
      ) return NextResponse.json({ error: "PayPal refund details do not match the internal refund allocation." }, { status: 409 });
      const remoteStatus = String(remote.status || "").toUpperCase();
      const status = remoteStatus === "COMPLETED" ? "PROCESSED"
        : remoteStatus === "PENDING" ? "PROCESSING"
        : remoteStatus === "CANCELLED" ? "FAILED" : "NEEDS_ATTENTION";
      await prisma.refundAllocation.update({
        where: { id: allocation.id },
        data: { providerStatus: remoteStatus.toLowerCase(), status, processedAt: status === "PROCESSED" ? allocation.processedAt ?? new Date() : allocation.processedAt },
      });
      reconciled.push({ allocationId: allocation.id, providerRefundId: remote.id, status });
    }

    const result = await prisma.$transaction(async (tx) => {
      const current = await tx.refund.findUnique({ where: { id: refundId }, include: { allocations: true, cancellationRequest: true } });
      if (!current) throw new Error("REFUND_NOT_FOUND");
      const statuses = current.allocations.map((item) => item.status);
      const status = statuses.length && statuses.every((item) => item === "PROCESSED") ? "PROCESSED"
        : statuses.includes("NEEDS_ATTENTION") ? "NEEDS_ATTENTION"
        : statuses.some((item) => item === "PENDING" || item === "PROCESSING") ? "PROCESSING"
        : statuses.includes("FAILED") ? "FAILED" : "PENDING";
      const updated = await tx.refund.update({
        where: { id: current.id },
        data: {
          status,
          providerStatus: status.toLowerCase(),
          providerRefundId: current.allocations.length === 1 ? current.allocations[0].providerRefundId : null,
          providerTransactionReference: current.allocations.length === 1 ? current.allocations[0].providerTransactionReference : null,
          processedAt: status === "PROCESSED" ? current.processedAt ?? new Date() : current.processedAt,
        },
      });
      if (status === "PROCESSED" && current.cancellationRequest.status === "APPROVED") {
        await tx.cancellationRequest.update({ where: { id: current.cancellationRequestId }, data: { status: "REFUNDED", reviewedAt: new Date(), reviewedByUserId: auth.session?.user.id } });
      }
      return { refund: updated, allocations: current.allocations };
    }, { isolationLevel: "Serializable" });

    await writeAuditLog({ actorUserId: auth.session?.user.id, action: "PAYPAL_REFUND_RECONCILED", entityType: "Refund", entityId: result.refund.id, metadata: { status: result.refund.status, providerStatus: result.refund.providerStatus, reconciled } });
    return NextResponse.json({ refund: result.refund, allocations: result.allocations, reconciled: true });
  } catch (error) {
    console.error("PayPal refund reconciliation failed", { message: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Unable to reconcile the PayPal refund." }, { status: 502 });
  }
}
