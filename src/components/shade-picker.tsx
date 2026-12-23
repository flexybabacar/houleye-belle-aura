import { forwardRef } from "react";
import { Check } from "lucide-react";
import type { Product } from "@/lib/shop";
import { SHADES, SHADE_NAMES } from "@/lib/shades";
import { whatsappLink } from "@/lib/contact";

type Props = {
  product: Product;
  value: string | null;
  onChange: (variant: string) => void;
  carnation: number | null;
  onCarnation: (index: number) => void;
  fromNuancier: boolean;
  error: boolean;
};

/**
 * Choix de la teinte sur la fiche produit.
 * Teint : les variantes sont les 8 carnations du nuancier.
 * Lèvres : la cliente indique sa carnation, le nuancier signale les teintes conseillées.
 */
export const ShadePicker = forwardRef<HTMLFieldSetElement, Props>(function ShadePicker(
  { product, value, onChange, carnation, onCarnation, fromNuancier, error },
  ref,
) {
  const variants = product.variants ?? [];
  const label = product.variantLabel ?? "Teinte";
  const isSkin = label === "Nuance";
  const selected = variants.find((variant) => variant.name === value);
  const advised =
    carnation === null
      ? []
      : variants.filter((variant) => variant.bestFor?.includes(carnation)).map((v) => v.name);

  return (
    <fieldset ref={ref} className={`shade-picker ${error ? "has-error" : ""}`} tabIndex={-1}>
      <legend>
        {label} : {selected ? <strong>{selected.name}</strong> : <span>à choisir</span>}
      </legend>

      <div
        className={`shade-options ${isSkin ? "is-skin" : "is-lip"}`}
        role="radiogroup"
        aria-label={`${label}s disponibles`}
      >
        {variants.map((variant) => {
          const isOn = variant.name === value;
          const isAdvised = !isSkin && advised.includes(variant.name);
          return (
            <button
              key={variant.name}
              type="button"
              role="radio"
              aria-checked={isOn}
              aria-label={`${variant.name}${isAdvised ? ", conseillée pour votre carnation" : ""}`}
              className={`shade-option ${isAdvised ? "is-advised" : ""}`}
              onClick={() => onChange(variant.name)}
            >
              <span className="shade-dot" style={{ background: variant.hex }}>
                {isOn && <Check aria-hidden="true" />}
              </span>
              <span className="shade-name">{variant.name}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <p className="shade-error" role="alert">
          Choisissez votre {label.toLowerCase()} avant d’ajouter au panier.
        </p>
      )}

      {isSkin ? (
        <p className="shade-hint">
          {fromNuancier && selected
            ? "Présélectionnée d’après votre choix dans le nuancier. "
            : "Les 8 nuances de notre nuancier, de Perle à Ébène. "}
          Entre deux nuances ?{" "}
          <a
            href={whatsappLink(
              `Bonjour Houleye, j’hésite entre deux nuances pour le ${product.name}. Je vous envoie une photo de ma peau à la lumière du jour.`,
            )}
            target="_blank"
            rel="noreferrer"
          >
            Envoyez-nous une photo sur WhatsApp
          </a>
          .
        </p>
      ) : (
        <div className="shade-advisor">
          <p className="shade-advisor-title">Ma carnation</p>
          <div className="shade-advisor-row" role="radiogroup" aria-label="Ma carnation">
            {SHADES.map((hex, index) => (
              <button
                key={hex}
                type="button"
                role="radio"
                aria-checked={carnation === index}
                aria-label={SHADE_NAMES[index]}
                title={SHADE_NAMES[index]}
                className="carnation-dot"
                style={{ background: hex }}
                onClick={() => onCarnation(index)}
              />
            ))}
          </div>
          {carnation === null ? (
            <p className="shade-hint">
              Touchez votre carnation : nous signalons les teintes qui la subliment.
            </p>
          ) : (
            <div className="shade-preview">
              <span
                className="shade-preview-skin"
                style={{ background: SHADES[carnation] }}
                aria-hidden="true"
              >
                {selected && <i style={{ background: selected.hex }} />}
              </span>
              <p>
                Pour une carnation <strong>{SHADE_NAMES[carnation]}</strong>, nous conseillons{" "}
                {advised.join(", ")}, repérées par un point doré.
              </p>
            </div>
          )}
        </div>
      )}
    </fieldset>
  );
});
