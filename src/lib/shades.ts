/** Carnations, de la plus claire à la plus profonde : la signature visuelle de la maison. */
export const SHADES = [
  "#F3D9C6",
  "#E6BC9C",
  "#D19E78",
  "#B47F57",
  "#966341",
  "#784B2E",
  "#5B3620",
  "#422616",
];

export const SHADE_NAMES = [
  "Perle",
  "Sable",
  "Miel",
  "Ambre",
  "Cannelle",
  "Cacao",
  "Moka",
  "Ébène",
];

export const SHADE_SLUGS = [
  "perle",
  "sable",
  "miel",
  "ambre",
  "cannelle",
  "cacao",
  "moka",
  "ebene",
];

const CARNATION_KEY = "houleye-carnation";

/** Carnation choisie dans le nuancier (index dans SHADES), ou null. */
export function readCarnation(): number | null {
  if (typeof window === "undefined") return null;
  const value = Number(localStorage.getItem(CARNATION_KEY));
  return Number.isInteger(value) &&
    value >= 0 &&
    value < SHADES.length &&
    localStorage.getItem(CARNATION_KEY) !== null
    ? value
    : null;
}

export function saveCarnation(index: number) {
  localStorage.setItem(CARNATION_KEY, String(index));
}
