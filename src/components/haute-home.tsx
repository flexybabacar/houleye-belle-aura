import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import hero from "@/assets/hero.jpg";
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
  const [intro, setIntro] = useState(true);
  const [heroSlide, setHeroSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const heroSlides = [hero, catVisage, p1, catParfum];

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 2600);
    const slideTimer = window.setInterval(() => setHeroSlide((current) => (current + 1) % 4), 5200);
    const handleMove = (event: PointerEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroRef.current.style.setProperty("--hero-x", `${x * 18}px`);
      heroRef.current.style.setProperty("--hero-y", `${y * 12}px`);
      heroRef.current.style.setProperty("--light-x", `${(x + 0.5) * 100}%`);
      heroRef.current.style.setProperty("--light-y", `${(y + 0.5) * 100}%`);
    };
    window.addEventListener("pointermove", handleMove);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    return () => { window.clearTimeout(timer); window.clearInterval(slideTimer); window.removeEventListener("pointermove", handleMove); observer.disconnect(); };
  }, []);

  return (
    <main className="haute-home">
      {intro && (
        <div className="haute-intro" aria-hidden="true">
          <div className="haute-intro-word"><span>H</span><span>O</span><span>U</span><span>L</span><span>E</span><span>Y</span><span>E</span></div>
          <div className="haute-intro-line"><i /></div>
        </div>
      )}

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
          </nav>
        </div>
      )}

      <section ref={heroRef} className="haute-hero">
        <div className="haute-hero-media">
          {heroSlides.map((slide, index) => (
            <img
              key={slide}
              src={slide}
              alt={index === 0 ? "Collection beauté Houleye" : "Univers beauté Houleye"}
              className={`haute-hero-slide ${heroSlide === index ? "active" : ""}`}
            />
          ))}
          <div className="haute-hero-grain" />
          <div className="haute-hero-aura" />
          <div className="haute-hero-light" />
        </div>
        <div className="haute-hero-content">
          <p className="haute-kicker">Collection 2026 · Dakar</p>
          <h1><span>Le rituel</span><em>de votre éclat</em></h1>
          <p>Des soins d'exception, choisis pour révéler une beauté libre, lumineuse et profondément singulière.</p>
          <div className="haute-actions">
            <Link to="/boutique" className="haute-pill">Découvrir la collection <ArrowUpRight /></Link>
            <a href="#univers" className="haute-text-link">Explorer l'univers <ArrowDown /></a>
          </div>
        </div>
        <div className="haute-hero-index"><span>{String(heroSlide + 1).padStart(2, "0")}</span><i /><span>04</span></div>
        <div className="haute-hero-dots" aria-label="Sélectionner une image">
          {heroSlides.map((slide, index) => (
            <button key={slide} type="button" aria-label={`Voir l'image ${index + 1}`} className={heroSlide === index ? "active" : ""} onClick={() => setHeroSlide(index)} />
          ))}
        </div>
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
