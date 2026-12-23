import { whatsappLink } from "@/lib/contact";
import { formatPrice, FREE_SHIPPING, shippingFor, type Product } from "@/lib/shop";

export type OrderLine = { product: Product; qty: number; variant?: string };

/**
 * Lien WhatsApp avec la commande déjà rédigée : articles, livraison, total,
 * puis le quartier à compléter par la cliente.
 */
export function whatsappOrderLink(lines: OrderLine[], productUrl?: string) {
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const shipping = shippingFor(subtotal);
  const items = lines.map(
    (line) =>
      `• ${line.qty} × ${line.product.name}${line.variant ? ` (${line.variant})` : ""} : ${formatPrice(line.product.price * line.qty)}`,
  );
  const shippingText =
    shipping === 0
      ? "offerte"
      : `${formatPrice(shipping)} (offerte dès ${formatPrice(FREE_SHIPPING)})`;

  const text = [
    "Bonjour Houleye, je souhaite commander :",
    "",
    ...items,
    "",
    `Livraison : ${shippingText}`,
    `Total : ${formatPrice(subtotal + shipping)}`,
    "",
    "Quartier de livraison : ",
    ...(productUrl ? ["", productUrl] : []),
  ].join("\n");

  return whatsappLink(text);
}
