import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { formatPrice, useCart } from "@/lib/shop";

export function HauteCart() {
  const { detailed, subtotal, setQty, remove } = useCart();
  const [menu, setMenu] = useState(false);
  const shipping = subtotal >= 50000 || subtotal === 0 ? 0 : 3500;
  const total = subtotal + shipping;
  const freeRemaining = Math.max(0, 50000 - subtotal);

  return (
    <main className="haute-cart">
      <header className="cart-header">
        <button onClick={() => setMenu(true)} aria-label="Ouvrir le menu"><Menu /><span>Menu</span></button>
        <Link to="/" className="cart-logo">HOULEYE<span>BEAUTY MAISON</span></Link>
        <Link to="/boutique" className="cart-close" aria-label="Continuer mes achats"><X /></Link>
      </header>
      {menu && <div className="cart-menu"><button onClick={() => setMenu(false)} aria-label="Fermer"><X /></button><p>Navigation</p><nav><Link to="/">Accueil</Link><Link to="/boutique">La boutique</Link><Link to="/a-propos">La maison</Link><Link to="/contact">Contact</Link><Link to="/compte">Mon compte</Link><Link to="/panier">Mon panier</Link></nav></div>}

      <section className="cart-hero"><Link to="/boutique" className="cart-back"><ArrowLeft /> Continuer mes achats</Link><p>Votre sélection</p><h1>Mon <em>panier</em></h1><b>{String(detailed.length).padStart(2, "0")}</b></section>

      {detailed.length === 0 ? (
        <section className="cart-empty"><ShoppingBag /><p>Votre panier attend sa première beauté.</p><h2>Ouvrez le monde<br /><em>Houleye.</em></h2><Link to="/boutique">Découvrir la boutique <ArrowRight /></Link></section>
      ) : (
        <section className="cart-layout">
          <div className="cart-items">
            <div className="cart-items-head"><p>Articles</p><span>Quantité</span><b>Prix</b></div>
            {detailed.map((item, index) => (
              <article className="cart-item" key={item.id}>
                <Link to="/produit/$id" params={{ id: item.id }} className="cart-item-image"><img src={item.product.img} alt={item.product.name} /><span>{String(index + 1).padStart(2, "0")}</span></Link>
                <div className="cart-item-copy"><p>{item.product.category}</p><Link to="/produit/$id" params={{ id: item.id }}><h2>{item.product.name}</h2></Link><button onClick={() => remove(item.id)}>Retirer</button></div>
                <div className="cart-quantity"><button onClick={() => setQty(item.id, item.qty - 1)}><Minus /></button><span>{item.qty}</span><button onClick={() => setQty(item.id, item.qty + 1)}><Plus /></button></div>
                <strong>{formatPrice(item.product.price * item.qty)}</strong>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <p>Récapitulatif</p><h2>Votre commande</h2>
            <div className="cart-progress"><div><span style={{ width: `${Math.min(100, (subtotal / 50000) * 100)}%` }} /></div><p>{freeRemaining === 0 ? "Livraison offerte" : `${formatPrice(freeRemaining)} avant la livraison offerte`}</p></div>
            <div className="cart-totals"><div><span>Sous-total</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Livraison</span><strong>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</strong></div><div className="cart-total"><span>Total</span><strong>{formatPrice(total)}</strong></div></div>
            <Link to="/checkout" className="cart-checkout">Passer la commande <ArrowRight /></Link>
            <span className="cart-secure">Paiement sécurisé · Retour sous 30 jours</span>
          </aside>
        </section>
      )}
    </main>
  );
}
