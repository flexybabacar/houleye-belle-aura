import { useMemo, useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Check, Heart, Palette, ShoppingBag } from "lucide-react";
import { PRODUCTS, formatPrice, useCart, type Product } from "@/lib/shop";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { whatsappLink } from "@/lib/contact";

const categories = [
  "Tout",
  "Soins du visage",
  "Maquillage",
  "Parfums",
  "Soins du corps",
  "Cheveux",
  "Barbe",
];

const audiences = [
  { id: "tout", label: "Tout" },
  { id: "femme", label: "Femme" },
  { id: "homme", label: "Homme" },
] as const;
type AudienceFilter = (typeof audiences)[number]["id"];

const matchesAudience = (product: Product, audience: AudienceFilter) =>
  audience === "tout" || product.audience === audience || product.audience === "mixte";

export function HauteBoutique() {
  const search = useSearch({ from: "/boutique" });
  const navigate = useNavigate({ from: "/boutique" });
  const audience: AudienceFilter =
    search.pour === "femme" || search.pour === "homme" ? search.pour : "tout";
  const forAudience = PRODUCTS.filter((product) => matchesAudience(product, audience)).sort(
    // En vue Homme, la gamme dédiée passe avant les produits mixtes.
    (a, b) =>
      audience === "homme" ? Number(a.audience !== "homme") - Number(b.audience !== "homme") : 0,
  );
  const available = categories.filter(
    (item) => item === "Tout" || forAudience.some((product) => product.category === item),
  );
  const category =
    search.categorie && available.includes(search.categorie) ? search.categorie : "Tout";
  const [sort, setSort] = useState("featured");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const { add } = useCart();

  const go = (next: { pour?: AudienceFilter; categorie?: string }) => {
    const pour = next.pour ?? audience;
    const categorie = next.categorie ?? category;
    navigate({
      search: {
        ...(pour !== "tout" ? { pour } : {}),
        ...(categorie !== "Tout" ? { categorie } : {}),
      },
      replace: true,
      resetScroll: false,
    });
  };
  const setCategory = (value: string) => go({ categorie: value });
  const setAudience = (value: AudienceFilter) => go({ pour: value, categorie: "Tout" });

  const filtered = useMemo(() => {
    const list =
      category === "Tout"
        ? [...forAudience]
        : forAudience.filter((product) => product.category === category);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audience, category, sort]);

  const toggleFavorite = (id: string) =>
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  const addToCart = (id: string) => {
    add(id);
    setJustAdded(id);
    window.setTimeout(() => setJustAdded((current) => (current === id ? null : current)), 1800);
  };

  return (
    <div className="page">
      <SiteHeader />
      <main className="shop">
        <header className="page-intro">
          <h1>{audience === "homme" ? "Houleye Homme" : "La boutique"}</h1>
          <p>
            {audience === "homme"
              ? "Barbe, soins du corps, visage et parfums : une gamme pensée pour les hommes, choisie à Dakar."
              : `${PRODUCTS.length} produits sélectionnés à Dakar, du sérum quotidien au parfum de soirée.`}
          </p>
        </header>

        <div className="audience-switch" role="group" aria-label="Pour qui">
          {audiences.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={audience === item.id}
              onClick={() => setAudience(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="shop-toolbar">
          <div className="chips" role="group" aria-label="Filtrer par catégorie">
            {available.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="shop-sort">
            <span>Trier</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Notre sélection</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="rating">Mieux notés</option>
            </select>
          </label>
        </div>

        <p className="shop-count" aria-live="polite">
          {filtered.length} produit{filtered.length > 1 ? "s" : ""}
          {category !== "Tout" ? ` en ${category.toLowerCase()}` : ""}
          {audience !== "tout" ? ` pour ${audience === "homme" ? "homme" : "femme"}` : ""}
        </p>

        {filtered.length === 0 ? (
          <div className="empty">
            <p>Aucun produit dans cette catégorie pour le moment.</p>
            <button type="button" className="btn btn-dark" onClick={() => setCategory("Tout")}>
              Voir toute la collection
            </button>
          </div>
        ) : (
          <ul className="product-grid">
            {filtered.map((product) => {
              const liked = favorites.includes(product.id);
              const added = justAdded === product.id;
              return (
                <li key={product.id} className="card">
                  <div className="card-media">
                    <Link
                      to="/produit/$id"
                      params={{ id: product.id }}
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <img src={product.img} alt="" loading="lazy" />
                    </Link>
                    {product.tag && <span className="tag">{product.tag}</span>}
                    <button
                      type="button"
                      className={`card-fav ${liked ? "is-on" : ""}`}
                      onClick={() => toggleFavorite(product.id)}
                      aria-pressed={liked}
                      aria-label={`${liked ? "Retirer" : "Ajouter"} ${product.name} ${liked ? "des" : "aux"} favoris`}
                    >
                      <Heart />
                    </button>
                  </div>
                  <div className="card-body">
                    <p className="card-cat">{product.category}</p>
                    <h2>
                      <Link to="/produit/$id" params={{ id: product.id }}>
                        {product.name}
                      </Link>
                    </h2>
                    <p className="card-price">
                      {formatPrice(product.price)}
                      {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
                    </p>
                  </div>
                  {product.variants ? (
                    <Link to="/produit/$id" params={{ id: product.id }} className="card-add">
                      <Palette /> Choisir ma {(product.variantLabel ?? "teinte").toLowerCase()}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className={`card-add ${added ? "is-done" : ""}`}
                      onClick={() => addToCart(product.id)}
                    >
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
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <aside className="advice">
          <h2>Vous hésitez entre deux teintes ?</h2>
          <p>
            Envoyez-nous une photo à la lumière du jour : nous vous conseillons la nuance juste,
            sous 24 h.
          </p>
          <a
            href={whatsappLink(
              "Bonjour Houleye, j'hésite entre deux teintes. Pouvez-vous me conseiller ?",
            )}
            target="_blank"
            rel="noreferrer"
            className="btn btn-or"
          >
            Demander conseil sur WhatsApp
          </a>
        </aside>
      </main>
      <SiteFooter />
    </div>
  );
}
