import { createFileRoute } from "@tanstack/react-router";
import { alertWhatsApp, orderAlert, STATUS, updateOrderStatus } from "@/lib/orders";
import { isAuthenticIpn, type PaytechCustomField } from "@/lib/paytech";

async function readPayload(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") || "";
  try {
    if (contentType.includes("application/json")) return await request.json();
    return Object.fromEntries((await request.formData()).entries());
  } catch {
    return {};
  }
}

function parseCustomField(value: unknown): PaytechCustomField | null {
  if (typeof value !== "string") return null;
  try {
    return JSON.parse(value) as PaytechCustomField;
  } catch {
    return null;
  }
}

/** Notification de paiement envoyée par PayTech : met le tableur à jour et prévient la maison. */
export const Route = createFileRoute("/api/paytech-ipn")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const payload = await readPayload(request);

        if (!(await isAuthenticIpn(payload))) {
          console.warn("IPN PayTech rejetée : signature invalide.");
          return new Response("Signature invalide", { status: 403 });
        }

        const reference = String(payload.ref_command ?? "");
        const event = String(payload.type_event ?? "");
        const paymentMethod = String(payload.payment_method ?? "PayTech");
        const custom = parseCustomField(payload.custom_field);

        if (event === "sale_complete") {
          await updateOrderStatus(reference, STATUS.paid, paymentMethod);
          if (custom) {
            await alertWhatsApp(
              orderAlert(`Paiement reçu (${paymentMethod})`, {
                id: reference,
                customer: custom.customer,
                lines: custom.lines.map((line) => ({ ...line, id: "", unitPrice: 0, total: 0 })),
                total: Number(payload.item_price) || custom.total,
              }),
            );
          } else {
            await alertWhatsApp(`Paiement reçu (${paymentMethod}) : ${reference}`);
          }
        } else if (event === "sale_canceled") {
          await updateOrderStatus(reference, STATUS.canceled, paymentMethod);
        }

        return new Response("OK");
      },
      GET: async () => Response.json({ endpoint: "PayTech IPN" }),
    },
  },
});
