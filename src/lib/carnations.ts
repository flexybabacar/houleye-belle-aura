import { PRODUCTS, type Product } from "@/lib/shop";
import { SHADE_NAMES } from "@/lib/shades";

/** Une phrase par carnation : son caractère et les teintes de la maison qui lui vont. */
export const CARNATION_NOTES = [
  "Très claire, aux reflets rosés. Un teint voile et des lèvres nude sable lui gardent toute sa fraîcheur.",
  "Claire et dorée. Les nudes chauds et le gloss miel réchauffent le teint sans l’alourdir.",
  "Dorée, lumineuse au soleil. Elle porte aussi bien le nude que le rouge hibiscus.",
  "Mate aux reflets cuivrés. Le rouge terre et le gloss cuivre en révèlent l’éclat.",
  "Brune aux sous-tons chauds. Les rouges profonds et le gloss bronze lui vont naturellement.",
  "Brune et riche. Bissap, hibiscus ou cacao brûlé : les teintes intenses s’y posent avec justesse.",
  "Profonde, aux reflets neutres. Les bruns intenses et le bronze subliment sa profondeur.",
  "Très profonde et lumineuse. Les teintes les plus riches de la maison sont faites pour elle.",
];

export type CarnationPick = { product: Product; variants: string[] };

/** Produits à teintes qui conviennent à une carnation, le teint en premier. */
export function picksFor(index: number): CarnationPick[] {
  return PRODUCTS.filter((product) => product.variants?.length)
    .map((product) => ({
      product,
      variants:
        product.variantLabel === "Nuance"
          ? [SHADE_NAMES[index]]
          : product.variants!.filter((v) => v.bestFor?.includes(index)).map((v) => v.name),
    }))
    .filter((pick) => pick.variants.length > 0)
    .sort(
      (a, b) =>
        Number(b.product.variantLabel === "Nuance") - Number(a.product.variantLabel === "Nuance"),
    );
}
