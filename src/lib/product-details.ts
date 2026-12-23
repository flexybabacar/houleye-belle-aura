import type { Product } from "@/lib/shop";

/** Contenu éditorial des fiches produit. À valider avec la composition réelle de chaque soin. */
export type ProductDetails = {
  benefits: string[];
  ingredients: string;
  howTo?: string[];
};

const HOW_TO_BY_CATEGORY: Record<string, string[]> = {
  "Soins du visage": [
    "Nettoyez et séchez la peau.",
    "Prélevez une petite quantité et réchauffez-la entre les doigts.",
    "Appliquez en pressions légères, du centre du visage vers l’extérieur.",
  ],
  Maquillage: [
    "Appliquez sur une peau propre et hydratée.",
    "Déposez le produit par petites touches, puis estompez.",
    "Superposez une seconde couche pour plus d’intensité.",
  ],
  Parfums: [
    "Vaporisez à 15 cm de la peau, sur les points de pulsation.",
    "Poignets, cou, creux des coudes : sans frotter.",
    "Une touche sur les cheveux prolonge le sillage.",
  ],
  "Soins du corps": [
    "Appliquez sur une peau propre, encore légèrement humide.",
    "Massez en mouvements circulaires jusqu’à pénétration.",
    "Insistez sur les zones sèches : coudes, genoux, talons.",
  ],
  Cheveux: [
    "Appliquez sur cheveux propres, essorés ou secs.",
    "Répartissez des longueurs vers les pointes.",
    "Coiffez comme d’habitude, sans rincer.",
  ],
  Barbe: [
    "Après la douche, séchez la barbe en tamponnant.",
    "Réchauffez quelques gouttes ou une noisette entre les paumes.",
    "Massez la peau, puis peignez la barbe dans le sens de la pousse.",
  ],
};

const DETAILS: Record<string, ProductDetails> = {
  "1": {
    benefits: [
      "Teint plus lumineux et unifié dès la première application",
      "Texture légère qui pénètre sans laisser de film",
      "Prépare la peau au maquillage",
    ],
    ingredients: "Particules d’or 24 carats, vitamine C stabilisée, acide hyaluronique.",
  },
  "2": {
    benefits: [
      "Couleur intense en un seul passage",
      "Fini mat velouté qui ne dessèche pas",
      "Tenue jusqu’à 12 heures",
    ],
    ingredients: "Beurre de karité, huile de jojoba, pigments haute intensité.",
    howTo: [
      "Exfoliez et hydratez les lèvres si besoin.",
      "Dessinez le contour en partant du centre.",
      "Remplissez, puis pressez les lèvres sur un mouchoir pour fixer.",
    ],
  },
  "3": {
    benefits: [
      "Sillage chaud et lumineux, de jour comme de soir",
      "Tenue longue sur la peau",
      "Notes solaires pensées pour la chaleur",
    ],
    ingredients: "Tubéreuse, vanille bourbon, bois ambrés.",
  },
  "4": {
    benefits: [
      "Peau repulpée et confortable au réveil",
      "Nourrit intensément les peaux sèches",
      "Texture riche qui fond pendant la nuit",
    ],
    ingredients: "Huile d’argan, beurre de karité, céramides.",
  },
  "5": {
    benefits: [
      "Voile satiné qui sublime la peau",
      "Pénètre vite, sans effet gras",
      "Visage, corps et cheveux",
    ],
    ingredients: "Huile de baobab, huile d’amande douce, vitamine E.",
  },
  "6": {
    benefits: [
      "12 teintes chaudes faites pour les peaux noires et métissées",
      "Fards mats, satinés et métallisés qui se combinent",
      "Pigments intenses, faciles à estomper",
    ],
    ingredients: "Pigments minéraux, micas, huile de jojoba.",
    howTo: [
      "Posez une teinte mate claire sur toute la paupière.",
      "Approfondissez le creux avec une teinte plus foncée.",
      "Illuminez le centre de la paupière avec un fard métallisé.",
    ],
  },
  "7": {
    benefits: [
      "Démêle et parfume en un geste",
      "Brillance sans alourdir",
      "Convient à toutes les textures de cheveux",
    ],
    ingredients: "Protéines de soie, aloe vera, extrait de fleur d’oranger.",
  },
  "8": {
    benefits: [
      "Signature boisée et mystérieuse",
      "Sillage puissant, pour le soir",
      "Se porte au féminin comme au masculin",
    ],
    ingredients: "Oud, cèdre, patchouli.",
  },
  "9": {
    benefits: [
      "Réhydrate et apaise en 10 minutes",
      "Peau douce et repulpée",
      "Idéal après une journée au soleil",
    ],
    ingredients: "Eau de rose de Damas, aloe vera, glycérine végétale.",
    howTo: [
      "Appliquez une couche généreuse sur peau propre.",
      "Laissez poser 10 minutes.",
      "Retirez l’excédent avec une lingette tiède.",
    ],
  },
  "10": {
    benefits: [
      "Reflets chauds qui illuminent les lèvres",
      "Texture non collante",
      "Seul ou par-dessus un rouge à lèvres",
    ],
    ingredients: "Huile de jojoba, vitamine E, nacres cuivrées.",
    howTo: [
      "Appliquez au centre des lèvres.",
      "Étirez vers les commissures.",
      "Rechargez dans la journée selon l’envie.",
    ],
  },
  "11": {
    benefits: ["Hydratation 24 heures", "Texture fondante", "Délicat parfum de vanille"],
    ingredients: "Vanille de Madagascar, beurre de karité, glycérine.",
  },
  "12": {
    benefits: [
      "Discipline les frisottis",
      "Brillance immédiate",
      "Protège de la chaleur jusqu’à 230 °C",
    ],
    ingredients: "Huile d’argan, huile de ricin, filtre thermo-protecteur.",
  },
  "13": {
    benefits: ["Assouplit la barbe", "Apaise les démangeaisons", "Nourrit la peau sous la barbe"],
    ingredients: "Huile essentielle de cèdre de l’Atlas, huile de jojoba, vitamine E.",
  },
  "14": {
    benefits: [
      "Discipline les poils rebelles",
      "Tenue souple, sans effet gras",
      "Nourrit en profondeur",
    ],
    ingredients: "Beurre de karité du Burkina, cire d’abeille, huile de baobab.",
  },
  "15": {
    benefits: ["Nettoie sans dessécher", "Fraîcheur boisée qui dure", "Adapté aux fortes chaleurs"],
    ingredients: "Vétiver, aloe vera, base lavante douce d’origine végétale.",
    howTo: ["Faites mousser sur peau mouillée.", "Massez tout le corps.", "Rincez à l’eau claire."],
  },
  "16": {
    benefits: ["Hydrate toute la journée", "Pénètre vite, non gras", "Peau souple et unifiée"],
    ingredients: "Beurre de cacao, huile de baobab, glycérine.",
  },
  "17": {
    benefits: ["Sillage profond et affirmé", "Tenue longue", "Pensé pour le soir"],
    ingredients: "Bois fumé, cuir, poivre noir, ambre.",
  },
  "18": {
    benefits: ["Fraîcheur lumineuse", "Facile à porter au quotidien", "Idéal sous la chaleur"],
    ingredients: "Agrumes, bois de santal, notes aromatiques.",
  },
  "19": {
    benefits: ["Matifie jusqu’au soir", "Hydrate sans briller", "Apaise la peau après le rasage"],
    ingredients: "Niacinamide, poudre de riz, aloe vera.",
  },
  "20": {
    benefits: [
      "8 nuances pensées pour les peaux noires et métissées",
      "Couvrance modulable, de légère à moyenne",
      "Fini naturel et lumineux, sans effet cendré",
    ],
    ingredients: "Acide hyaluronique, extrait de baobab, pigments enrobés.",
    howTo: [
      "Hydratez la peau et laissez pénétrer une minute.",
      "Déposez quelques points au centre du visage.",
      "Estompez vers l’extérieur au pinceau ou à l’éponge humide.",
    ],
  },
};

export function detailsFor(product: Product): ProductDetails & { howTo: string[] } {
  const details = DETAILS[product.id] ?? { benefits: [], ingredients: "" };
  return {
    ...details,
    howTo: details.howTo ?? HOW_TO_BY_CATEGORY[product.category] ?? [],
  };
}
