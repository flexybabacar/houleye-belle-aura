import { useEffect, useState, useCallback } from "react";
import produit1 from "@/assets/produit-1.jpg";
import produit2 from "@/assets/produit-2.jpg";
import produit3 from "@/assets/produit-3.jpg";
import produit4 from "@/assets/produit-4.jpg";
import produit5 from "@/assets/produit-5.jpg";
import produit6 from "@/assets/produit-6.jpg";
import produit7 from "@/assets/produit-7.jpg";
import produit8 from "@/assets/produit-8.jpg";
import produit9 from "@/assets/produit-9.jpg";
import produit10 from "@/assets/produit-10.jpg";
import produit11 from "@/assets/produit-11.jpg";
import produit12 from "@/assets/produit-12.jpg";
import homme1 from "@/assets/homme-1.jpg";
import homme2 from "@/assets/homme-2.jpg";
import homme3 from "@/assets/homme-3.jpg";
import homme4 from "@/assets/homme-4.jpg";
import homme5 from "@/assets/homme-5.jpg";
import homme6 from "@/assets/homme-6.jpg";
import homme7 from "@/assets/homme-7.jpg";
import fondDeTeint from "@/assets/fond-de-teint.jpg";
import { SHADES, SHADE_NAMES } from "@/lib/shades";

/** À qui s'adresse le produit. « mixte » apparaît dans les deux sélections. */
export type Audience = "femme" | "homme" | "mixte";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  img: string;
  tag?: string | null;
  rating: number;
  brand: string;
  description?: string;
  audience: Audience;
  /** Teintes proposées : la cliente en choisit une avant l'ajout au panier. */
  variants?: Variant[];
  /** « Nuance » pour le teint (le nuancier), « Teinte » pour les lèvres. */
  variantLabel?: string;
};

/** Une teinte ; `bestFor` liste les carnations (index du nuancier) qu'elle sublime. */
export type Variant = { name: string; hex: string; bestFor?: number[] };

/** Les 8 nuances du fond de teint sont exactement celles du nuancier. */
const CARNATION_VARIANTS: Variant[] = SHADES.map((hex, index) => ({
  name: SHADE_NAMES[index],
  hex,
  bestFor: [index],
}));

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Sérum Éclat Or",
    category: "Soins du visage",
    price: 48000,
    img: produit1,
    tag: "Nouveau",
    rating: 5,
    brand: "Houleye Signature",
    description:
      "Un sérum précieux infusé de particules d'or 24K pour révéler un teint lumineux et unifié dès la première application.",
    audience: "femme",
  },
  {
    id: "2",
    name: "Rouge Velours Mat",
    category: "Maquillage",
    price: 22000,
    img: produit2,
    tag: "Best-seller",
    rating: 5,
    brand: "Houleye",
    description:
      "Texture crémeuse, tenue 12h. Une couleur intense et confortable pour des lèvres veloutées.",
    audience: "femme",
    variantLabel: "Teinte",
    variants: [
      { name: "Nude Sable", hex: "#B98468", bestFor: [0, 1, 2] },
      { name: "Terre Rouge", hex: "#8E3B2C", bestFor: [2, 3, 4, 5] },
      { name: "Hibiscus", hex: "#A3264F", bestFor: [1, 2, 3, 4, 5, 6, 7] },
      { name: "Bissap", hex: "#5A1430", bestFor: [4, 5, 6, 7] },
      { name: "Cacao Brûlé", hex: "#4A2418", bestFor: [5, 6, 7] },
    ],
  },
  {
    id: "3",
    name: "Eau de Parfum Solaire",
    category: "Parfums",
    price: 65000,
    img: produit3,
    rating: 4,
    brand: "Maison Houleye",
    description:
      "Une fragrance chaude et lumineuse — notes de tubéreuse, vanille bourbon et bois ambré.",
    audience: "femme",
  },
  {
    id: "4",
    name: "Crème Riche Nuit",
    category: "Soins du visage",
    price: 39000,
    oldPrice: 49000,
    img: produit4,
    tag: "-20%",
    rating: 5,
    brand: "Houleye Signature",
    description:
      "Soin de nuit nourrissant à l'huile d'argan et beurre de karité, pour une peau repulpée au réveil.",
    audience: "femme",
  },
  {
    id: "5",
    name: "Huile Précieuse Corps",
    category: "Soins du corps",
    price: 28000,
    img: produit5,
    rating: 4,
    brand: "Houleye",
    description:
      "Une huile sèche multi-usages qui sublime la peau d'un voile satiné et délicatement parfumé.",
    audience: "femme",
  },
  {
    id: "6",
    name: "Palette Désert Doré",
    category: "Maquillage",
    price: 42000,
    img: produit6,
    tag: "Édition limitée",
    rating: 5,
    brand: "Houleye",
    description:
      "12 teintes inspirées du sable, du cuivre et de l'or. Finis mats, satinés et métallisés.",
    audience: "femme",
  },
  {
    id: "7",
    name: "Brume Capillaire Soyeuse",
    category: "Cheveux",
    price: 19000,
    img: produit7,
    rating: 4,
    brand: "Houleye",
    description: "Une brume légère qui parfume, démêle et apporte brillance aux cheveux.",
    audience: "mixte",
  },
  {
    id: "8",
    name: "Parfum Bois de Nuit",
    category: "Parfums",
    price: 78000,
    img: produit8,
    tag: "Nouveau",
    rating: 5,
    brand: "Maison Houleye",
    description: "Sillage envoûtant de oud, cèdre et patchouli pour une signature mystérieuse.",
    audience: "mixte",
  },
  {
    id: "9",
    name: "Masque Hydratant Rose",
    category: "Soins du visage",
    price: 24000,
    img: produit9,
    rating: 4,
    brand: "Houleye",
    description: "Un masque-confort à la rose de Damas pour réhydrater et apaiser en 10 minutes.",
    audience: "femme",
  },
  {
    id: "10",
    name: "Gloss Miel Cuivré",
    category: "Maquillage",
    price: 16000,
    img: produit10,
    rating: 4,
    brand: "Houleye",
    description: "Un gloss non-collant aux reflets miel-cuivré, infusé d'huile de jojoba.",
    variantLabel: "Teinte",
    variants: [
      { name: "Miel", hex: "#C58A4A", bestFor: [0, 1, 2, 3] },
      { name: "Cuivre", hex: "#A65A2E", bestFor: [2, 3, 4, 5] },
      { name: "Bronze", hex: "#6F3B22", bestFor: [4, 5, 6, 7] },
    ],
    audience: "femme",
  },
  {
    id: "11",
    name: "Lait Corps Vanille",
    category: "Soins du corps",
    price: 21000,
    oldPrice: 25000,
    img: produit11,
    tag: "-15%",
    rating: 5,
    brand: "Houleye",
    description: "Lait fondant à la vanille de Madagascar, hydratation 24h.",
    audience: "femme",
  },
  {
    id: "12",
    name: "Sérum Cheveux Brillance",
    category: "Cheveux",
    price: 23000,
    img: produit12,
    rating: 4,
    brand: "Houleye Signature",
    description:
      "Soin sans rinçage qui discipline, fait briller et protège de la chaleur jusqu'à 230°C.",
    audience: "mixte",
  },
  {
    id: "13",
    name: "Huile à Barbe Cèdre",
    category: "Barbe",
    price: 18000,
    img: homme1,
    tag: "Nouveau",
    rating: 5,
    brand: "Houleye Homme",
    audience: "homme",
    description:
      "Une huile légère au cèdre de l'Atlas et à l'huile de jojoba : elle assouplit la barbe, apaise les démangeaisons et nourrit la peau en dessous.",
  },
  {
    id: "14",
    name: "Baume à Barbe Karité",
    category: "Barbe",
    price: 15000,
    img: homme2,
    rating: 5,
    brand: "Houleye Homme",
    audience: "homme",
    description:
      "Un baume au beurre de karité du Burkina qui discipline les poils rebelles et laisse une tenue souple, sans effet gras.",
  },
  {
    id: "15",
    name: "Gel Douche Vétiver",
    category: "Soins du corps",
    price: 12000,
    img: homme3,
    rating: 4,
    brand: "Houleye Homme",
    audience: "homme",
    description:
      "Un gel lavant doux aux notes boisées de vétiver, qui nettoie sans dessécher, même sous la chaleur.",
  },
  {
    id: "16",
    name: "Lait Corps Ébène",
    category: "Soins du corps",
    price: 17000,
    img: homme4,
    rating: 5,
    brand: "Houleye Homme",
    audience: "homme",
    description:
      "Un lait hydratant à pénétration rapide, non gras, pour une peau souple et unifiée toute la journée.",
  },
  {
    id: "17",
    name: "Eau de Parfum Baobab Noir",
    category: "Parfums",
    price: 72000,
    img: homme5,
    tag: "Nouveau",
    rating: 5,
    brand: "Maison Houleye",
    audience: "homme",
    description:
      "Un sillage profond de bois fumé, de cuir et de poivre noir, adouci par une note d'ambre. Pour le soir.",
  },
  {
    id: "18",
    name: "Eau de Toilette Kora",
    category: "Parfums",
    price: 54000,
    img: homme6,
    rating: 4,
    brand: "Maison Houleye",
    audience: "homme",
    description:
      "Une fraîcheur d'agrumes et de bois de santal, lumineuse et facile à porter au quotidien.",
  },
  {
    id: "19",
    name: "Crème Visage Matifiante",
    category: "Soins du visage",
    price: 26000,
    img: homme7,
    rating: 4,
    brand: "Houleye Homme",
    audience: "homme",
    description:
      "Une crème légère qui hydrate et matifie la peau jusqu'au soir, idéale après le rasage.",
  },
  {
    id: "20",
    name: "Fond de Teint Seconde Peau",
    category: "Maquillage",
    price: 32000,
    img: fondDeTeint,
    tag: "Nouveau",
    rating: 5,
    brand: "Houleye Signature",
    description:
      "Un fond de teint fluide à couvrance modulable, fini naturel et lumineux. Ses 8 nuances sont celles de notre nuancier, pensées pour les peaux noires et métissées.",
    audience: "femme",
    variantLabel: "Nuance",
    variants: CARNATION_VARIANTS,
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const formatPrice = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

/** Livraison à Dakar : offerte à partir de ce montant. */
export const FREE_SHIPPING = 50000;
export const SHIPPING_FEE = 3500;
export const shippingFor = (subtotal: number) =>
  subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : SHIPPING_FEE;

// ---- Cart (localStorage based) ----
export type CartItem = { id: string; qty: number; variant?: string };

/** Une ligne de panier = un produit dans une teinte donnée. */
export const lineKey = (item: { id: string; variant?: string }) =>
  item.variant ? `${item.id}|${item.variant}` : item.id;
const CART_KEY = "houleye-cart";
const EVT = "houleye-cart-change";
const OPEN_EVT = "houleye-cart-open";

/** Ouvre le panier latéral ; `addedIds` signale les produits qui viennent d'être ajoutés. */
export function openCart(addedIds: string[] = []) {
  window.dispatchEvent(new CustomEvent<string[]>(OPEN_EVT, { detail: addedIds }));
}

/** Écoute les demandes d'ouverture du panier latéral. */
export function onCartOpen(listener: (addedIds: string[]) => void) {
  const handler = (event: Event) => listener((event as CustomEvent<string[]>).detail ?? []);
  window.addEventListener(OPEN_EVT, handler);
  return () => window.removeEventListener(OPEN_EVT, handler);
}

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    return [];
  }
}
function writeCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(EVT));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    setItems(readCart());
    const h = () => setItems(readCart());
    window.addEventListener(EVT, h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener(EVT, h);
      window.removeEventListener("storage", h);
    };
  }, []);
  const add = useCallback(
    (
      id: string,
      qty = 1,
      { reveal = true, variant }: { reveal?: boolean; variant?: string } = {},
    ) => {
      const cur = readCart();
      const key = lineKey({ id, variant });
      const ex = cur.find((c) => lineKey(c) === key);
      if (ex) ex.qty += qty;
      else cur.push(variant ? { id, qty, variant } : { id, qty });
      writeCart(cur);
      if (reveal) openCart([key]);
    },
    [],
  );
  /** `key` vient de `lineKey` : le même produit peut exister en plusieurs teintes. */
  const setQty = useCallback((key: string, qty: number) => {
    const cur = readCart()
      .map((c) => (lineKey(c) === key ? { ...c, qty } : c))
      .filter((c) => c.qty > 0);
    writeCart(cur);
  }, []);
  const remove = useCallback(
    (key: string) => writeCart(readCart().filter((c) => lineKey(c) !== key)),
    [],
  );
  const clear = useCallback(() => writeCart([]), []);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const detailed = items
    .map((i) => ({ ...i, key: lineKey(i), product: getProduct(i.id)! }))
    .filter((i) => i.product);
  const subtotal = detailed.reduce((s, i) => s + i.product.price * i.qty, 0);
  return { items, detailed, count, subtotal, add, setQty, remove, clear };
}
