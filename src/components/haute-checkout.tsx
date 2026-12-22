import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, CreditCard, Lock, Menu, Smartphone, Wallet, X } from "lucide-react";
import { formatPrice, useCart } from "@/lib/shop";

type Method = "card" | "mobile" | "delivery";

export function HauteCheckout() {
  const { detailed, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [menu, setMenu] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [method, setMethod] = useState<Method>("card");
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState({ email: "", firstName: "", lastName: "", phone: "", address: "", city: "Dakar", country: "Sénégal" });
  const shipping = subtotal >= 50000 || subtotal === 0 ? 0 : 3500;
  const total = subtotal + shipping;

  if (detailed.length === 0 && !loading) return <main className="checkout-empty"><p>Votre commande est vide</p><Link to="/boutique">Retour à la boutique</Link></main>;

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

        localStorage.setItem("houleye-last-order", JSON.stringify({ id, total, method: "wave-paytech", email: contact.email }));
        window.location.assign(data.redirectUrl);
        return;
      } catch (error) {
        console.error(error);
        setLoading(false);
        window.alert(error instanceof Error ? error.message : "Le paiement PayTech est indisponible.");
        return;
      }
    }

    window.setTimeout(() => { localStorage.setItem("houleye-last-order", JSON.stringify({ id, total, method })); clear(); navigate({ to: "/checkout-success", search: { id } }); }, 1600);
  };

  return (
    <main className="haute-checkout">
      <header className="checkout-header"><button onClick={() => setMenu(true)} aria-label="Menu"><Menu /><span>Menu</span></button><Link to="/" className="checkout-logo">HOULEYE<span>BEAUTY MAISON</span></Link><Link to="/panier" className="checkout-back"><ArrowLeft /> Panier</Link></header>
      {menu && <div className="checkout-menu"><button onClick={() => setMenu(false)}><X /></button><p>Navigation</p><nav><Link to="/">Accueil</Link><Link to="/boutique">La boutique</Link><Link to="/panier">Panier</Link><Link to="/contact">Contact</Link><Link to="/a-propos">La maison</Link><Link to="/compte">Mon compte</Link></nav></div>}

      <section className="checkout-top"><p>Paiement sécurisé</p><h1>Finaliser<br /><em>ma commande</em></h1><div className="checkout-steps">{["Informations", "Livraison", "Paiement"].map((label, index) => <div key={label} className={step >= index + 1 ? "active" : ""}><span>{step > index + 1 ? <Check /> : index + 1}</span><b>{label}</b></div>)}</div></section>

      <form className="checkout-layout" onSubmit={submit}>
        <div className="checkout-form">
          <section className={`checkout-step ${step === 1 ? "open" : ""}`}>
            <div className="checkout-step-title"><span>01</span><h2>Informations</h2></div>
            <div className="checkout-fields"><Field label="Adresse email" type="email" required value={contact.email} onChange={(value) => setContact({ ...contact, email: value })} wide /><Field label="Prénom" required value={contact.firstName} onChange={(value) => setContact({ ...contact, firstName: value })} /><Field label="Nom" required value={contact.lastName} onChange={(value) => setContact({ ...contact, lastName: value })} /><Field label="Téléphone" required value={contact.phone} onChange={(value) => setContact({ ...contact, phone: value })} wide /></div>
            {step === 1 && <button type="button" className="checkout-next" onClick={() => setStep(2)}>Continuer vers la livraison</button>}
          </section>

          {step >= 2 && <section className="checkout-step open"><div className="checkout-step-title"><span>02</span><h2>Livraison</h2></div><div className="checkout-fields"><Field label="Adresse" required value={contact.address} onChange={(value) => setContact({ ...contact, address: value })} wide /><Field label="Ville" required value={contact.city} onChange={(value) => setContact({ ...contact, city: value })} /><Field label="Pays" required value={contact.country} onChange={(value) => setContact({ ...contact, country: value })} /></div><div className="delivery-choice"><div><b>Livraison standard</b><span>3 à 5 jours ouvrés</span></div><strong>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</strong></div>{step === 2 && <button type="button" className="checkout-next" onClick={() => setStep(3)}>Continuer vers le paiement</button>}</section>}

          {step >= 3 && <section className="checkout-step open"><div className="checkout-step-title"><span>03</span><h2>Paiement sécurisé <Lock /></h2></div><div className="payment-options"><Payment icon={<CreditCard />} label="Carte bancaire" value="card" method={method} setMethod={setMethod} /><Payment icon={<Smartphone />} label="Wave / PayTech" value="mobile" method={method} setMethod={setMethod} /><Payment icon={<Wallet />} label="À la livraison" value="delivery" method={method} setMethod={setMethod} /></div>{method === "card" && <div className="checkout-fields"><Field label="Nom sur la carte" required wide /><Field label="Numéro de carte" required placeholder="0000 0000 0000 0000" wide /><Field label="Expiration" required placeholder="MM/AA" /><Field label="CVC" required placeholder="123" /></div>}{method === "mobile" && <Field label="Numéro mobile money" required placeholder="+221 ..." wide />}{method === "delivery" && <p className="delivery-note">Paiement en espèces à la réception. Disponible uniquement à Dakar.</p>}<button className="checkout-pay" type="submit" disabled={loading}>{loading ? "Traitement sécurisé..." : `Payer ${formatPrice(total)}`}<Lock /></button></section>}
        </div>

        <aside className="checkout-summary"><p>Votre sélection</p><h2>Récapitulatif</h2><div className="checkout-products">{detailed.map((item) => <div key={item.id}><div className="checkout-product-image"><img src={item.product.img} alt={item.product.name} /><b>{item.qty}</b></div><span>{item.product.name}</span><strong>{formatPrice(item.product.price * item.qty)}</strong></div>)}</div><div className="checkout-totals"><div><span>Sous-total</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Livraison</span><strong>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</strong></div><div><span>Total</span><strong>{formatPrice(total)}</strong></div></div></aside>
      </form>
    </main>
  );
}

function Field({ label, value, onChange, type = "text", required, placeholder, wide }: { label: string; value?: string; onChange?: (value: string) => void; type?: string; required?: boolean; placeholder?: string; wide?: boolean }) {
  return <label className={wide ? "wide" : ""}><span>{label}{required ? " *" : ""}</span><input type={type} value={value} onChange={(event) => onChange?.(event.target.value)} required={required} placeholder={placeholder} /></label>;
}

function Payment({ icon, label, value, method, setMethod }: { icon: React.ReactNode; label: string; value: Method; method: Method; setMethod: (value: Method) => void }) {
  return <button type="button" className={method === value ? "active" : ""} onClick={() => setMethod(value)}>{icon}<span>{label}</span>{method === value && <Check />}</button>;
}
