import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Minus, Plus, X } from "lucide-react";
import {
  formatPrice,
  FREE_SHIPPING,
  getProduct,
  onCartOpen,
  PRODUCTS,
  shippingFor,
  useCart,
  type Product,
} from "@/lib/shop";
import { SHADES } from "@/lib/shades";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { whatsappOrderLink } from "@/lib/whatsapp-order";

/** Jauge « plus que X FCFA pour la livraison offerte », aux couleurs du nuancier. */
export function ShipMeter({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);
  return (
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
        {remaining === 0
          ? "La livraison vous est offerte."
          : `Plus que ${formatPrice(remaining)} pour la livraison offerte.`}
      </p>
    </div>
  );
}

/**
 * Deux soins qui complètent le panier : même gamme (homme ou femme) d'abord,
 * puis une autre catégorie que le dernier ajout, en privilégiant les nouveautés.
 */
function suggestionsFor(inCart: Product[], last: Product | undefined) {
  const ids = new Set(inCart.map((product) => product.id));
  const audiences = new Set(
    inCart.map((product) => product.audience).filter((audience) => audience !== "mixte"),
  );
  const target = audiences.size === 1 ? [...audiences][0] : null;
  const score = (product: Product) =>
    (product.audience === target ? 8 : 0) +
    (product.category !== last?.category ? 4 : 0) +
    (product.tag ? 2 : 0) +
    product.rating / 5;
  return PRODUCTS.filter(
    (product) =>
      !ids.has(product.id) &&
      (!target || product.audience === target || product.audience === "mixte"),
  )
    .sort((a, b) => score(b) - score(a))
    .slice(0, 2);
}

export function CartDrawer() {
  const { detailed, subtotal, count, add, setQty, remove } = useCart();
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState<string[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(
    () =>
      onCartOpen((ids) => {
        if (!document.querySelector(".cart-drawer.is-open")) {
          returnFocus.current = document.activeElement as HTMLElement | null;
        }
        setAdded(ids);
        setOpen(true);
      }),
    [],
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      returnFocus.current?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);
  const shipping = shippingFor(subtotal);
  const addedProducts = added
    .map((key) => getProduct(key.split("|")[0]))
    .filter((product): product is Product => !!product);
  const last = addedProducts.at(-1) ?? detailed.at(-1)?.product;
  const suggestions = suggestionsFor(
    detailed.map((item) => item.product),
    last,
  );

  return (
    <div className={`cart-drawer ${open ? "is-open" : ""}`} inert={!open} aria-hidden={!open}>
      <div className="cart-drawer-scrim" onClick={close} />
      <aside
        className="cart-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <header className="cart-drawer-head">
          <h2 id="cart-drawer-title">Votre panier {count > 0 && <span>({count})</span>}</h2>
          <button ref={closeRef} type="button" onClick={close} aria-label="Fermer le panier">
            <X />
          </button>
        </header>

        {detailed.length === 0 ? (
          <div className="cart-drawer-empty">
            <p>Votre panier est vide pour l’instant.</p>
            <Link to="/boutique" className="btn btn-dark" onClick={close}>
              Découvrir la boutique
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-body">
              {addedProducts.length > 0 && (
                <p className="cart-drawer-added" role="status">
                  <Check />
                  {addedProducts.length === 1
                    ? `${addedProducts[0].name} est dans votre panier.`
                    : `${addedProducts.length} soins ajoutés à votre panier.`}
                </p>
              )}
              <ShipMeter subtotal={subtotal} />

              <ul className="cart-drawer-lines">
                {detailed.map((item) => (
                  <li key={item.key} className={added.includes(item.key) ? "is-new" : ""}>
                    <Link
                      to="/produit/$id"
                      params={{ id: item.id }}
                      className="cart-drawer-thumb"
                      onClick={close}
                    >
                      <img src={item.product.img} alt="" />
                    </Link>
                    <div className="cart-drawer-info">
                      <Link to="/produit/$id" params={{ id: item.id }} onClick={close}>
                        {item.product.name}
                      </Link>
                      {item.variant && (
                        <small className="line-variant">
                          {item.product.variantLabel ?? "Teinte"} : {item.variant}
                        </small>
                      )}
                      <span>{formatPrice(item.product.price * item.qty)}</span>
                      <div className="cart-drawer-actions">
                        <div
                          className="qty is-small"
                          role="group"
                          aria-label={`Quantité de ${item.product.name}`}
                        >
                          <button
                            type="button"
                            onClick={() => setQty(item.key, item.qty - 1)}
                            aria-label="Retirer un"
                          >
                            <Minus />
                          </button>
                          <output>{item.qty}</output>
                          <button
                            type="button"
                            onClick={() => setQty(item.key, item.qty + 1)}
                            aria-label="Ajouter un"
                          >
                            <Plus />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="cart-drawer-remove"
                          onClick={() => remove(item.key)}
                        >
                          Retirer
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {suggestions.length > 0 && (
                <section className="cart-drawer-reco" aria-labelledby="cart-drawer-reco-title">
                  <h3 id="cart-drawer-reco-title">Complétez votre rituel</h3>
                  <ul>
                    {suggestions.map((product) => (
                      <li key={product.id}>
                        <img src={product.img} alt="" />
                        <div>
                          <p>{product.name}</p>
                          <span>{formatPrice(product.price)}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            add(product.id, 1, { reveal: false });
                            setAdded([product.id]);
                          }}
                          aria-label={`Ajouter ${product.name}`}
                        >
                          <Plus />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <footer className="cart-drawer-foot">
              <dl>
                <div>
                  <dt>Livraison</dt>
                  <dd>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</dd>
                </div>
                <div className="is-total">
                  <dt>Total</dt>
                  <dd>{formatPrice(subtotal + shipping)}</dd>
                </div>
              </dl>
              <Link to="/checkout" className="btn btn-dark btn-block" onClick={close}>
                Commander
              </Link>
              <a
                className="btn btn-wa btn-block"
                href={whatsappOrderLink(detailed)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="wa-mark" /> Commander sur WhatsApp
              </a>
              <Link to="/panier" className="link-quiet" onClick={close}>
                Voir le panier en détail
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
