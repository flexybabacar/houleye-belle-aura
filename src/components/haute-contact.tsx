import { useState, type FormEvent } from "react";
import { Check, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";

export function HauteContact() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="page">
      <SiteHeader />
      <main className="contact">
        <header className="page-intro">
          <h1>Parlons beauté</h1>
          <p>
            Une question sur une teinte, une commande ou un cadeau ? Nous répondons sous 24 heures.
          </p>
        </header>

        <div className="contact-grid">
          <div className="contact-form">
            {sent ? (
              <div className="contact-sent" role="status">
                <span className="success-mark">
                  <Check />
                </span>
                <h2>Message envoyé</h2>
                <p>Nous vous répondons sous 24 heures, à l’adresse que vous avez indiquée.</p>
                <button type="button" className="link-quiet" onClick={() => setSent(false)}>
                  Écrire un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className="fields">
                  <label className="field">
                    <span>Prénom</span>
                    <input required autoComplete="given-name" />
                  </label>
                  <label className="field">
                    <span>Nom</span>
                    <input required autoComplete="family-name" />
                  </label>
                  <label className="field is-wide">
                    <span>Adresse e-mail</span>
                    <input type="email" required autoComplete="email" />
                  </label>
                  <label className="field is-wide">
                    <span>Sujet</span>
                    <input required />
                  </label>
                  <label className="field is-wide">
                    <span>Message</span>
                    <textarea required rows={6} />
                  </label>
                </div>
                <button type="submit" className="btn btn-dark">
                  Envoyer le message
                </button>
              </form>
            )}
          </div>

          <aside className="contact-info" aria-label="Nos coordonnées">
            <h2>La boutique</h2>
            <ul>
              <li>
                <MapPin />
                <span>
                  12 rue des Almadies
                  <br />
                  Dakar, Sénégal
                </span>
              </li>
              <li>
                <Clock />
                <span>
                  Du lundi au samedi
                  <br />
                  de 10 h à 20 h
                </span>
              </li>
              <li>
                <Mail />
                <a href="mailto:bonjour@houleye.beauty">bonjour@houleye.beauty</a>
              </li>
              <li>
                <Phone />
                <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
              </li>
              <li>
                <MessageCircle />
                <a
                  href={whatsappLink("Bonjour Houleye, j'ai une question.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Nous écrire sur WhatsApp
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
