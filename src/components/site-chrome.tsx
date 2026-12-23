import { Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/lib/shop";
import { SHADES } from "@/lib/shades";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";

export function ShadeRibbon({ className = "" }: { className?: string }) {
  return (
    <div className={`shade-ribbon ${className}`} aria-hidden="true">
      {SHADES.map((shade) => (
        <span key={shade} style={{ background: shade }} />
      ))}
    </div>
  );
}

const NAV = [
  { to: "/a-propos", label: "La maison" },
  { to: "/contact", label: "Contact" },
] as const;

/** Liens Boutique et Homme : même page, filtrée ou non sur la gamme homme. */
function ShopLinks({ onClick }: { onClick?: () => void }) {
  return (
    <>
      <Link
        to="/boutique"
        search={{ pour: undefined }}
        activeOptions={{ explicitUndefined: true }}
        onClick={onClick}
      >
        Boutique
      </Link>
      <Link to="/boutique" search={{ pour: "homme" }} onClick={onClick}>
        Homme
      </Link>
    </>
  );
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!overlay);
  const { count } = useCart();

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`site-header ${overlay ? "is-overlay" : ""} ${scrolled ? "is-solid" : ""}`}
      >
        <button
          type="button"
          className="site-header-menu"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
        >
          <Menu />
        </button>
        <Link to="/" className="wordmark" aria-label="Houleye, accueil">
          Houleye
        </Link>
        <nav className="site-nav" aria-label="Navigation principale">
          <ShopLinks />
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} activeProps={{ "aria-current": "page" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-tools">
          <Link to="/compte" aria-label="Mon compte" className="site-tool">
            <User />
          </Link>
          <Link
            to="/panier"
            aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}
            className="site-tool"
          >
            <ShoppingBag />
            {count > 0 && <b>{count}</b>}
          </Link>
        </div>
      </header>

      {open && (
        <div className="site-drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="site-drawer-top">
            <Link to="/" className="wordmark" onClick={close}>
              Houleye
            </Link>
            <button type="button" onClick={close} aria-label="Fermer le menu">
              <X />
            </button>
          </div>
          <nav>
            <Link to="/" onClick={close}>
              Accueil
            </Link>
            <ShopLinks onClick={close} />
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} onClick={close}>
                {item.label}
              </Link>
            ))}
            <Link to="/compte" onClick={close}>
              Mon compte
            </Link>
            <Link to="/panier" onClick={close}>
              Mon panier{count > 0 ? ` (${count})` : ""}
            </Link>
          </nav>
          <p className="site-drawer-note">
            Livraison à Dakar sous 48 h, partout ailleurs sous 5 jours.
          </p>
          <ShadeRibbon />
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false);
  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="site-footer">
      <ShadeRibbon />
      <div className="site-footer-inner">
        <div className="site-footer-letter">
          <h2>Le carnet Houleye</h2>
          <p>Un courrier par mois : nouveaux soins, rituels de saison et avant-premières.</p>
          {subscribed ? (
            <p className="site-footer-done" role="status">
              Inscription confirmée. Le prochain carnet arrive bientôt.
            </p>
          ) : (
            <form onSubmit={subscribe}>
              <label htmlFor="footer-email" className="sr-only">
                Adresse e-mail
              </label>
              <input id="footer-email" type="email" required placeholder="Votre adresse e-mail" />
              <button type="submit">S'inscrire</button>
            </form>
          )}
        </div>
        <nav className="site-footer-links" aria-label="Pied de page">
          <div>
            <h3>Boutique</h3>
            <Link to="/boutique">Toute la collection</Link>
            <Link to="/boutique" search={{ pour: "homme" }}>
              Houleye Homme
            </Link>
            <Link to="/boutique">Soins du visage</Link>
            <Link to="/boutique">Maquillage</Link>
            <Link to="/boutique">Parfums</Link>
          </div>
          <div>
            <h3>Maison</h3>
            <Link to="/a-propos">Notre histoire</Link>
            <Link to="/contact">Nous écrire</Link>
            <Link to="/compte">Mon compte</Link>
          </div>
          <div>
            <h3>Suivre</h3>
            <a href="#">Instagram</a>
            <a href="#">TikTok</a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          </div>
        </nav>
      </div>
      <div className="site-footer-base">
        <span className="wordmark">Houleye</span>
        <p>© {new Date().getFullYear()} Houleye Beauty Maison, Dakar</p>
        <p>Paiement par carte, Wave ou à la livraison</p>
      </div>
    </footer>
  );
}
