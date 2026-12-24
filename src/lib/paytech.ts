/** Paiement PayTech, côté serveur uniquement. */
import { lineLabel, type Order } from "@/lib/orders";

export class PaytechError extends Error {}

/** Données renvoyées par PayTech dans l'IPN pour retrouver la commande. */
export type PaytechCustomField = {
  orderId: string;
  customer: Order["customer"];
  lines: Array<Pick<Order["lines"][number], "qty" | "name" | "variant">>;
  total: number;
};

/** Crée la session de paiement et renvoie l'adresse de la page PayTech. */
export async function createPaytechPayment(order: Order, origin: string) {
  const apiKey = process.env.PAYTECH_API_KEY;
  const apiSecret = process.env.PAYTECH_API_SECRET;
  if (!apiKey || !apiSecret) {
    throw new PaytechError("Le paiement en ligne n’est pas encore configuré.");
  }

  const successUrl = process.env.PAYTECH_SUCCESS_URL || `${origin}/checkout-success`;
  const cancelUrl = process.env.PAYTECH_CANCEL_URL || `${origin}/checkout`;
  const ipnUrl = process.env.PAYTECH_IPN_URL || `${origin}/api/paytech-ipn`;
  const separator = successUrl.includes("?") ? "&" : "?";

  const customField: PaytechCustomField = {
    orderId: order.id,
    customer: order.customer,
    lines: order.lines.map(({ qty, name, variant }) => ({ qty, name, variant })),
    total: order.total,
  };

  const form = new FormData();
  form.set("item_name", `Commande Houleye ${order.id}`);
  form.set("item_price", String(order.total));
  form.set("currency", "XOF");
  form.set("ref_command", order.id);
  form.set("command_name", order.lines.map(lineLabel).join(", ").slice(0, 250));
  form.set("env", process.env.PAYTECH_ENV === "prod" ? "prod" : "test");
  form.set(
    "success_url",
    `${successUrl}${separator}id=${encodeURIComponent(order.id)}&provider=paytech`,
  );
  form.set("cancel_url", cancelUrl);
  form.set("ipn_url", ipnUrl);
  form.set("custom_field", JSON.stringify(customField));

  let data: {
    success?: number | boolean;
    redirect_url?: string;
    redirectUrl?: string;
    url?: string;
    message?: string;
  } | null = null;
  try {
    const response = await fetch(
      process.env.PAYTECH_API_URL || "https://paytech.sn/api/payment/request-payment",
      { method: "POST", headers: { API_KEY: apiKey, API_SECRET: apiSecret }, body: form },
    );
    data = await response.json().catch(() => null);
    const redirectUrl = data?.redirect_url || data?.redirectUrl || data?.url;
    if (!response.ok || !data?.success || !redirectUrl) {
      console.error("PayTech a refusé la session", response.status, data);
      throw new PaytechError(data?.message || "PayTech n’a pas pu ouvrir le paiement.");
    }
    return redirectUrl;
  } catch (error) {
    if (error instanceof PaytechError) throw error;
    console.error("PayTech injoignable", error);
    throw new PaytechError("Erreur de connexion avec PayTech.");
  }
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** L'IPN est authentique si PayTech renvoie l'empreinte SHA-256 de nos clés. */
export async function isAuthenticIpn(payload: Record<string, unknown>) {
  const apiKey = process.env.PAYTECH_API_KEY;
  const apiSecret = process.env.PAYTECH_API_SECRET;
  if (!apiKey || !apiSecret) return false;
  const [keyHash, secretHash] = await Promise.all([sha256(apiKey), sha256(apiSecret)]);
  return payload.api_key_sha256 === keyHash && payload.api_secret_sha256 === secretHash;
}
