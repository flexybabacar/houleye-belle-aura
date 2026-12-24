import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { formatPrice, getProduct, PRODUCTS, useCart } from "@/lib/shop";
import { detailsFor } from "@/lib/product-details";
import { readCarnation, saveCarnation, SHADE_NAMES, SHADE_SLUGS } from "@/lib/shades";
import { ShadePicker } from "@/components/shade-picker";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { PaymentMarks } from "@/components/payment-marks";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { whatsappOrderLink } from "@/lib/whatsapp-order";

export function HauteProduct({ id, nuance }: { id: string; nuance?: string }) {
  const product = getProduct(id);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [origin, setOrigin] = useState("");
  const [variant, setVariant] = useState<string | null>(null);
  const [carnation, setCarnation] = useState<number | null>(null);
  const [fromNuancier, setFromNuancier] = useState(false);
  const [shadeError, setShadeError] = useState(false);
  const pickerRef = useRef<HTMLFieldSetElement>(null);
  const { add } = useCart();
  const navigate = useNavigate();

  useEffect(() => setOrigin(window.location.origin), []);

  // Reprend la carnation choisie dans le nuancier ; pour le teint, présélectionne la nuance.
  useEffect(() => {
    setVariant(null);
    setShadeError(false);
    setFromNuancier(false);
    // Une nuance passée dans le lien (depuis le nuancier) prime sur celle enregistrée.
    const linked = nuance ? SHADE_SLUGS.indexOf(nuance) : -1;
    const stored = linked >= 0 ? linked : readCarnation();
    setCarnation(stored);
    const current = getProduct(id);
    if (stored !== null && current?.variantLabel === "Nuance") {
      setVariant(SHADE_NAMES[stored]);
      setFromNuancier(true);
    }
  }, [id, nuance]);

  if (!product) {
    return (
      <div className="page">
        <SiteHeader />
        <main className="empty empty-page">
          <h1>Ce produit n’est plus disponible</h1>
          <p>Il a peut-être quitté la collection. Le reste de la boutique vous attend.</p>
          <Link to="/boutique" className="btn btn-dark">
            Voir la boutique
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const related = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id,
  ).slice(0, 3);
  const details = detailsFor(product);
  const needsShade = !!product.variants?.length;
  const shadeLabel = (product.variantLabel ?? "Teinte").toLowerCase();
  const orderLink = whatsappOrderLink(
    [
      {
        product,
        qty,
        variant: variant ?? (needsShade ? `${shadeLabel} à préciser` : undefined),
      },
    ],
    origin ? `${origin}/produit/${product.id}` : undefined,
  );

  /** Sans teinte choisie, on ramène la cliente au sélecteur au lieu d'ajouter. */
  const shadeReady = () => {
    if (!needsShade || variant) return true;
    setShadeError(true);
    pickerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    pickerRef.current?.focus({ preventScroll: true });
    return false;
  };
  const addToCart = () => {
    if (!shadeReady()) return;
    add(product.id, qty, { variant: variant ?? undefined });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };
  const chooseVariant = (name: string) => {
    setVariant(name);
    setShadeError(false);
    setFromNuancier(false);
  };
  const chooseCarnation = (index: number) => {
    setCarnation(index);
    saveCarnation(index);
  };

  return (
    <div className="page">
      <SiteHeader />
      <main className="pdp">
        <nav className="crumbs" aria-label="Fil d’Ariane">
          <Link to="/boutique">Boutique</Link>
          <span aria-hidden="true">/</span>
          <Link to="/boutique" search={{ categorie: product.category }}>
            {product.category}
          </Link>
        </nav>

        <div className="pdp-grid">
          <div className="pdp-media">
            {product.tag && <span className="tag">{product.tag}</span>}
            <img src={product.img} alt={product.name} />
          </div>

          <div className="pdp-info">
            <p className="pdp-brand">{product.brand}</p>
            <h1>{product.name}</h1>
            <p className="pdp-rating" aria-label={`Note ${product.rating} sur 5`}>
              <span aria-hidden="true">
                {"★".repeat(product.rating)}
                <i>{"★".repeat(5 - product.rating)}</i>
              </span>
              {product.rating} sur 5
            </p>
            <p className="pdp-price">
              {formatPrice(product.price)}
              {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
            </p>
            <p className="pdp-desc">{product.description}</p>

            {needsShade && (
              <ShadePicker
                ref={pickerRef}
                product={product}
                value={variant}
                onChange={chooseVariant}
                carnation={carnation}
                onCarnation={chooseCarnation}
                fromNuancier={fromNuancier}
                error={shadeError}
              />
            )}

            <div className="pdp-buy">
              <div className="qty" role="group" aria-label="Quantité">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  aria-label="Retirer un"
                >
                  <Minus />
                </button>
                <output aria-live="polite">{qty}</output>
                <button
                  type="button"
                  onClick={() => setQty((value) => value + 1)}
                  aria-label="Ajouter un"
                >
                  <Plus />
                </button>
              </div>
              <button type="button" className="btn btn-dark pdp-add" onClick={addToCart}>
                {added ? (
                  <>
                    <Check /> Ajouté au panier
                  </>
                ) : (
                  <>
                    <ShoppingBag /> Ajouter au panier
                  </>
                )}
              </button>
              <button
                type="button"
                className={`icon-btn ${liked ? "is-on" : ""}`}
                onClick={() => setLiked((value) => !value)}
                aria-pressed={liked}
                aria-label="Ajouter aux favoris"
              >
                <Heart />
              </button>
            </div>
            <button
              type="button"
              className="btn btn-or pdp-now"
              onClick={() => {
                if (!shadeReady()) return;
                add(product.id, qty, { reveal: false, variant: variant ?? undefined });
                navigate({ to: "/checkout" });
              }}
            >
              Acheter maintenant
            </button>
            <a className="btn btn-wa pdp-now" href={orderLink} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="wa-mark" /> Commander sur WhatsApp
            </a>
            <p className="wa-note">
              Votre commande arrive déjà rédigée dans WhatsApp : il ne reste qu’à l’envoyer.
            </p>

            <ul className="pdp-services">
              <li>
                <Truck />
                <span>
                  <b>Livraison</b> en moins de 24 h à Dakar, offerte dès 50 000 FCFA
                </span>
              </li>
              <li>
                <ShieldCheck />
                <span>
                  <b>Paiement sécurisé</b> par Wave, Orange Money, carte ou à la livraison
                  <PaymentMarks />
                </span>
              </li>
              <li>
                <RotateCcw />
                <span>
                  <b>Retours</b> acceptés sous 30 jours, produit non ouvert
                </span>
              </li>
            </ul>
          </div>
        </div>

        {details.benefits.length > 0 && (
          <section className="pdp-details" aria-label="Détails du produit">
            <div>
              <h2>Ce qu’il fait pour vous</h2>
              <ul className="pdp-benefits">
                {details.benefits.map((benefit) => (
                  <li key={benefit}>
                    <Check aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            {details.ingredients && (
              <div>
                <h2>Ingrédients clés</h2>
                <p>{details.ingredients}</p>
              </div>
            )}
            {details.howTo.length > 0 && (
              <div>
                <h2>Mode d’emploi</h2>
                <ol className="pdp-steps">
                  {details.howTo.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </section>
        )}

        {related.length > 0 && (
          <section className="related" aria-labelledby="related-title">
            <h2 id="related-title">Dans le même univers</h2>
            <ul className="product-grid is-three">
              {related.map((item) => (
                <li key={item.id} className="card">
                  <Link to="/produit/$id" params={{ id: item.id }} className="card-media">
                    <img src={item.img} alt="" loading="lazy" />
                  </Link>
                  <div className="card-body">
                    <p className="card-cat">{item.category}</p>
                    <h3>
                      <Link to="/produit/$id" params={{ id: item.id }}>
                        {item.name}
                      </Link>
                    </h3>
                    <p className="card-price">{formatPrice(item.price)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />

      <div className="pdp-sticky">
        <p>
          <span>
            {product.name}
            {variant ? `, ${variant}` : ""}
          </span>
          <strong>{formatPrice(product.price * qty)}</strong>
        </p>
        <a
          className="icon-btn wa-icon-btn"
          href={orderLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Commander sur WhatsApp"
        >
          <WhatsAppIcon className="wa-mark" />
        </a>
        <button type="button" className="btn btn-dark" onClick={addToCart}>
          {added ? (
            <>
              <Check /> Ajouté
            </>
          ) : (
            <>
              <ShoppingBag /> Ajouter au panier
            </>
          )}
        </button>
      </div>
    </div>
  );
}
