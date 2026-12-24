import { createFileRoute } from "@tanstack/react-router";
import {
  alertWhatsApp,
  buildOrder,
  OrderError,
  orderAlert,
  orderInputSchema,
  saveOrder,
} from "@/lib/orders";
import { createPaytechPayment, PaytechError } from "@/lib/paytech";

/**
 * Enregistre une commande.
 * À la livraison : tableur + alerte WhatsApp immédiate.
 * En ligne : tableur (paiement en attente) puis ouverture de PayTech ; l'alerte part à la confirmation.
 */
export const Route = createFileRoute("/api/orders")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = orderInputSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) {
          return Response.json(
            { error: "Vérifiez vos coordonnées : un champ est incomplet." },
            { status: 400 },
          );
        }

        let order;
        try {
          order = buildOrder(parsed.data);
        } catch (error) {
          if (error instanceof OrderError) {
            return Response.json({ error: error.message }, { status: 400 });
          }
          throw error;
        }

        if (order.method === "delivery") {
          const [saved, alerted] = await Promise.all([
            saveOrder(order),
            alertWhatsApp(orderAlert("Nouvelle commande à livrer", order)),
          ]);
          if (!saved && !alerted) {
            return Response.json(
              { error: "Votre commande n’a pas pu être transmise." },
              { status: 503 },
            );
          }
          return Response.json({ id: order.id, total: order.total });
        }

        try {
          const redirectUrl = await createPaytechPayment(order, new URL(request.url).origin);
          await saveOrder(order);
          return Response.json({ id: order.id, total: order.total, redirectUrl });
        } catch (error) {
          if (error instanceof PaytechError) {
            return Response.json({ error: error.message }, { status: 502 });
          }
          throw error;
        }
      },
    },
  },
});
