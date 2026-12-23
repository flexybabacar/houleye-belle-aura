import visa from "@/assets/pay/visa.svg";
import mastercard from "@/assets/pay/mastercard.svg";

export type PaymentMark = "wave" | "orange" | "visa" | "mastercard";

const ALL: PaymentMark[] = ["wave", "orange", "visa", "mastercard"];

/** Moyens de paiement acceptés, en badges reconnaissables. */
export function PaymentMarks({
  only = ALL,
  className = "",
}: {
  only?: PaymentMark[];
  className?: string;
}) {
  return (
    <ul className={`pay-marks ${className}`} aria-label="Moyens de paiement acceptés">
      {only.map((mark) => (
        <li key={mark} className={`pay-mark is-${mark}`}>
          {mark === "wave" && <span className="pay-mark-wave">Wave</span>}
          {mark === "orange" && (
            <>
              <span className="pay-mark-square" aria-hidden="true" />
              Orange Money
            </>
          )}
          {mark === "visa" && <img src={visa} alt="Visa" />}
          {mark === "mastercard" && <img src={mastercard} alt="Mastercard" />}
        </li>
      ))}
    </ul>
  );
}
