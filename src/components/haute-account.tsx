import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, LogOut, Package, Sparkles, User } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { SHADES } from "@/lib/shades";

type Tab = "profil" | "commandes" | "favoris" | "fidelite";

const tabs = [
  ["profil", "Profil", User],
  ["commandes", "Commandes", Package],
  ["favoris", "Favoris", Heart],
  ["fidelite", "Fidélité", Sparkles],
] as const;

export function HauteAccount() {
  const [logged, setLogged] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [tab, setTab] = useState<Tab>("profil");

  return (
    <div className="page">
      <SiteHeader />
      <main className="account">
        {!logged ? (
          <section className="auth">
            <div className="auth-copy">
              <h1>{mode === "login" ? "Heureux de vous retrouver" : "Rejoindre la maison"}</h1>
              <p>
                Suivez vos commandes, retrouvez vos favoris et cumulez des points à chaque achat.
              </p>
            </div>
            <form
              className="auth-form"
              onSubmit={(event) => {
                event.preventDefault();
                setLogged(true);
              }}
            >
              <h2>{mode === "login" ? "Connexion" : "Créer mon compte"}</h2>
              <div className="fields">
                {mode === "signup" && (
                  <>
                    <label className="field">
                      <span>Prénom</span>
                      <input required autoComplete="given-name" />
                    </label>
                    <label className="field">
                      <span>Nom</span>
                      <input required autoComplete="family-name" />
                    </label>
                  </>
                )}
                <label className="field is-wide">
                  <span>Adresse e-mail</span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                  />
                </label>
                <label className="field is-wide">
                  <span>Mot de passe</span>
                  <input
                    type="password"
                    required
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                  />
                </label>
              </div>
              <button type="submit" className="btn btn-dark btn-block">
                {mode === "login" ? "Se connecter" : "Créer mon compte"}
              </button>
              <p className="auth-switch">
                {mode === "login" ? "Pas encore de compte ?" : "Déjà cliente ?"}{" "}
                <button
                  type="button"
                  onClick={() => setMode(mode === "login" ? "signup" : "login")}
                >
                  {mode === "login" ? "Créer un compte" : "Se connecter"}
                </button>
              </p>
            </form>
          </section>
        ) : (
          <section className="space">
            <aside className="space-nav">
              <p className="space-hello">Bonjour Houleye</p>
              <nav aria-label="Mon espace">
                {tabs.map(([id, label, Icon]) => (
                  <button
                    key={id}
                    type="button"
                    aria-current={tab === id ? "page" : undefined}
                    onClick={() => setTab(id)}
                  >
                    <Icon />
                    <span>{label}</span>
                  </button>
                ))}
              </nav>
              <button type="button" className="space-out" onClick={() => setLogged(false)}>
                <LogOut />
                <span>Se déconnecter</span>
              </button>
            </aside>
            <div className="space-content">
              {tab === "profil" && (
                <>
                  <h1>Mes informations</h1>
                  <div className="fields">
                    <label className="field">
                      <span>Prénom</span>
                      <input defaultValue="Houleye" />
                    </label>
                    <label className="field">
                      <span>Nom</span>
                      <input defaultValue="Diop" />
                    </label>
                    <label className="field">
                      <span>Adresse e-mail</span>
                      <input type="email" defaultValue="houleye@maison.sn" />
                    </label>
                    <label className="field">
                      <span>Téléphone</span>
                      <input type="tel" defaultValue="+221 77 000 00 00" />
                    </label>
                  </div>
                  <button type="button" className="btn btn-dark">
                    Enregistrer
                  </button>
                </>
              )}
              {tab === "commandes" && (
                <>
                  <h1>Mes commandes</h1>
                  <ul className="orders">
                    <li>
                      <b>HLY-AX12K9</b>
                      <span>12 mars 2026</span>
                      <strong>84 000 FCFA</strong>
                      <em className="is-done">Livrée</em>
                    </li>
                    <li>
                      <b>HLY-PQ73B2</b>
                      <span>28 février 2026</span>
                      <strong>42 000 FCFA</strong>
                      <em>En cours</em>
                    </li>
                  </ul>
                </>
              )}
              {tab === "favoris" && (
                <>
                  <h1>Mes favoris</h1>
                  <div className="empty">
                    <p>
                      Aucun favori pour l’instant. Touchez le cœur d’un produit pour le retrouver
                      ici.
                    </p>
                    <Link to="/boutique" className="btn btn-dark">
                      Explorer la boutique
                    </Link>
                  </div>
                </>
              )}
              {tab === "fidelite" && (
                <>
                  <h1>Programme fidélité</h1>
                  <div className="loyalty">
                    <p>Statut Or</p>
                    <strong>
                      1 240 <small>points</small>
                    </strong>
                    <div className="ship-track" aria-hidden="true">
                      <span
                        style={{
                          width: "83%",
                          backgroundImage: `linear-gradient(90deg, ${SHADES.join(",")})`,
                          backgroundSize: "120% 100%",
                        }}
                      />
                    </div>
                    <p>Plus que 260 points pour atteindre le statut Diamant.</p>
                  </div>
                </>
              )}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
