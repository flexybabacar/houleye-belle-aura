/**
 * Commandes, côté serveur uniquement : calcul des montants, enregistrement dans
 * Google Sheets et alerte WhatsApp. Les prix viennent du catalogue, jamais du navigateur.
 */
import { z } from "zod";
import { formatPrice, getProduct, shippingFor } from "@/lib/shop";

export const orderInputSchema = z.object({
  method: z.enum(["delivery", "online"]),
  customer: z.object({
    firstName: z.string().trim().min(1).max(80),
    lastName: z.string().trim().min(1).max(80),
    email: z.string().trim().email().max(160),
    phone: z.string().trim().min(6).max(30),
    address: z.string().trim().min(3).max(240),
    city: z.string().trim().min(1).max(80),
    country: z.string().trim().min(1).max(80),
  }),
  items: z
    .array(
      z.object({
        id: z.string().max(20),
        qty: z.number().int().min(1).max(20),
        variant: z.string().max(60).optional(),
      }),
    )
    .min(1)
    .max(40),
});

export type OrderInput = z.infer<typeof orderInputSchema>;

export type OrderLine = {
  id: string;
  name: string;
  variant?: string;
  qty: number;
  unitPrice: number;
  total: number;
};

export type Order = {
  id: string;
  createdAt: string;
  method: OrderInput["method"];
  status: string;
  customer: OrderInput["customer"];
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
};

export const STATUS = {
  delivery: "À livrer, paiement à la livraison",
  pending: "Paiement en ligne en attente",
  paid: "Payée en ligne",
  canceled: "Paiement annulé",
} as const;

export class OrderError extends Error {}

function newOrderId() {
  const date = new Date().toISOString().slice(2, 10).replaceAll("-", "");
  const random = crypto.randomUUID().replaceAll("-", "").slice(0, 4).toUpperCase();
  return `HLY-${date}-${random}`;
}

/** Recalcule la commande à partir du catalogue et refuse tout article inconnu. */
export function buildOrder(input: OrderInput): Order {
  const lines = input.items.map((item): OrderLine => {
    const product = getProduct(item.id);
    if (!product) throw new OrderError("Un article du panier n’existe plus.");
    if (product.variants?.length) {
      if (!item.variant || !product.variants.some((v) => v.name === item.variant)) {
        throw new OrderError(`Choisissez une teinte pour ${product.name}.`);
      }
    }
    return {
      id: product.id,
      name: product.name,
      variant: product.variants?.length ? item.variant : undefined,
      qty: item.qty,
      unitPrice: product.price,
      total: product.price * item.qty,
    };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const shipping = shippingFor(subtotal);
  return {
    id: newOrderId(),
    createdAt: new Date().toISOString(),
    method: input.method,
    status: input.method === "delivery" ? STATUS.delivery : STATUS.pending,
    customer: input.customer,
    lines,
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}

export const lineLabel = (line: Pick<OrderLine, "qty" | "name" | "variant">) =>
  `${line.qty} × ${line.name}${line.variant ? ` (${line.variant})` : ""}`;

/** Ajoute ou met à jour une ligne du tableur via le script Google Apps Script. */
async function postToSheet(payload: Record<string, unknown>) {
  const url = process.env.ORDERS_SHEET_URL;
  if (!url) {
    console.warn("ORDERS_SHEET_URL manquant : commande non enregistrée dans Google Sheets.");
    return false;
  }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.ORDERS_SHEET_SECRET ?? "", ...payload }),
    });
    const data = (await response.json().catch(() => null)) as { ok?: boolean } | null;
    if (!response.ok || !data?.ok) {
      console.error("Google Sheets a refusé la commande", response.status, data);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Google Sheets injoignable", error);
    return false;
  }
}

export function saveOrder(order: Order) {
  return postToSheet({
    action: "create",
    order: {
      ...order,
      items: order.lines.map(lineLabel).join("\n"),
    },
  });
}

export function updateOrderStatus(id: string, status: string, payment?: string) {
  return postToSheet({ action: "status", id, status, payment: payment ?? "" });
}

/** Message WhatsApp envoyé à la maison via CallMeBot. */
export async function alertWhatsApp(text: string) {
  const apiKey = process.env.CALLMEBOT_API_KEY;
  const phone = process.env.ORDER_ALERT_PHONE ?? "221774805106";
  if (!apiKey) {
    console.warn("CALLMEBOT_API_KEY manquant : pas d’alerte WhatsApp.");
    return false;
  }
  try {
    const url =
      `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}` +
      `&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url);
    if (!response.ok) console.error("CallMeBot a refusé l’alerte", response.status);
    return response.ok;
  } catch (error) {
    console.error("CallMeBot injoignable", error);
    return false;
  }
}

export function orderAlert(
  title: string,
  order: Pick<Order, "id" | "customer" | "lines" | "total">,
) {
  const c = order.customer;
  return [
    `${title} : ${order.id}`,
    `${c.firstName} ${c.lastName}, ${c.phone}`,
    `${c.address}, ${c.city}`,
    "",
    ...order.lines.map((line) => `• ${lineLabel(line)}`),
    "",
    `Total : ${formatPrice(order.total)}`,
  ].join("\n");
}
