import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, Package } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/shop";

export function HauteSuccess({ id }: { id?: string }) {
  const { clear } = useCart();

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <main className="haute-success">
      <section className="success-symbol">
        <div>
          <Check />
        </div>
        <span>Commande validée</span>
      </section>
      <section className="success-copy">
        <p>Merci pour votre confiance</p>
        <h1>
          Votre beauté
          <br />
          <em>arrive bientôt.</em>
        </h1>
        {id && (
          <div className="success-reference">
            <span>Référence</span>
            <strong>{id}</strong>
          </div>
        )}
        <div className="success-cards">
          <article>
            <Mail />
            <div>
              <b>Confirmation envoyée</b>
              <p>Votre facture a été adressée par email.</p>
            </div>
          </article>
          <article>
            <Package />
            <div>
              <b>Préparation soignée</b>
              <p>Votre commande est emballée à la main sous 24h.</p>
            </div>
          </article>
        </div>
        <div className="success-actions">
          <Link to="/boutique">
            Continuer mes achats <ArrowRight />
          </Link>
          <Link to="/compte">Voir mes commandes</Link>
        </div>
      </section>
    </main>
  );
}
