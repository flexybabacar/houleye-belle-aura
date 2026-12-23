import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";

/** Numéro de la maison, visible au moment de commander. */
export function OrderHelp() {
  return (
    <div className="order-help">
      <p>Une question avant de commander ?</p>
      <a className="order-help-phone" href={`tel:${PHONE_TEL}`}>
        <Phone aria-hidden="true" />
        {PHONE_DISPLAY}
      </a>
      <a
        className="order-help-wa"
        href={whatsappLink("Bonjour Houleye, j’ai une question avant de commander.")}
        target="_blank"
        rel="noreferrer"
      >
        <WhatsAppIcon className="wa-mark" /> Nous écrire sur WhatsApp
      </a>
    </div>
  );
}
