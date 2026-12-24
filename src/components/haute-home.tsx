import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Palette,
  Pause,
  Play,
  Plus,
  ShoppingBag,
} from "lucide-react";
import campaignStill from "@/assets/campaign-still.asset.json";
import campaignFilm from "@/assets/houleye-film.mp4.asset.json";
import catVisage from "@/assets/produit-1.jpg";
import catMakeup from "@/assets/produit-6.jpg";
import catParfum from "@/assets/produit-3.jpg";
import catCorps from "@/assets/produit-5.jpg";
import catCheveux from "@/assets/produit-7.jpg";
import campagneSerum from "@/assets/campagne-serum.jpg";
import campagneBissap from "@/assets/campagne-bissap.jpg";
import { PRODUCTS, formatPrice, getProduct, openCart, useCart } from "@/lib/shop";
import { PHONE_DISPLAY, whatsappLink } from "@/lib/contact";
import { ShadeRibbon, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Nuancier } from "@/components/nuancier";
import { useAutoSlide } from "@/lib/use-auto-slide";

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
/* Le nom en deux lignes pour l'apparition : « Sérum » / « Éclat Or ». */
const featuredLines = [
  featured.name.split(" ")[0],
  featured.name.split(" ").slice(1).join(" "),
].filter(Boolean);

const ritual = [
  {
    id: "9",
    step: "Préparer",
    use: "Dix minutes de masque pour réhydrater la peau après la journée.",
  },
  { id: "1", step: "Traiter", use: "Trois gouttes de sérum, pressées du bout des doigts." },
  { id: "4", step: "Nourrir", use: "La crème de nuit, en mouvements remontants." },
  { id: "5", step: "Sublimer", use: "Quelques gouttes d’huile sur le corps encore humide." },
].map((item) => ({ ...item, product: getProduct(item.id)! }));
const ritualTotal = ritual.reduce((sum, item) => sum + item.product.price, 0);

const shelf = [
  ...PRODUCTS.filter(
    (product) => product.tag && product.id !== featured.id && product.audience !== "homme",
  ),
  ...["2", "3", "8"].map((id) => getProduct(id)!),
].filter((product, index, list) => list.findIndex((item) => item.id === product.id) === index);

const menPicks = ["13", "17", "14", "15"].map((id) => getProduct(id)!);
const menCount = PRODUCTS.filter((product) => product.audience === "homme").length;

const faq = [
  [
    "Combien coûte la livraison ?",
    "3 500 FCFA, et offerte dès 50 000 FCFA d’achat. À Dakar, votre commande arrive en moins de 24 h ; ailleurs au Sénégal, sous 3 à 5 jours ouvrés.",
  ],
  [
    "Comment payer avec Wave ?",
    "À l’étape paiement, choisissez « Wave / PayTech ». Vous êtes redirigée vers une page sécurisée pour valider le paiement depuis votre téléphone.",
  ],
  ["Puis-je payer à la livraison ?", "Oui, en espèces, pour toute commande livrée à Dakar."],
  [
    "Puis-je retourner un produit ?",
    "Oui, sous 30 jours, tant que le produit n’a pas été ouvert. Écrivez-nous pour organiser le retour.",
  ],
  [
    "Comment choisir ma teinte ?",
    "Utilisez le nuancier ci-dessus, ou envoyez-nous une photo prise à la lumière du jour sur WhatsApp : nous vous répondons sous 24 h.",
  ],
];

export function HauteHome() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);
  const [liked, setLiked] = useState<string[]>([]);
  const { add } = useCart();
  const spotlightRef = useRef<HTMLElement>(null);
  const [spotlightState, setSpotlightState] = useState<"idle" | "armed" | "in">("idle");
  const shelfRef = useRef<HTMLUListElement>(null);
  const [shelfEdges, setShelfEdges] = useState({ start: true, end: false });
  const universeRef = useRef<HTMLDivElement>(null);
  const menRef = useRef<HTMLUListElement>(null);

  // Sur téléphone, les rangées de produits défilent seules.
  useAutoSlide(universeRef, { interval: 3200 });
  useAutoSlide(shelfRef);
  useAutoSlide(menRef, { interval: 3000 });

  // L'unique apparition orchestrée de la page : la pièce maîtresse se pose à l'arrivée.
  useEffect(() => {
    const section = spotlightRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (section.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    setSpotlightState("armed");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSpotlightState("in");
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const updateShelfEdges = () => {
    const row = shelfRef.current;
    if (!row) return;
    setShelfEdges({
      start: row.scrollLeft < 8,
      end: row.scrollLeft + row.clientWidth > row.scrollWidth - 8,
    });
  };

  useEffect(() => {
    updateShelfEdges();
    window.addEventListener("resize", updateShelfEdges);
    return () => window.removeEventListener("resize", updateShelfEdges);
  }, []);

  const scrollShelf = (direction: 1 | -1) => {
    const row = shelfRef.current;
    if (!row) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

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

  const confirm = (key: string) => {
    setFlash(key);
    window.setTimeout(() => setFlash((current) => (current === key ? null : current)), 2000);
  };

  const addOne = (id: string) => {
    add(id);
    confirm(id);
  };

  const addRitual = () => {
    ritual.forEach((item) => add(item.product.id, 1, { reveal: false }));
    openCart(ritual.map((item) => item.product.id));
    confirm("ritual");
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

        <ul className="home-strip" aria-label="Nos services en bref">
          <li>Livrée en moins de 24 h à Dakar</li>
          <li>Livraison offerte dès 50 000 FCFA</li>
          <li>Wave, Orange Money, carte ou espèces</li>
          <li>
            Conseil au{" "}
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              {PHONE_DISPLAY}
            </a>
          </li>
        </ul>

        <section className="universes" id="univers" aria-labelledby="universes-title">
          <div className="section-head">
            <h2 id="universes-title">Cinq univers, une même exigence</h2>
            <p>
              Chaque produit est testé sur des peaux claires, mates et ébène avant d’entrer dans la
              boutique.
            </p>
          </div>
          <div className="universe-row" ref={universeRef}>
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
          <span className="slide-track" aria-hidden="true" />
        </section>

        <section
          ref={spotlightRef}
          className={`spotlight ${spotlightState === "idle" ? "" : `is-${spotlightState}`}`}
          aria-labelledby="spotlight-title"
        >
          <div className="spotlight-media">
            <img
              src={campagneSerum}
              alt="Le Sérum Éclat Or sur un socle de travertin, dans la lumière du matin"
              width={1920}
              height={1920}
              loading="lazy"
            />
          </div>
          <div className="spotlight-inner">
            <div className="spotlight-copy">
              <p className="spotlight-brand">{featured.brand}</p>
              <h2 id="spotlight-title">
                {featuredLines.map((line, index) => (
                  <span
                    key={line}
                    className="spotlight-line"
                    style={{ "--i": index } as React.CSSProperties}
                  >
                    <span>{line}</span>
                  </span>
                ))}
              </h2>
              <p className="spotlight-desc">{featured.description}</p>
              <div className="spotlight-actions">
                <p className="spotlight-price">{formatPrice(featured.price)}</p>
                <button type="button" className="btn btn-dark" onClick={() => addOne(featured.id)}>
                  {flash === featured.id ? (
                    <>
                      <Check /> Ajouté au panier
                    </>
                  ) : (
                    <>
                      <ShoppingBag /> Ajouter au panier
                    </>
                  )}
                </button>
                <Link to="/produit/$id" params={{ id: featured.id }} className="link-quiet">
                  Voir le produit
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="ritual" aria-labelledby="ritual-title">
          <div className="ritual-inner">
            <div className="ritual-aside">
              <div className="ritual-head">
                <h2 id="ritual-title">Le rituel du soir</h2>
                <p>
                  Quatre gestes, dans cet ordre, pour une peau reposée au réveil. Comptez dix
                  minutes.
                </p>
              </div>
              <div className="ritual-total">
                <p>
                  Le rituel complet <strong>{formatPrice(ritualTotal)}</strong>
                  <span>La livraison est offerte.</span>
                </p>
                <button type="button" className="btn btn-dark" onClick={addRitual}>
                  {flash === "ritual" ? (
                    <>
                      <Check /> Rituel ajouté au panier
                    </>
                  ) : (
                    <>
                      <Plus /> Ajouter les 4 soins au panier
                    </>
                  )}
                </button>
              </div>
            </div>
            <ol className="ritual-steps">
              {ritual.map((item, index) => (
                <li key={item.id}>
                  <Link to="/produit/$id" params={{ id: item.id }} className="ritual-media">
                    <img src={item.product.img} alt="" loading="lazy" />
                    <span className="ritual-num" aria-hidden="true">
                      {index + 1}
                    </span>
                  </Link>
                  <div className="ritual-text">
                    <h3>{item.step}</h3>
                    <p className="ritual-use">{item.use}</p>
                    <p className="ritual-product">
                      <Link to="/produit/$id" params={{ id: item.id }}>
                        {item.product.name}
                      </Link>
                      <span>{formatPrice(item.product.price)}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="manifesto" aria-label="Notre maison">
          <img
            className="manifesto-image"
            src={campagneBissap}
            alt="Fleurs de bissap séchées, beurre de karité et flacon ambré sur une pierre sombre"
            width={1920}
            height={1920}
            loading="lazy"
          />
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

        <Nuancier />

        <section className="shelf" aria-labelledby="shelf-title">
          <div className="shelf-head">
            <h2 id="shelf-title">Nouveautés et offres</h2>
            <div className="shelf-controls">
              <Link to="/boutique" className="link-quiet">
                Toute la boutique
              </Link>
              <button
                type="button"
                className="shelf-arrow"
                onClick={() => scrollShelf(-1)}
                disabled={shelfEdges.start}
                aria-label="Produits précédents"
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                className="shelf-arrow"
                onClick={() => scrollShelf(1)}
                disabled={shelfEdges.end}
                aria-label="Produits suivants"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          <ul className="shelf-row" ref={shelfRef} onScroll={updateShelfEdges}>
            {shelf.map((product) => {
              const isLiked = liked.includes(product.id);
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
                      className={`card-fav ${isLiked ? "is-on" : ""}`}
                      aria-pressed={isLiked}
                      aria-label={`${isLiked ? "Retirer" : "Ajouter"} ${product.name} ${isLiked ? "des" : "aux"} favoris`}
                      onClick={() =>
                        setLiked((current) =>
                          current.includes(product.id)
                            ? current.filter((id) => id !== product.id)
                            : [...current, product.id],
                        )
                      }
                    >
                      <Heart />
                    </button>
                  </div>
                  <div className="card-body">
                    <p className="card-cat">{product.category}</p>
                    <h3>
                      <Link to="/produit/$id" params={{ id: product.id }}>
                        {product.name}
                      </Link>
                    </h3>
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
                      className={`card-add ${flash === product.id ? "is-done" : ""}`}
                      onClick={() => addOne(product.id)}
                    >
                      {flash === product.id ? (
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
          <span className="slide-track" aria-hidden="true" />
        </section>

        <section className="men" aria-labelledby="men-title">
          <div className="men-inner">
            <div className="men-copy">
              <h2 id="men-title">Houleye Homme</h2>
              <p>
                Barbe, peau et parfum : {menCount} soins choisis pour les hommes, avec la même
                exigence que le reste de la maison.
              </p>
              <Link to="/boutique" search={{ pour: "homme" }} className="btn btn-or">
                Découvrir la gamme homme
              </Link>
            </div>
            <ul className="men-row" ref={menRef}>
              {menPicks.map((product) => (
                <li key={product.id}>
                  <Link to="/produit/$id" params={{ id: product.id }} className="men-item">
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
            <span className="slide-track" aria-hidden="true" />
          </div>
        </section>

        <section className="promises" aria-label="Nos services">
          <div>
            <h3>Livraison soignée</h3>
            <p>
              En moins de 24 h à Dakar, 3 à 5 jours ailleurs au Sénégal. Offerte dès 50 000 FCFA.
            </p>
          </div>
          <div>
            <h3>Paiement à votre façon</h3>
            <p>Wave, Orange Money, carte bancaire, ou en espèces à la livraison à Dakar.</p>
          </div>
          <div>
            <h3>Conseil de teinte</h3>
            <p>Une hésitation sur une nuance ? Notre équipe vous répond sous 24 h.</p>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="link-quiet">
              Écrire au {PHONE_DISPLAY}
            </a>
          </div>
        </section>

        <section className="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Vos questions</h2>
          <div className="faq-list">
            {faq.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
