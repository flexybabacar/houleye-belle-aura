import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/shop";
import { ShadeRibbon, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { whatsappLink } from "@/lib/contact";

export function HauteSuccess({ id, paidOnline = false }: { id?: string; paidOnline?: boolean }) {
  const { clear } = useCart();

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <div className="page">
      <SiteHeader />
      <main className="success">
        <span className="success-mark">
          <Check />
        </span>
        <h1>Merci, votre commande est enregistrée</h1>
        {id && (
          <p className="success-ref">
            Référence <strong>{id}</strong>
          </p>
        )}
        <ShadeRibbon />
        <ol className="success-next">
          <li>
            <b>Confirmation</b>{" "}
            {paidOnline
              ? "Votre paiement est en cours de validation par PayTech. Nous vous écrivons dès sa réception."
              : "Nous vous appelons ou vous écrivons sur WhatsApp pour confirmer l’heure de livraison."}
          </li>
          <li>
            <b>Préparation</b> Votre commande est emballée à la main le jour même.
          </li>
          <li>
            <b>Livraison</b> En moins de 24 h à Dakar. Notre livreur vous appelle avant de passer.
          </li>
        </ol>
        <div className="success-actions">
          <Link to="/boutique" className="btn btn-dark">
            Continuer mes achats
          </Link>
          <a
            className="link-quiet"
            href={whatsappLink(
              `Bonjour Houleye, je souhaite suivre ma commande${id ? ` ${id}` : ""}.`,
            )}
            target="_blank"
            rel="noreferrer"
          >
            Suivre ma commande sur WhatsApp
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
