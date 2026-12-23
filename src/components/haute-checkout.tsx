import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Check, CreditCard, Lock, Smartphone, Wallet } from "lucide-react";
import { formatPrice, shippingFor, useCart } from "@/lib/shop";
import { OrderHelp } from "@/components/order-help";
import { SiteHeader } from "@/components/site-chrome";

type Method = "card" | "mobile" | "delivery";

export function HauteCheckout() {
  const { detailed, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [method, setMethod] = useState<Method>("card");
  const [loading, setLoading] = useState(false);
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
    const id = `HLY-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    if (method === "mobile") {
      try {
        const response = await fetch("/api/paytech", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: total,
            reference: id,
            email: contact.email,
            customerName: `${contact.firstName} ${contact.lastName}`.trim(),
            phone: contact.phone,
            items: detailed.map((item) => ({
              id: item.id,
              name: item.product.name,
              quantity: item.qty,
              price: item.product.price,
            })),
          }),
        });
        const data = await response.json();

        if (!response.ok || !data.redirectUrl) {
          throw new Error(data.error || "Impossible d'ouvrir PayTech.");
        }

        localStorage.setItem(
          "houleye-last-order",
          JSON.stringify({ id, total, method: "wave-paytech", email: contact.email }),
        );
        window.location.assign(data.redirectUrl);
        return;
      } catch (error) {
        console.error(error);
        setLoading(false);
        window.alert(
          error instanceof Error ? error.message : "Le paiement PayTech est indisponible.",
        );
        return;
      }
    }

    window.setTimeout(() => {
      localStorage.setItem("houleye-last-order", JSON.stringify({ id, total, method }));
      clear();
      navigate({ to: "/checkout-success", search: { id } });
    }, 1600);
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
                    <b>Livraison standard</b> 48 h à Dakar, 3 à 5 jours ouvrés ailleurs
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
                  <Payment
                    icon={<CreditCard />}
                    label="Carte bancaire"
                    value="card"
                    method={method}
                    setMethod={setMethod}
                  />
                  <Payment
                    icon={<Smartphone />}
                    label="Wave / PayTech"
                    value="mobile"
                    method={method}
                    setMethod={setMethod}
                  />
                  <Payment
                    icon={<Wallet />}
                    label="À la livraison"
                    value="delivery"
                    method={method}
                    setMethod={setMethod}
                  />
                </div>
                {method === "card" && (
                  <div className="fields">
                    <Field label="Nom sur la carte" required wide />
                    <Field
                      label="Numéro de carte"
                      required
                      placeholder="0000 0000 0000 0000"
                      wide
                    />
                    <Field label="Expiration" required placeholder="MM/AA" />
                    <Field label="CVC" required placeholder="123" />
                  </div>
                )}
                {method === "mobile" && (
                  <div className="fields">
                    <Field
                      label="Numéro mobile money"
                      type="tel"
                      required
                      placeholder="+221 ..."
                      wide
                    />
                  </div>
                )}
                {method === "delivery" && (
                  <p className="note">
                    Paiement en espèces à la réception. Disponible uniquement à Dakar.
                  </p>
                )}
                <button className="btn btn-or btn-block" type="submit" disabled={loading}>
                  {loading ? "Paiement en cours…" : `Payer ${formatPrice(total)}`}
                </button>
              </fieldset>
            )}
          </div>

          <aside className="summary" aria-label="Récapitulatif">
            <h2>Récapitulatif</h2>
            <ul className="summary-lines">
              {detailed.map((item) => (
                <li key={item.id}>
                  <span className="summary-thumb">
                    <img src={item.product.img} alt="" />
                    <b>{item.qty}</b>
                  </span>
                  <span>{item.product.name}</span>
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
  icon,
  label,
  value,
  method,
  setMethod,
}: {
  icon: React.ReactNode;
  label: string;
  value: Method;
  method: Method;
  setMethod: (value: Method) => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={method === value}
      className="pay-option"
      onClick={() => setMethod(value)}
    >
      {icon}
      <span>{label}</span>
      {method === value && <Check className="pay-check" />}
    </button>
  );
}
