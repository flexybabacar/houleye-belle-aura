// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Les médias importés via *.asset.json (vidéo du hero, etc.) sont servis par Lovable sous /__l5e.
// En local, on relaie ces requêtes vers l'hébergement Lovable du projet. Inactif dans le sandbox Lovable.
const inLovableSandbox =
  process.env.LOVABLE_SANDBOX === "1" || !!process.env.DEV_SERVER__PROJECT_PATH;
const LOVABLE_ASSET_HOST = "https://8084ccbe-77a7-436e-9c56-83ae10d57336.lovableproject.com";

export default defineConfig({
  vite: inLovableSandbox
    ? {}
    : { server: { proxy: { "/__l5e": { target: LOVABLE_ASSET_HOST, changeOrigin: true } } } },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
