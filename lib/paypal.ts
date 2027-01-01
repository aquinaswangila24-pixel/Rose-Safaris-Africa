import { randomUUID } from "node:crypto";

type PayPalEnvironment = "live" | "sandbox";
type PayPalObject = Record<string, any>;

function config() {
  const environment = (process.env.PAYPAL_ENVIRONMENT || "live").toLowerCase();
  if (environment !== "live" && environment !== "sandbox") throw new Error("PAYPAL_ENVIRONMENT_INVALID");
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new Error("PAYPAL_NOT_CONFIGURED");
  return {
    environment: environment as PayPalEnvironment,
    baseUrl: environment === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com",
    clientId,
    clientSecret,
  };
}

let tokenCache: { token: string; expiresAt: number; baseUrl: string } | null = null;

export async function getPayPalAccessToken() {
  const c = config();
  if (tokenCache && tokenCache.baseUrl === c.baseUrl && tokenCache.expiresAt > Date.now() + 60_000) return tokenCache.token;
  const response = await fetch(`${c.baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${c.clientId}:${c.clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const body = await response.json().catch(() => ({})) as PayPalObject;
  if (!response.ok || typeof body.access_token !== "string") {
    console.error("PayPal OAuth failed", { status: response.status, name: body.name, message: body.error_description || body.message });
    throw new Error("PAYPAL_AUTHENTICATION_FAILED");
  }
  tokenCache = { token: body.access_token, expiresAt: Date.now() + Number(body.expires_in || 300) * 1000, baseUrl: c.baseUrl };
  return body.access_token as string;
}

export async function paypalRequest<T = PayPalObject>(path: string, init: RequestInit = {}): Promise<T> {
  const c = config();
  const token = await getPayPalAccessToken();
  const response = await fetch(`${c.baseUrl}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.headers || {}),
    },
    cache: "no-store",
    signal: init.signal || AbortSignal.timeout(20_000),
  });
  const raw = await response.text();
  let body: PayPalObject = {};
  try { body = raw ? JSON.parse(raw) as PayPalObject : {}; } catch { /* handled below */ }
  if (!response.ok) {
    console.error("PayPal API request failed", { path, status: response.status, name: body.name, issue: body.details?.[0]?.issue });
    const error = new Error("PAYPAL_API_REQUEST_FAILED") as Error & { status?: number; issue?: string };
    error.status = response.status;
    error.issue = body.details?.[0]?.issue;
    throw error;
  }
  return body as T;
}

export async function createPayPalOrder(input: {
  paymentId: string;
  bookingId: string;
  bookingReference: string;
  amountMinor: number;
  currency: string;
  customerEmail: string;
  returnUrl: string;
  cancelUrl: string;
}) {
  const value = (input.amountMinor / 100).toFixed(2);
  const order = await paypalRequest<PayPalObject>("/v2/checkout/orders", {
    method: "POST",
    headers: { "PayPal-Request-Id": `rsa-${input.paymentId}`, Prefer: "return=representation" },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [{
        reference_id: input.paymentId,
        custom_id: input.bookingId,
        invoice_id: input.paymentId,
        description: `Rose Safaris Africa booking ${input.bookingReference}`,
        amount: { currency_code: input.currency.toUpperCase(), value },
      }],
      payment_source: {
        paypal: {
          experience_context: {
            brand_name: "Rose Safaris Africa",
            user_action: "PAY_NOW",
            return_url: input.returnUrl,
            cancel_url: input.cancelUrl,
          },
        },
      },
    }),
  });
  const approval = Array.isArray(order.links) ? order.links.find((link: PayPalObject) => link.rel === "payer-action" || link.rel === "approve") : null;
  if (typeof order.id !== "string" || !approval || typeof approval.href !== "string") throw new Error("PAYPAL_APPROVAL_LINK_MISSING");
  return { id: order.id as string, approvalUrl: approval.href as string };
}

export async function getPayPalOrder(orderId: string) {
  return paypalRequest<PayPalObject>(`/v2/checkout/orders/${encodeURIComponent(orderId)}`);
}

export async function capturePayPalOrder(orderId: string, paymentId: string) {
  return paypalRequest<PayPalObject>(`/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: "POST",
    headers: { "PayPal-Request-Id": `rsa-capture-${paymentId}`, Prefer: "return=representation" },
    body: "{}",
  });
}

export async function verifyPayPalWebhook(headers: Headers, event: PayPalObject) {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!webhookId) throw new Error("PAYPAL_WEBHOOK_NOT_CONFIGURED");
  const required = {
    auth_algo: headers.get("paypal-auth-algo"),
    cert_url: headers.get("paypal-cert-url"),
    transmission_id: headers.get("paypal-transmission-id"),
    transmission_sig: headers.get("paypal-transmission-sig"),
    transmission_time: headers.get("paypal-transmission-time"),
  };
  if (Object.values(required).some((value) => !value)) return false;
  const result = await paypalRequest<PayPalObject>("/v1/notifications/verify-webhook-signature", {
    method: "POST",
    body: JSON.stringify({
      ...required,
      webhook_id: webhookId,
      webhook_event: event,
    }),
  });
  return result.verification_status === "SUCCESS";
}

export async function refundPayPalCapture(input: {
  captureId: string;
  amountMinor: number;
  currency: string;
  requestId: string;
  note: string;
}) {
  const body = await paypalRequest<PayPalObject>(`/v2/payments/captures/${encodeURIComponent(input.captureId)}/refund`, {
    method: "POST",
    headers: { "PayPal-Request-Id": `rsa-refund-${input.requestId}`, Prefer: "return=representation" },
    body: JSON.stringify({
      amount: { value: (input.amountMinor / 100).toFixed(2), currency_code: input.currency.toUpperCase() },
      note_to_payer: input.note.slice(0, 255),
    }),
  });
  if (typeof body.id !== "string" || !["COMPLETED", "PENDING"].includes(String(body.status))) {
    throw new Error("PAYPAL_REFUND_RESPONSE_INVALID");
  }
  return { id: body.id as string, status: String(body.status), amountMinor: input.amountMinor, currency: input.currency.toUpperCase() };
}
