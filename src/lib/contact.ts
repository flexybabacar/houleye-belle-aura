export const PHONE_DISPLAY = "+221 77 480 51 06";
export const PHONE_TEL = "+221774805106";

/** Lien WhatsApp vers la maison, avec un message pré-rempli facultatif. */
export const whatsappLink = (text?: string) =>
  `https://wa.me/221774805106${text ? `?text=${encodeURIComponent(text)}` : ""}`;
