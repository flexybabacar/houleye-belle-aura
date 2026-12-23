import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Heart, Menu, Search, ShoppingBag, X, Pause, Play } from "lucide-react";
import campaignStill from "@/assets/campaign-still.asset.json";
import campaignFilm from "@/assets/houleye-film.mp4.asset.json";
import catVisage from "@/assets/cat-visage.jpg";
import catMakeup from "@/assets/cat-makeup.jpg";
import catParfum from "@/assets/cat-parfum.jpg";
import catCorps from "@/assets/cat-corps.jpg";
import catCheveux from "@/assets/cat-cheveux.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";

const categories = [
  ["01", "Visage", catVisage],
  ["02", "Maquillage", catMakeup],
  ["03", "Parfums", catParfum],
  ["04", "Corps", catCorps],
  ["05", "Cheveux", catCheveux],
] as const;

const products = [
  ["Sérum Éclat", "Soin", "48 000", p1],
  ["Velours Mat", "Maquillage", "22 000", p2],
  ["Solaire N°7", "Parfum", "65 000", p3],
] as const;

export function HauteHome() {
  const [menu, setMenu] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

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
    if (!videoEnabled) { setVideoEnabled(true); return; }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="haute-home campaign-home">
      <header className="haute-header">
        <button className="haute-menu-button" onClick={() => setMenu(true)} aria-label="Ouvrir le menu"><Menu /><span>Menu</span></button>
        <Link to="/" className="haute-logo">HOULEYE<span>BEAUTY MAISON</span></Link>
        <nav className="haute-icons">
          <button aria-label="Recherche"><Search /></button>
          <button className="hide-mobile" aria-label="Favoris"><Heart /></button>
          <Link to="/panier" aria-label="Panier"><ShoppingBag /><b>2</b></Link>
        </nav>
      </header>

      {menu && (
        <div className="haute-menu">
          <button className="haute-menu-close" onClick={() => setMenu(false)} aria-label="Fermer"><X /></button>
          <span className="haute-menu-kicker">Navigation</span>
          <nav>
            <Link to="/boutique" onClick={() => setMenu(false)}>La boutique</Link>
            <a href="#univers" onClick={() => setMenu(false)}>L'univers</a>
            <Link to="/a-propos" onClick={() => setMenu(false)}>La maison</Link>
            <Link to="/contact" onClick={() => setMenu(false)}>Contact</Link>
            <Link to="/compte" onClick={() => setMenu(false)}>Mon compte</Link>
            <Link to="/panier" onClick={() => setMenu(false)}>Mon panier</Link>
          </nav>
        </div>
      )}

      <section className="campaign-hero" aria-label="La collection Houleye">
        <div className="campaign-media">
          <img src={campaignStill.url} alt="Flacons dorés et soins sur un socle de pierre, entre soie et reflets d’eau" width={1792} height={1008} fetchPriority="high" />
          {videoEnabled && (
            <video ref={videoRef} className="campaign-video" autoPlay muted loop playsInline preload="metadata" poster={campaignStill.url}
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setVideoEnabled(false); }} aria-hidden="true">
              <source src={campaignFilm.url} type="video/mp4" />
            </video>
          )}
        </div>
        <div className="campaign-shade" />
        <div className="campaign-content">
          <p className="campaign-kicker"><span /> HOULEYE · BEAUTY MAISON</p>
          <h1>Votre beauté.<br /><em>Une signature.</em></h1>
          <p className="campaign-description">L’art du soin. Le pouvoir de l’éclat.<br />Découvrez une beauté qui n’appartient qu’à vous.</p>
          <div className="campaign-actions">
            <Link to="/boutique" className="campaign-cta">Découvrir la collection <ArrowUpRight /></Link>
            <a href="#univers" className="campaign-explore">Explorer l’univers <ArrowDown /></a>
          </div>
        </div>
        <div className="campaign-footnote"><span>SOINS · MAQUILLAGE · PARFUMS</span><span>LA BEAUTÉ, AUTREMENT.</span></div>
        <button type="button" className="campaign-play" onClick={toggleVideo} aria-label={playing ? "Mettre la vidéo en pause" : "Lire la vidéo"}>
          {playing ? <Pause /> : <Play />}<span>{playing ? "Pause" : "Lecture"}</span>
        </button>
      </section>

      <div className="haute-marquee"><div>SOINS D'EXCEPTION · MAQUILLAGE · PARFUMS · BEAUTÉ AUTHENTIQUE · LIVRAISON À DAKAR & À L'INTERNATIONAL · </div></div>

      <section id="univers" className="haute-univers">
        <div className="haute-section-head reveal">
          <p>01 — L'univers</p>
          <h2>Tout ce qui vous <em>sublime</em></h2>
        </div>
        <div className="haute-category-grid">
          {categories.map(([number, name, image], index) => (
            <Link to="/boutique" key={name} className={`haute-category haute-category-${index + 1} reveal`}>
              <div className="haute-category-media"><img src={image} alt={name} /><span>{number}</span></div>
              <div className="haute-category-name"><h3>{name}</h3><ArrowUpRight /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="haute-products">
        <div className="haute-section-head reveal">
          <p>02 — La sélection</p>
          <h2>Objets de <em>désir</em></h2>
        </div>
        <div className="haute-product-grid">
          {products.map(([name, category, price, image], index) => (
            <article className="haute-product reveal" key={name}>
              <Link to="/boutique" className="haute-product-media">
                <img src={image} alt={name} />
                <span>0{index + 1}</span>
              </Link>
              <div className="haute-product-info"><p>{category}</p><h3>{name}</h3><strong>{price} FCFA</strong></div>
            </article>
          ))}
        </div>
        <Link to="/boutique" className="haute-round-link"><span>Voir toute la boutique</span><ArrowUpRight /></Link>
      </section>

      <section className="haute-manifesto">
        <div className="haute-manifesto-image reveal"><img src={catVisage} alt="Rituel soin Houleye" /></div>
        <div className="haute-manifesto-copy reveal">
          <p>03 — Notre raison d'être</p>
          <h2>La beauté n'est pas une norme.<br /><em>C'est une signature.</em></h2>
          <div>
            <p>Chez Houleye, chaque formule est choisie pour sa qualité, sa sensorialité et sa capacité à révéler ce qui vous rend unique.</p>
            <Link to="/a-propos" className="haute-text-link">Découvrir notre maison <ArrowUpRight /></Link>
          </div>
        </div>
      </section>

      <footer className="haute-footer">
        <div className="haute-footer-top">
          <p>Ne manquez rien</p>
          <h2>Le carnet <em>Houleye</em></h2>
          <form onSubmit={(event) => event.preventDefault()}>
            <input type="email" placeholder="Votre adresse e-mail" aria-label="Votre adresse e-mail" />
            <button aria-label="S'inscrire"><ArrowUpRight /></button>
          </form>
        </div>
        <div className="haute-footer-bottom">
          <Link to="/" className="haute-logo">HOULEYE<span>BEAUTY MAISON</span></Link>
          <p>© 2026 Houleye. Dakar — Sénégal.</p>
          <div><a href="#">Instagram</a><a href="#">TikTok</a><a href="#">WhatsApp</a></div>
        </div>
      </footer>
    </main>
  );
}
