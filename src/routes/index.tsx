import { createFileRoute } from "@tanstack/react-router";
import { HauteHome } from "@/components/haute-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Houleye — Cosmétiques premium & soins de beauté" },
      { name: "description", content: "Révélez votre beauté naturelle. Sélection premium de soins du visage, maquillage, parfums et soins corporels." },
      { property: "og:title", content: "Houleye — Cosmétiques premium" },
      { property: "og:description", content: "Soins, maquillage, parfums haut de gamme." },
    ],
  }),
  component: Index,
});

function Index() {
  return <HauteHome />;
}
