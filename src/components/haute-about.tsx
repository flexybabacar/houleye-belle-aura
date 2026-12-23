import { Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import catVisage from "@/assets/cat-visage.jpg";
import { ShadeRibbon, SiteFooter, SiteHeader } from "@/components/site-chrome";

const commitments = [
  [
    "Testé sur toutes les carnations",
    "Chaque teinte et chaque texture est essayée sur des peaux claires, mates et ébène avant d’entrer dans la boutique.",
  ],
  [
    "Des actifs choisis",
    "Karité, argan, rose de Damas, vanille de Madagascar : des ingrédients dont on connaît l’origine.",
  ],
  [
    "Sans test sur les animaux",
    "Aucune de nos formules n’est testée sur les animaux, à aucune étape de sa fabrication.",
  ],
  [
    "Pensé à Dakar",
    "Des soins qui tiennent sous la chaleur et l’humidité, parce que c’est notre climat.",
  ],
];

export function HauteAbout() {
  return (
    <div className="page">
      <SiteHeader />
      <main className="about">
        <section className="about-hero">
          <h1>Une maison de beauté née à Dakar</h1>
          <p>
            Houleye est née d’une frustration simple : trop de produits de luxe ignorent les peaux
            mates et foncées. Nous avons décidé de choisir pour elles d’abord.
          </p>
        </section>
        <figure className="about-wide">
          <img
            src={hero}
            alt="Pots de crème et flacons aux bouchons cuivrés sur fond rose poudré"
          />
        </figure>
        <ShadeRibbon className="is-tall" />

        <section className="about-story">
          <img src={catVisage} alt="Sérum violet dans un flacon compte-gouttes" loading="lazy" />
          <div>
            <h2>Notre histoire</h2>
            <p>
              Fondée à Dakar, Houleye réunit des soins, du maquillage et des parfums choisis avec
              l’exigence des grandes maisons, et avec un regard que ces maisons ont rarement eu.
            </p>
            <p>
              Chaque formule est retenue pour sa texture, sa tenue sous notre soleil et sa capacité
              à révéler toutes les carnations. Ce qui ne convient pas à toutes ne rejoint pas la
              collection.
            </p>
            <Link to="/boutique" className="btn btn-dark">
              Découvrir la collection
            </Link>
          </div>
        </section>

        <section className="commitments" aria-labelledby="commitments-title">
          <h2 id="commitments-title">Ce à quoi nous tenons</h2>
          <dl>
            {commitments.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
