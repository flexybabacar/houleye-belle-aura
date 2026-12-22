import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Leaf, Heart, Award } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import hero from "@/assets/hero.jpg";
import catVisage from "@/assets/cat-visage.jpg";
import { HauteAbout } from "@/components/haute-about";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "Notre maison — Houleye Beauty" },
      { name: "description", content: "L'histoire de Houleye : une maison de beauté inspirée des rituels africains et de l'élégance contemporaine." },
      { property: "og:title", content: "L'histoire Houleye" },
      { property: "og:description", content: "Rituels, savoir-faire et engagement d'une maison de beauté premium." },
      { property: "og:image", content: hero },
    ],
  }),
  component: HauteAbout,
});
