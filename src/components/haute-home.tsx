import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Pause, Play, ShoppingBag } from "lucide-react";
import campaignStill from "@/assets/campaign-still.asset.json";
import campaignFilm from "@/assets/houleye-film.mp4.asset.json";
import catVisage from "@/assets/cat-visage.jpg";
import catMakeup from "@/assets/cat-makeup.jpg";
import catParfum from "@/assets/cat-parfum.jpg";
import catCorps from "@/assets/cat-corps.jpg";
import catCheveux from "@/assets/cat-cheveux.jpg";
import hero from "@/assets/hero.jpg";
import { PRODUCTS, formatPrice, getProduct, useCart } from "@/lib/shop";
import { ShadeRibbon, SiteFooter, SiteHeader } from "@/components/site-chrome";

const universes = [
  {
    name: "Visage",
    category: "Soins du visage",
    image: catVisage,
    line: "Sérums, crèmes et masques",
  },
  {
    name: "Maquillage",
    category: "Maquillage",
    image: catMakeup,
    line: "Rouges, gloss et palettes",
  },
  {
    name: "Parfums",
    category: "Parfums",
    image: catParfum,
    line: "Eaux de parfum ambrées et boisées",
  },
  { name: "Corps", category: "Soins du corps", image: catCorps, line: "Huiles et laits fondants" },
  { name: "Cheveux", category: "Cheveux", image: catCheveux, line: "Brumes et sérums brillance" },
];

const featured = getProduct("1")!;
const companions = ["2", "3", "8"].map((id) => getProduct(id)!);

export function HauteHome() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      setVideoEnabled(!motion.matches);
      if (motion.matches) setPlaying(false);
    };
    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => motion.removeEventListener("change", updateMotion);
  }, []);

  const toggleVideo = () => {
    if (!videoEnabled) {
      setVideoEnabled(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  };

  const addFeatured = () => {
    add(featured.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="page home">
      <SiteHeader overlay />

      <main>
        <section className="hero" aria-label="La collection Houleye">
          <div className="hero-media">
            <img
              src={campaignStill.url}
              alt="Flacons dorés et soins sur un socle de pierre, entre soie et reflets d’eau"
              width={1792}
              height={1008}
              fetchPriority="high"
            />
            {videoEnabled && (
              <video
                ref={videoRef}
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={campaignStill.url}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onError={() => {
                  setPlaying(false);
                  setVideoEnabled(false);
                }}
                aria-hidden="true"
              >
                <source src={campaignFilm.url} type="video/mp4" />
              </video>
            )}
          </div>
          <div className="hero-shade" />
          <div className="hero-content">
            <h1>
              <span className="hero-line">
                <span>Votre beauté,</span>
              </span>
              <span className="hero-line">
                <span>votre signature.</span>
              </span>
            </h1>
            <p className="hero-lede">
              Soins, maquillage et parfums choisis à Dakar pour révéler chaque carnation.
            </p>
            <div className="hero-actions">
              <Link to="/boutique" className="btn btn-or">
                Découvrir la collection
              </Link>
              <Link to="/a-propos" className="link-quiet">
                Notre maison
              </Link>
            </div>
          </div>
          <button
            type="button"
            className="hero-play"
            onClick={toggleVideo}
            aria-label={playing ? "Mettre la vidéo en pause" : "Lire la vidéo"}
          >
            {playing ? <Pause /> : <Play />}
          </button>
        </section>

        <ShadeRibbon className="is-tall" />

        <section className="universes" id="univers" aria-labelledby="universes-title">
          <div className="section-head">
            <h2 id="universes-title">Cinq univers, une même exigence</h2>
            <p>
              Chaque produit est testé sur des peaux claires, mates et ébène avant d’entrer dans la
              boutique.
            </p>
          </div>
          <div className="universe-row">
            {universes.map((universe) => {
              const count = PRODUCTS.filter(
                (product) => product.category === universe.category,
              ).length;
              return (
                <Link
                  key={universe.name}
                  to="/boutique"
                  search={{ categorie: universe.category }}
                  className="universe"
                >
                  <img src={universe.image} alt="" loading="lazy" />
                  <span className="universe-veil" />
                  <span className="universe-text">
                    <strong>{universe.name}</strong>
                    <span>{universe.line}</span>
                    <small>
                      {count} produit{count > 1 ? "s" : ""}
                    </small>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="selection" aria-labelledby="selection-title">
          <div className="section-head">
            <h2 id="selection-title">La sélection du moment</h2>
            <Link to="/boutique" className="link-quiet">
              Voir les {PRODUCTS.length} produits
            </Link>
          </div>
          <div className="selection-grid">
            <article className="feature">
              <Link to="/produit/$id" params={{ id: featured.id }} className="feature-image">
                <img src={featured.img} alt={featured.name} loading="lazy" />
              </Link>
              <div className="feature-copy">
                <p className="feature-brand">{featured.brand}</p>
                <h3>
                  <Link to="/produit/$id" params={{ id: featured.id }}>
                    {featured.name}
                  </Link>
                </h3>
                <p className="feature-desc">{featured.description}</p>
                <p className="feature-price">{formatPrice(featured.price)}</p>
                <button type="button" className="btn btn-dark" onClick={addFeatured}>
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
              </div>
            </article>
            <ul className="companions">
              {companions.map((product) => (
                <li key={product.id}>
                  <Link to="/produit/$id" params={{ id: product.id }} className="companion">
                    <img src={product.img} alt="" loading="lazy" />
                    <span>
                      <small>{product.category}</small>
                      <strong>{product.name}</strong>
                      <em>{formatPrice(product.price)}</em>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="manifesto" aria-label="Notre maison">
          <div className="manifesto-image">
            <img
              src={hero}
              alt="Pots de crème et flacons Houleye aux bouchons cuivrés"
              loading="lazy"
            />
          </div>
          <div className="manifesto-copy">
            <blockquote>
              La beauté n’est pas une norme à atteindre. C’est une signature à révéler, sur toutes
              les peaux, sous tous les soleils.
            </blockquote>
            <p>
              Fondée à Dakar, Houleye sélectionne des formules exigeantes pour leur texture, leur
              tenue et leur justesse sur les peaux mates et foncées, trop souvent oubliées des
              grandes maisons.
            </p>
            <Link to="/a-propos" className="link-quiet on-dark">
              Lire notre histoire
            </Link>
          </div>
        </section>

        <section className="promises" aria-label="Nos services">
          <div>
            <h3>Livraison soignée</h3>
            <p>Sous 48 h à Dakar, 5 jours ailleurs. Offerte dès 50 000 FCFA.</p>
          </div>
          <div>
            <h3>Paiement à votre façon</h3>
            <p>Carte bancaire, Wave, ou en espèces à la livraison à Dakar.</p>
          </div>
          <div>
            <h3>Conseil de teinte</h3>
            <p>Une hésitation sur une nuance ? Notre équipe vous répond sous 24 h.</p>
            <Link to="/contact" className="link-quiet">
              Nous écrire
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
