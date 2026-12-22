import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Heart, Menu, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Truck, X } from "lucide-react";
import { formatPrice, getProduct, PRODUCTS, useCart } from "@/lib/shop";

export function HauteProduct({ id }: { id: string }) {
  const product = getProduct(id);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [menu, setMenu] = useState(false);
  const [added, setAdded] = useState(false);
  const { add, count } = useCart();
  const navigate = useNavigate();

  if (!product) return <div className="haute-shop"><main className="shop-empty">Produit introuvable</main></div>;

  const related = PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const addToCart = () => { add(product.id, qty); setAdded(true); window.setTimeout(() => setAdded(false), 1800); };

  return (
    <main className="haute-product-page">
      <header className="product-header">
        <button onClick={() => setMenu(true)} aria-label="Ouvrir le menu"><Menu /><span>Menu</span></button>
        <Link to="/" className="product-logo">HOULEYE<span>BEAUTY MAISON</span></Link>
        <Link to="/panier" className="product-bag" aria-label="Panier"><ShoppingBag />{count > 0 && <b>{count}</b>}</Link>
      </header>

      {menu && <div className="product-menu"><button onClick={() => setMenu(false)} aria-label="Fermer"><X /></button><p>Navigation</p><nav><Link to="/">Accueil</Link><Link to="/boutique">La boutique</Link><Link to="/a-propos">La maison</Link><Link to="/contact">Contact</Link><Link to="/compte">Mon compte</Link><Link to="/panier">Mon panier</Link></nav></div>}

      <section className="product-main">
        <div className="product-gallery">
          <Link to="/boutique" className="product-back"><ArrowLeft /> Collection</Link>
          <div className="product-main-image">
            {product.tag && <span>{product.tag}</span>}
            <img src={product.img} alt={product.name} />
            <b>01 / 04</b>
          </div>
          <div className="product-thumbs" aria-hidden="true">{[product.img, product.img, product.img].map((image, index) => <button key={index} className={index === 0 ? "active" : ""}><img src={image} alt="" /></button>)}</div>
        </div>

        <div className="product-detail">
          <p className="product-category">Houleye / {product.category}</p>
          <h1>{product.name}</h1>
          <div className="product-review"><span>★★★★★</span><b>4.9</b><em>128 avis vérifiés</em></div>
          <div className="product-price"><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div>
          <p className="product-description">{product.description}</p>

          <div className="product-choice"><p>Quantité</p><div><button onClick={() => setQty((value) => Math.max(1, value - 1))}><Minus /></button><span>{qty}</span><button onClick={() => setQty((value) => value + 1)}><Plus /></button></div></div>

          <div className="product-buttons">
            <button className="product-add" onClick={addToCart}>{added ? <><Check /> Ajouté au panier</> : <>Ajouter au panier <ShoppingBag /></>}</button>
            <button className={`product-heart ${liked ? "active" : ""}`} onClick={() => setLiked((value) => !value)} aria-label="Favori"><Heart /></button>
          </div>
          <button className="product-buy" onClick={() => { add(product.id, qty); navigate({ to: "/checkout" }); }}>Acheter maintenant <ArrowRight /></button>

          <div className="product-services">
            <div><Truck /><span><b>Livraison</b>Offerte dès 50 000 FCFA</span></div>
            <div><ShieldCheck /><span><b>Paiement</b>100% sécurisé</span></div>
            <div><RotateCcw /><span><b>Retours</b>Sous 30 jours</span></div>
          </div>
        </div>
      </section>

      {related.length > 0 && <section className="product-related"><div><p>Vous pourriez aussi aimer</p><h2>Dans le même univers</h2></div><div className="product-related-grid">{related.map((item) => <Link key={item.id} to="/produit/$id" params={{ id: item.id }}><div><img src={item.img} alt={item.name} /><span>{item.category}</span></div><h3>{item.name}</h3><p>{formatPrice(item.price)}</p></Link>)}</div></section>}
    </main>
  );
}
