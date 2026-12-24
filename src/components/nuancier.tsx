import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import perle from "@/assets/nuance-perle.jpg";
import sable from "@/assets/nuance-sable.jpg";
import miel from "@/assets/nuance-miel.jpg";
import ambre from "@/assets/nuance-ambre.jpg";
import cannelle from "@/assets/nuance-cannelle.jpg";
import cacao from "@/assets/nuance-cacao.jpg";
import moka from "@/assets/nuance-moka.jpg";
import ebene from "@/assets/nuance-ebene.jpg";
import { formatPrice } from "@/lib/shop";
import { whatsappLink } from "@/lib/contact";
import { CARNATION_NOTES, picksFor } from "@/lib/carnations";
import { SHADES, SHADE_NAMES, SHADE_SLUGS, readCarnation, saveCarnation } from "@/lib/shades";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

/* Portraits provisoires (générés), à remplacer par les photos de la maison. */
const PORTRAITS = [perle, sable, miel, ambre, cannelle, cacao, moka, ebene];
const PICKS = SHADES.map((_, index) => picksFor(index));

/** À partir de cette nuance, le texte passe en clair sur le fond. */
const FIRST_DEEP = 4;

function listNames(names: string[]) {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} et ${names.at(-1)}`;
}

/**
 * Le nuancier mis en scène : en défilant, la section traverse les huit carnations.
 * Le fond prend la couleur de chaque peau, avec son portrait et les teintes qui lui vont.
 */
export function Nuancier() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
    setChosen(readCarnation());
  }, []);

  // La carnation affichée est celle dont l'étape traverse le milieu de l'écran.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    stepRefs.current.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const section = sectionRef.current;
    const step = stepRefs.current[index];
    setActive(index);
    if (!section || !step) return;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const stepTop = step.getBoundingClientRect().top + window.scrollY;
    const viewport = window.innerHeight;
    const target = Math.min(
      Math.max(stepTop + step.offsetHeight / 2 - viewport / 2, sectionTop),
      sectionTop + section.offsetHeight - viewport,
    );
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  const choose = (index: number) => {
    saveCarnation(index);
    setChosen(index);
  };

  const name = SHADE_NAMES[active];
  const isChosen = chosen === active;
  const message = `Bonjour Houleye, ma carnation est proche de la nuance ${name} (${active + 1} sur 8) de votre nuancier. Quels produits me conseillez-vous ?${origin ? `\n\n${origin}/nuance/${SHADE_SLUGS[active]}` : ""}`;

  return (
    <section ref={sectionRef} className="nuancier" aria-labelledby="nuancier-title">
      <div
        className={`nuancier-stage ${active >= FIRST_DEEP ? "is-deep" : ""}`}
        style={{ backgroundColor: SHADES[active] }}
      >
        <div className="nuancier-portraits">
          {PORTRAITS.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={index === active ? `Portrait, carnation ${SHADE_NAMES[index]}` : ""}
              aria-hidden={index !== active}
              className={index === active ? "is-active" : undefined}
              width={900}
              height={900}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>

        <div className="nuancier-inner">
          <ol className="nuancier-rail" aria-label="Les huit carnations">
            {SHADES.map((color, index) => (
              <li key={color}>
                <button
                  type="button"
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                >
                  <span className="nuancier-chip" style={{ background: color }} />
                  <span className="nuancier-rail-name">{SHADE_NAMES[index]}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="nuancier-copy">
            <p className="sr-only" aria-live="polite">
              Nuance {active + 1} sur 8 : {name}
            </p>
            <div className="nuancier-intro">
              <h2 id="nuancier-title">Trouvez votre nuance</h2>
              <p>
                Faites défiler de Perle à Ébène et arrêtez-vous sur la carnation la plus proche de
                la vôtre.
              </p>
            </div>

            <div className="nuancier-shade" key={active}>
              <p className="nuancier-name">{name}</p>
              <p className="nuancier-note">{CARNATION_NOTES[active]}</p>
            </div>

            <ul className="nuancier-picks" aria-label={`Les teintes conseillées pour ${name}`}>
              {PICKS[active].map(({ product, variants }) => (
                <li key={product.id}>
                  <Link
                    to="/produit/$id"
                    params={{ id: product.id }}
                    search={{ nuance: SHADE_SLUGS[active] }}
                  >
                    <img src={product.img} alt="" width={64} height={64} loading="lazy" />
                    <span className="nuancier-pick-text">
                      <span className="nuancier-pick-name">{product.name}</span>
                      <span className="nuancier-pick-shade">
                        {product.variantLabel === "Nuance"
                          ? `Nuance ${variants[0]}`
                          : `${variants.length > 1 ? "Teintes" : "Teinte"} ${listNames(variants)}`}
                      </span>
                    </span>
                    <span className="nuancier-pick-price">{formatPrice(product.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="nuancier-actions">
              <button
                type="button"
                className="nuancier-choose"
                aria-pressed={isChosen}
                onClick={() => choose(active)}
              >
                {isChosen ? (
                  <>
                    <Check aria-hidden="true" /> {name} est votre nuance
                  </>
                ) : (
                  `${name}, c’est ma nuance`
                )}
              </button>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noreferrer"
                className="nuancier-whatsapp"
                aria-label={`Demander conseil sur WhatsApp pour la nuance ${name}`}
              >
                <WhatsAppIcon className="wa-mark" />
                <span className="nuancier-whatsapp-text">
                  <span className="nuancier-whatsapp-long">Conseil sur&nbsp;</span>WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="nuancier-track" aria-hidden="true">
        {SHADES.map((color, index) => (
          <div
            key={color}
            ref={(element) => {
              stepRefs.current[index] = element;
            }}
            data-index={index}
            className="nuancier-step"
          />
        ))}
      </div>
    </section>
  );
}
