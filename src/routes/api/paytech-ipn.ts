import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/paytech-ipn")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        const contentType = request.headers.get("content-type") || "";

        try {
          if (contentType.includes("application/json")) {
            payload = await request.json();
          } else {
            const form = await request.formData();
            payload = Object.fromEntries(form.entries());
          }
        } catch {
          payload = await request.text().catch(() => "");
        }

        console.info("PayTech IPN", payload);

        // Le paiement confirmé doit être vérifié avant toute mise à jour de stock/commande.
        // Cette base permet de confirmer la commande uniquement après vérification serveur du statut PayTech.
        return Response.json({ received: true });
      },
      GET: async () => Response.json({ endpoint: "PayTech IPN" }),
    },
  },
});
