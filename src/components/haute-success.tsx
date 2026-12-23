import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/shop";
import { ShadeRibbon, SiteFooter, SiteHeader } from "@/components/site-chrome";

export function HauteSuccess({ id }: { id?: string }) {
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
        <h1>Merci, votre commande est confirmée</h1>
        {id && (
          <p className="success-ref">
            Référence <strong>{id}</strong>
          </p>
        )}
        <ShadeRibbon />
        <ol className="success-next">
          <li>
            <b>Confirmation</b> Votre facture vient de partir par e-mail.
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
          <Link to="/compte" className="link-quiet">
            Suivre ma commande
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
