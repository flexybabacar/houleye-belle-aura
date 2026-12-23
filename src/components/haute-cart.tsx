import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { formatPrice, FREE_SHIPPING, shippingFor, useCart } from "@/lib/shop";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { OrderHelp } from "@/components/order-help";
import { PaymentMarks } from "@/components/payment-marks";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { SHADES } from "@/lib/shades";
import { whatsappOrderLink } from "@/lib/whatsapp-order";

export function HauteCart() {
  const { detailed, subtotal, setQty, remove } = useCart();
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;
  const freeRemaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);
  const units = detailed.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="page">
      <SiteHeader />
      <main className="cart">
        <header className="page-intro">
          <h1>Mon panier</h1>
          <p>
            {units === 0
              ? "Aucun article pour l’instant."
              : `${units} article${units > 1 ? "s" : ""}`}
          </p>
        </header>

        {detailed.length === 0 ? (
          <div className="empty">
            <p>
              Votre panier est vide. Commencez par un soin du visage ou laissez-vous guider par nos
              parfums.
            </p>
            <Link to="/boutique" className="btn btn-dark">
              Découvrir la boutique
            </Link>
          </div>
        ) : (
          <div className="cart-grid">
            <ul className="cart-lines">
              {detailed.map((item) => (
                <li key={item.id} className="cart-line">
                  <Link to="/produit/$id" params={{ id: item.id }} className="cart-thumb">
                    <img src={item.product.img} alt="" />
                  </Link>
                  <div className="cart-line-info">
                    <p className="card-cat">{item.product.category}</p>
                    <h2>
                      <Link to="/produit/$id" params={{ id: item.id }}>
                        {item.product.name}
                      </Link>
                    </h2>
                    <p className="cart-unit">{formatPrice(item.product.price)} l’unité</p>
                  </div>
                  <div className="qty" role="group" aria-label={`Quantité de ${item.product.name}`}>
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty - 1)}
                      aria-label="Retirer un"
                    >
                      <Minus />
                    </button>
                    <output>{item.qty}</output>
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty + 1)}
                      aria-label="Ajouter un"
                    >
                      <Plus />
                    </button>
                  </div>
                  <strong className="cart-line-total">
                    {formatPrice(item.product.price * item.qty)}
                  </strong>
                  <button
                    type="button"
                    className="cart-remove"
                    onClick={() => remove(item.id)}
                    aria-label={`Retirer ${item.product.name} du panier`}
                  >
                    <X />
                  </button>
                </li>
              ))}
            </ul>

            <aside className="summary" aria-label="Récapitulatif">
              <h2>Récapitulatif</h2>
              <div className="ship-meter">
                <div className="ship-track" aria-hidden="true">
                  <span
                    style={{
                      width: `${progress}%`,
                      backgroundImage: `linear-gradient(90deg, ${SHADES.join(",")})`,
                      backgroundSize: `${(100 / Math.max(progress, 1)) * 100}% 100%`,
                    }}
                  />
                </div>
                <p>
                  {freeRemaining === 0
                    ? "La livraison vous est offerte."
                    : `Plus que ${formatPrice(freeRemaining)} pour la livraison offerte.`}
                </p>
              </div>
              <dl className="totals">
                <div>
                  <dt>Sous-total</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div>
                  <dt>Livraison</dt>
                  <dd>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</dd>
                </div>
                <div className="is-total">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              <Link to="/checkout" className="btn btn-dark btn-block">
                Passer la commande
              </Link>
              <PaymentMarks className="is-center" />
              <p className="summary-or" aria-hidden="true">
                ou
              </p>
              <a
                className="btn btn-wa btn-block"
                href={whatsappOrderLink(detailed)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="wa-mark" /> Commander sur WhatsApp
              </a>
              <p className="wa-note">
                Votre panier arrive déjà rédigé dans WhatsApp. On confirme avec vous la livraison et
                le paiement, y compris à la livraison.
              </p>
              <Link to="/boutique" className="link-quiet">
                Continuer mes achats
              </Link>
              <OrderHelp />
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
