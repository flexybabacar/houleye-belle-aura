import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Leaf, Menu, ShoppingBag, Sparkles, X } from "lucide-react";
import hero from "@/assets/hero.jpg";
import catVisage from "@/assets/cat-visage.jpg";

export function HauteAbout() {
  const [menu,setMenu]=useState(false);
  return <main className="haute-about">
    <header className="about-header"><button onClick={()=>setMenu(true)}><Menu/><span>Menu</span></button><Link to="/" className="about-logo">HOULEYE<span>BEAUTY MAISON</span></Link><Link to="/boutique" className="about-bag"><ShoppingBag/></Link></header>
    {menu&&<div className="about-menu"><button onClick={()=>setMenu(false)}><X/></button><p>Navigation</p><nav><Link to="/">Accueil</Link><Link to="/boutique">La boutique</Link><Link to="/a-propos">La maison</Link><Link to="/contact">Contact</Link><Link to="/compte">Mon compte</Link><Link to="/panier">Mon panier</Link></nav></div>}
    <section className="about-hero"><img src={hero} alt="Maison Houleye"/><div/><p>Notre maison · Dakar</p><h1>L'élégance<br/><em>comme rituel</em></h1><span>Est. 2026</span></section>
    <section className="about-story"><div><p>01 — Notre histoire</p><h2>Une beauté enracinée.<br/><em>Une vision contemporaine.</em></h2></div><div className="about-story-grid"><div><img src={catVisage} alt="Rituels Houleye"/></div><article><p>Fondée à Dakar, Houleye réinvente les rituels de beauté africains avec une exigence digne des grandes maisons européennes.</p><p>Chaque formule est choisie pour sa texture, sa sensorialité et sa capacité à révéler toutes les carnations.</p><Link to="/boutique">Découvrir nos créations <ArrowRight/></Link></article></div></section>
    <section className="about-values"><p>02 — Nos engagements</p><h2>Une beauté<br/><em>plus consciente.</em></h2><div>{[[Leaf,"Actifs nobles","Des ingrédients précieux, soigneusement sélectionnés."],[Heart,"Cruelty free","Aucun test sur les animaux, à aucune étape."],[Sparkles,"Formules clean","Une exigence pure et transparente."],[Sparkles,"Made with care","Conçu à Dakar, pensé pour le monde."]].map(([Icon,title,text])=>{const I=Icon as typeof Leaf;return <article key={title as string}><I/><span>0{1}</span><h3>{title as string}</h3><p>{text as string}</p></article>})}</div></section>
  </main>;
}
