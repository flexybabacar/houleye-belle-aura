import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/paytech")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.PAYTECH_API_KEY;
        const apiSecret = process.env.PAYTECH_API_SECRET;

        if (!apiKey || !apiSecret) {
          return Response.json(
            { error: "Configuration PayTech manquante. Ajoutez PAYTECH_API_KEY et PAYTECH_API_SECRET." },
            { status: 503 },
          );
        }

        let body: {
          amount?: number;
          reference?: string;
          email?: string;
          customerName?: string;
          phone?: string;
          items?: Array<{ id: string; name: string; quantity: number; price: number }>;
        };

        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Corps JSON invalide." }, { status: 400 });
        }

        if (!body.amount || body.amount < 1 || !body.reference) {
          return Response.json({ error: "Montant ou référence invalide." }, { status: 400 });
        }

        const origin = new URL(request.url).origin;
        const successUrl = process.env.PAYTECH_SUCCESS_URL || `${origin}/checkout-success`;
        const cancelUrl = process.env.PAYTECH_CANCEL_URL || `${origin}/checkout`;
        const ipnUrl = process.env.PAYTECH_IPN_URL || `${origin}/api/paytech/ipn`;

        const refWithQuery = successUrl.includes("?")
          ? `${successUrl}&ref=${encodeURIComponent(body.reference)}&provider=paytech`
          : `${successUrl}?ref=${encodeURIComponent(body.reference)}&provider=paytech`;

        const form = new FormData();
        form.set("item_name", `Commande Houleye ${body.reference}`);
        form.set("item_price", String(Math.round(body.amount)));
        form.set("currency", "XOF");
        form.set("ref_command", body.reference);
        form.set("command_name", "Commande Houleye Beauty Maison");
        form.set("env", process.env.PAYTECH_ENV === "prod" ? "prod" : "test");
        form.set("success_url", refWithQuery);
        form.set("cancel_url", cancelUrl);
        form.set("ipn_url", ipnUrl);
        form.set("custom_field", JSON.stringify({
          email: body.email ?? "",
          customerName: body.customerName ?? "",
          phone: body.phone ?? "",
          items: body.items ?? [],
        }));

        try {
          const paytechResponse = await fetch(
            process.env.PAYTECH_API_URL || "https://paytech.sn/api/payment/request-payment",
            {
              method: "POST",
              headers: {
                API_KEY: apiKey,
                API_SECRET: apiSecret,
              },
              body: form,
            },
          );

          const data = await paytechResponse.json().catch(() => null) as
            | { success?: number | boolean; redirect_url?: string; redirectUrl?: string; url?: string; token?: string; message?: string }
            | null;

          if (!paytechResponse.ok || !data?.success || !(data.redirect_url || data.redirectUrl || data.url)) {
            return Response.json({
              error: data?.message || "PayTech n'a pas pu créer la session de paiement.",
              paytechStatus: paytechResponse.status,
            }, { status: 502 });
          }

          return Response.json({
            redirectUrl: data.redirect_url || data.redirectUrl || data.url,
            token: data.token,
            reference: body.reference,
          });
        } catch (error) {
          console.error("PayTech request failed", error);
          return Response.json({ error: "Erreur de connexion avec PayTech." }, { status: 502 });
        }
      },
    },
  },
});
