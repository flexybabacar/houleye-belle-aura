import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Check, Lock, Wallet } from "lucide-react";
import { formatPrice, shippingFor, useCart } from "@/lib/shop";
import { OrderHelp } from "@/components/order-help";
import { PaymentMarks } from "@/components/payment-marks";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { whatsappOrderLink } from "@/lib/whatsapp-order";
import { SiteHeader } from "@/components/site-chrome";

type Method = "online" | "delivery";

export function HauteCheckout() {
  const { detailed, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [method, setMethod] = useState<Method>("online");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [contact, setContact] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "Dakar",
    country: "Sénégal",
  });
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  if (detailed.length === 0 && !loading) {
    return (
      <div className="page">
        <SiteHeader />
        <main className="empty empty-page">
          <h1>Votre panier est vide</h1>
          <p>Ajoutez un produit pour passer commande.</p>
          <Link to="/boutique" className="btn btn-dark">
            Voir la boutique
          </Link>
        </main>
      </div>
    );
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          method,
          customer: contact,
          items: detailed.map((item) => ({ id: item.id, qty: item.qty, variant: item.variant })),
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        id?: string;
        total?: number;
        redirectUrl?: string;
        error?: string;
      };
      if (!response.ok || !data.id) {
        throw new Error(data.error || "Votre commande n’a pas pu être transmise.");
      }

      localStorage.setItem(
        "houleye-last-order",
        JSON.stringify({ id: data.id, total: data.total, method }),
      );
      if (method === "online" && data.redirectUrl) {
        window.location.assign(data.redirectUrl);
        return;
      }
      clear();
      navigate({ to: "/checkout-success", search: { id: data.id } });
    } catch (failure) {
      console.error(failure);
      setLoading(false);
      setError(
        failure instanceof Error ? failure.message : "Votre commande n’a pas pu être transmise.",
      );
    }
  };

  const steps = ["Coordonnées", "Livraison", "Paiement"];

  return (
    <div className="page">
      <SiteHeader />
      <main className="checkout">
        <header className="page-intro">
          <h1>Finaliser ma commande</h1>
          <ol className="steps" aria-label="Étapes">
            {steps.map((label, index) => (
              <li
                key={label}
                className={step > index + 1 ? "is-done" : step === index + 1 ? "is-current" : ""}
                aria-current={step === index + 1 ? "step" : undefined}
              >
                <span>{step > index + 1 ? <Check /> : index + 1}</span>
                {label}
              </li>
            ))}
          </ol>
        </header>

        <form className="checkout-grid" onSubmit={submit}>
          <div className="checkout-form">
            <fieldset className="checkout-block">
              <legend>1. Coordonnées</legend>
              <div className="fields">
                <Field
                  label="Adresse e-mail"
                  type="email"
                  required
                  value={contact.email}
                  onChange={(value) => setContact({ ...contact, email: value })}
                  wide
                />
                <Field
                  label="Prénom"
                  required
                  value={contact.firstName}
                  onChange={(value) => setContact({ ...contact, firstName: value })}
                />
                <Field
                  label="Nom"
                  required
                  value={contact.lastName}
                  onChange={(value) => setContact({ ...contact, lastName: value })}
                />
                <Field
                  label="Téléphone"
                  type="tel"
                  required
                  value={contact.phone}
                  onChange={(value) => setContact({ ...contact, phone: value })}
                  wide
                />
              </div>
              {step === 1 && (
                <button type="button" className="btn btn-dark" onClick={() => setStep(2)}>
                  Continuer vers la livraison
                </button>
              )}
            </fieldset>

            {step >= 2 && (
              <fieldset className="checkout-block">
                <legend>2. Livraison</legend>
                <div className="fields">
                  <Field
                    label="Adresse"
                    required
                    value={contact.address}
                    onChange={(value) => setContact({ ...contact, address: value })}
                    wide
                  />
                  <Field
                    label="Ville"
                    required
                    value={contact.city}
                    onChange={(value) => setContact({ ...contact, city: value })}
                  />
                  <Field
                    label="Pays"
                    required
                    value={contact.country}
                    onChange={(value) => setContact({ ...contact, country: value })}
                  />
                </div>
                <div className="delivery-line">
                  <span>
                    <b>Livraison</b> en moins de 24 h à Dakar, 3 à 5 jours ouvrés ailleurs
                  </span>
                  <strong>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</strong>
                </div>
                {step === 2 && (
                  <button type="button" className="btn btn-dark" onClick={() => setStep(3)}>
                    Continuer vers le paiement
                  </button>
                )}
              </fieldset>
            )}

            {step >= 3 && (
              <fieldset className="checkout-block">
                <legend>
                  3. Paiement <Lock />
                </legend>
                <div className="pay-options" role="radiogroup" aria-label="Moyen de paiement">
                  <Payment value="online" method={method} setMethod={setMethod}>
                    <span className="pay-option-title">Payer en ligne</span>
                    <PaymentMarks />
                    <span className="pay-option-sub">
                      Wave, Orange Money ou carte bancaire, sur la page sécurisée PayTech.
                    </span>
                  </Payment>
                  <Payment value="delivery" method={method} setMethod={setMethod}>
                    <Wallet />
                    <span className="pay-option-title">À la livraison</span>
                    <span className="pay-option-sub">
                      En espèces à la réception. Disponible uniquement à Dakar.
                    </span>
                  </Payment>
                </div>
                {error && (
                  <div className="checkout-error" role="alert">
                    <p>{error}</p>
                    <p>
                      Rien n’est perdu : envoyez-nous la commande sur WhatsApp, nous la prenons en
                      charge tout de suite.
                    </p>
                    <a
                      className="btn btn-wa"
                      href={whatsappOrderLink(detailed)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <WhatsAppIcon className="wa-mark" /> Commander sur WhatsApp
                    </a>
                  </div>
                )}
                <button className="btn btn-or btn-block" type="submit" disabled={loading}>
                  {loading
                    ? method === "online"
                      ? "Ouverture de PayTech…"
                      : "Validation en cours…"
                    : method === "online"
                      ? `Payer ${formatPrice(total)}`
                      : `Confirmer la commande, ${formatPrice(total)}`}
                </button>
              </fieldset>
            )}
          </div>

          <aside className="summary" aria-label="Récapitulatif">
            <h2>Récapitulatif</h2>
            <ul className="summary-lines">
              {detailed.map((item) => (
                <li key={item.key}>
                  <span className="summary-thumb">
                    <img src={item.product.img} alt="" />
                    <b>{item.qty}</b>
                  </span>
                  <span>
                    {item.product.name}
                    {item.variant && <small className="line-variant">{item.variant}</small>}
                  </span>
                  <strong>{formatPrice(item.product.price * item.qty)}</strong>
                </li>
              ))}
            </ul>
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
            <Link to="/panier" className="link-quiet">
              Modifier mon panier
            </Link>
            <OrderHelp />
          </aside>
        </form>
      </main>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  placeholder,
  wide,
}: {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  wide?: boolean;
}) {
  return (
    <label className={`field ${wide ? "is-wide" : ""}`}>
      <span>
        {label}
        {required ? "" : " (facultatif)"}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        required={required}
        placeholder={placeholder}
      />
    </label>
  );
}

function Payment({
  value,
  method,
  setMethod,
  children,
}: {
  value: Method;
  method: Method;
  setMethod: (value: Method) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={method === value}
      className="pay-option"
      onClick={() => setMethod(value)}
    >
      {children}
      {method === value && <Check className="pay-check" />}
    </button>
  );
}
