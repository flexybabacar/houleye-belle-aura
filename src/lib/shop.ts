import { useEffect, useState, useCallback } from "react";
import catVisage from "@/assets/cat-visage.jpg";
import catMakeup from "@/assets/cat-makeup.jpg";
import catParfum from "@/assets/cat-parfum.jpg";
import catCorps from "@/assets/cat-corps.jpg";
import catCheveux from "@/assets/cat-cheveux.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import homme1 from "@/assets/homme-1.jpg";
import homme2 from "@/assets/homme-2.jpg";
import homme3 from "@/assets/homme-3.jpg";
import homme4 from "@/assets/homme-4.jpg";
import homme5 from "@/assets/homme-5.jpg";
import homme6 from "@/assets/homme-6.jpg";
import homme7 from "@/assets/homme-7.jpg";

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
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Sérum Éclat Or",
    category: "Soins du visage",
    price: 48000,
    img: p1,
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
    img: p2,
    tag: "Best-seller",
    rating: 5,
    brand: "Houleye",
    description:
      "Texture crémeuse, tenue 12h. Une couleur intense et confortable pour des lèvres veloutées.",
    audience: "femme",
  },
  {
    id: "3",
    name: "Eau de Parfum Solaire",
    category: "Parfums",
    price: 65000,
    img: p3,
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
    img: p4,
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
    img: catCorps,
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
    img: catMakeup,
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
    img: catCheveux,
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
    img: catParfum,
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
    img: catVisage,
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
    img: p2,
    rating: 4,
    brand: "Houleye",
    description: "Un gloss non-collant aux reflets miel-cuivré, infusé d'huile de jojoba.",
    audience: "femme",
  },
  {
    id: "11",
    name: "Lait Corps Vanille",
    category: "Soins du corps",
    price: 21000,
    oldPrice: 25000,
    img: catCorps,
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
    img: catCheveux,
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
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const formatPrice = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;

/** Livraison à Dakar : offerte à partir de ce montant. */
export const FREE_SHIPPING = 50000;
export const SHIPPING_FEE = 3500;
export const shippingFor = (subtotal: number) =>
  subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : SHIPPING_FEE;

// ---- Cart (localStorage based) ----
export type CartItem = { id: string; qty: number };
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
  const add = useCallback((id: string, qty = 1, { reveal = true }: { reveal?: boolean } = {}) => {
    const cur = readCart();
    const ex = cur.find((c) => c.id === id);
    if (ex) ex.qty += qty;
    else cur.push({ id, qty });
    writeCart(cur);
    if (reveal) openCart([id]);
  }, []);
  const setQty = useCallback((id: string, qty: number) => {
    const cur = readCart()
      .map((c) => (c.id === id ? { ...c, qty } : c))
      .filter((c) => c.qty > 0);
    writeCart(cur);
  }, []);
  const remove = useCallback((id: string) => writeCart(readCart().filter((c) => c.id !== id)), []);
  const clear = useCallback(() => writeCart([]), []);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const detailed = items
    .map((i) => ({ ...i, product: getProduct(i.id)! }))
    .filter((i) => i.product);
  const subtotal = detailed.reduce((s, i) => s + i.product.price * i.qty, 0);
  return { items, detailed, count, subtotal, add, setQty, remove, clear };
}
