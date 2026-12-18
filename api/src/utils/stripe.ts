// Talks to Stripe with plain fetch (no extra package). The secret key stays on the server.
import { config } from "../config.ts";
import { AppError } from "./appError.ts";

export type StripeSession = {
  id: string;
  client_secret: string | null;
  status: "open" | "complete" | "expired";
  payment_status: "paid" | "unpaid" | "no_payment_required";
  amount_total: number | null;
  currency: string | null;
  payment_intent: string | null;
  metadata: Record<string, string>;
};

const call = async (path: string, init: RequestInit = {}) => {
  if (!config.stripeSecretKey) throw new AppError(503, "Online payment is not set up yet");
  const response = await fetch(`https://api.stripe.com/v1${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${config.stripeSecretKey}` },
  }).catch(() => null);
  if (!response) throw new AppError(502, "We could not reach Stripe. Please try again");
  const json = await response.json().catch(() => null);
  if (!response.ok) throw new AppError(response.status < 500 ? 400 : 502, json?.error?.message ?? "Stripe could not process this");
  return json as StripeSession;
};

// Creates the checkout that we show inside our own page. Amounts are in the smallest unit (poisha).
export const createSession = (input: { amount: number; name: string; requestId: number; returnUrl: string }) =>
  call("/checkout/sessions", {
    method: "POST",
    body: new URLSearchParams({
      mode: "payment",
      ui_mode: "embedded_page", // the card form is shown inside our own page
      "line_items[0][price_data][currency]": "bdt",
      "line_items[0][price_data][product_data][name]": input.name,
      "line_items[0][price_data][unit_amount]": String(Math.round(input.amount * 100)),
      "line_items[0][quantity]": "1",
      "metadata[requestId]": String(input.requestId),
      return_url: input.returnUrl,
    }),
  });

// Asks Stripe what really happened. This is the only proof we trust.
export const getSession = (id: string) => call(`/checkout/sessions/${encodeURIComponent(id)}`);
