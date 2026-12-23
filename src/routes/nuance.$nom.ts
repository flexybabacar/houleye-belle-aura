import { createFileRoute } from "@tanstack/react-router";
import { SHADES, SHADE_NAMES, SHADE_SLUGS } from "@/lib/shades";

/**
 * Page de partage d'une nuance du nuancier.
 * Le lien est envoyé dans le message WhatsApp : WhatsApp lit les balises og:*
 * et affiche l'image de la nuance en aperçu dans la conversation.
 */
export const Route = createFileRoute("/nuance/$nom")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const index = SHADE_SLUGS.indexOf(params.nom);
        const origin = new URL(request.url).origin;
        if (index === -1) return Response.redirect(`${origin}/`, 302);

        const name = SHADE_NAMES[index];
        const color = SHADES[index];
        const image = `${origin}/nuances/${SHADE_SLUGS[index]}.jpg`;
        const title = `Ma nuance : ${name} — Houleye`;
        const description = `Nuance ${index + 1} sur 8 du nuancier Houleye. Soins, maquillage et parfums choisis à Dakar pour chaque carnation.`;
        const ribbon = SHADES.map(
          (shade, k) =>
            `<span style="background:${shade};${k === index ? "height:40px" : ""}"></span>`,
        ).join("");

        const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Houleye">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${origin}/nuance/${SHADE_SLUGS[index]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400..500&family=Hanken+Grotesk:wght@400;500;600&display=swap">
<style>
  body{margin:0;min-height:100vh;display:grid;grid-template-rows:1fr auto;background:#f4e7e3;color:#250817;font-family:"Hanken Grotesk",system-ui,sans-serif}
  main{display:grid;grid-template-columns:1fr 1fr;min-height:0}
  .sw{background:${color};min-height:50vh}
  .copy{display:flex;flex-direction:column;justify-content:center;gap:16px;padding:48px clamp(20px,5vw,72px)}
  .mark{font-family:"Bodoni Moda",serif;font-size:30px;color:inherit;text-decoration:none;margin-bottom:24px}
  p{margin:0;color:#6e4a58;font-size:18px}
  h1{font-family:"Bodoni Moda",serif;font-weight:400;font-size:clamp(4rem,10vw,8rem);line-height:.95;letter-spacing:-.035em;margin:0}
  a.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;background:#3a0f26;color:#fcf7f5;text-decoration:none;font-weight:500;width:fit-content;margin-top:16px}
  .ribbon{display:flex;align-items:flex-end;height:40px}.ribbon span{flex:1;height:14px}
  @media(max-width:700px){main{grid-template-columns:1fr}.sw{min-height:38vh}}
</style>
</head>
<body>
<main>
  <div class="sw" role="img" aria-label="Nuance ${name}"></div>
  <div class="copy">
    <a class="mark" href="/">Houleye</a>
    <p>Ma nuance</p>
    <h1>${name}</h1>
    <p>Nuance ${index + 1} sur 8 du nuancier Houleye.</p>
    <a class="btn" href="/boutique">Découvrir la boutique</a>
  </div>
</main>
<div class="ribbon" aria-hidden="true">${ribbon}</div>
</body>
</html>`;

        return new Response(html, {
          headers: {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
