import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Heart, Menu, Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, formatPrice, useCart } from "@/lib/shop";

const categories = ["Tout", "Soins du visage", "Maquillage", "Parfums", "Soins du corps", "Cheveux"];

export function HauteBoutique() {
  const [menu, setMenu] = useState(false);
  const [filters, setFilters] = useState(false);
  const [category, setCategory] = useState("Tout");
  const [sort, setSort] = useState("featured");
  const [favorites, setFavorites] = useState<string[]>([]);
  const { count, add } = useCart();

  const filtered = useMemo(() => {
    let list = category === "Tout" ? [...PRODUCTS] : PRODUCTS.filter((product) => product.category === category);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, sort]);

  const toggleFavorite = (id: string) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <main className="haute-shop">
      <header className="shop-header">
        <button onClick={() => setMenu(true)} aria-label="Ouvrir le menu"><Menu /><span>Menu</span></button>
        <Link to="/" className="shop-logo">HOULEYE<span>BEAUTY MAISON</span></Link>
        <div className="shop-actions">
          <button aria-label="Recherche"><Search /></button>
          <Link to="/panier" aria-label="Panier"><ShoppingBag />{count > 0 && <b>{count}</b>}</Link>
        </div>
      </header>

      {menu && (
        <div className="shop-menu">
          <button onClick={() => setMenu(false)} aria-label="Fermer"><X /></button>
          <p>Navigation</p>
          <nav>
            <Link to="/" onClick={() => setMenu(false)}>Accueil</Link>
            <Link to="/boutique" onClick={() => setMenu(false)}>La boutique</Link>
            <Link to="/a-propos" onClick={() => setMenu(false)}>La maison</Link>
            <Link to="/contact" onClick={() => setMenu(false)}>Contact</Link>
            <Link to="/compte" onClick={() => setMenu(false)}>Mon compte</Link>
            <Link to="/panier" onClick={() => setMenu(false)}>Mon panier</Link>
          </nav>
        </div>
      )}

      <section className="shop-hero">
        <div className="shop-hero-copy">
          <Link to="/" className="shop-back"><ArrowLeft /> Retour</Link>
          <p>Collection permanente</p>
          <h1>La boutique<br /><em>Houleye</em></h1>
        </div>
        <div className="shop-hero-stat"><strong>{String(PRODUCTS.length).padStart(2, "0")}</strong><span>Objets<br />d'exception</span></div>
      </section>

      <section className="shop-toolbar">
        <button className="shop-filter-trigger" onClick={() => setFilters(true)}><SlidersHorizontal /> Filtres</button>
        <div className="shop-category-tabs">
          {categories.map((item) => (
            <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <label className="shop-sort">
          <span>Tri</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Mis en avant</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="rating">Mieux notés</option>
          </select>
        </label>
      </section>

      {filters && (
        <aside className="shop-mobile-filters">
          <div><p>Filtrer la collection</p><button onClick={() => setFilters(false)} aria-label="Fermer"><X /></button></div>
          <div className="shop-mobile-options">
            {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => { setCategory(item); setFilters(false); }}>{item}</button>)}
          </div>
        </aside>
      )}

      <section className="shop-grid-section">
        <div className="shop-grid-head"><p>{String(filtered.length).padStart(2, "0")} créations</p><span>Houleye — Dakar</span></div>
        {filtered.length === 0 ? (
          <div className="shop-empty">Aucune création dans cette catégorie.</div>
        ) : (
          <div className="shop-grid">
            {filtered.map((product, index) => {
              const liked = favorites.includes(product.id);
              return (
                <article className="shop-product" key={product.id}>
                  <Link to="/produit/$id" params={{ id: product.id }} className="shop-product-image">
                    <img src={product.img} alt={product.name} loading="lazy" />
                    {product.tag && <span className="shop-tag">{product.tag}</span>}
                    <b>{String(index + 1).padStart(2, "0")}</b>
                  </Link>
                  <button className={`shop-favorite ${liked ? "active" : ""}`} onClick={() => toggleFavorite(product.id)} aria-label={liked ? "Retirer des favoris" : "Ajouter aux favoris"}><Heart /></button>
                  <div className="shop-product-info">
                    <p>{product.category}</p>
                    <div><Link to="/produit/$id" params={{ id: product.id }}><h2>{product.name}</h2></Link><strong>{formatPrice(product.price)}</strong></div>
                  </div>
                  <button className="shop-add" onClick={() => add(product.id)}><span>Ajouter au panier</span><ShoppingBag /></button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="shop-end">
        <p>Besoin d'un conseil?</p>
        <h2>Trouvez votre<br /><em>rituel idéal.</em></h2>
        <Link to="/contact">Parler à notre maison <ArrowRight /></Link>
      </section>
    </main>
  );
}
