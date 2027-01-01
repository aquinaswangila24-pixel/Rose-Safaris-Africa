ALTER TYPE "PaymentProvider" ADD VALUE 'PAYPAL';
ALTER TABLE "Payment" ADD COLUMN "providerCaptureId" TEXT;
CREATE UNIQUE INDEX "Payment_providerCaptureId_key" ON "Payment"("providerCaptureId");
ALTER TYPE "PaymentMethod" ADD VALUE 'PAYPAL';
