// Avant `opennextjs-cloudflare build` : deux pièges à écarter.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

// OpenNext recopie les fichiers .env dans le code du Worker : les clés passent par l'environnement
// (NEXT_PUBLIC_*) ou par les secrets du Worker (le reste), jamais par un fichier de ce dossier.
const env = readdirSync(".").filter((f) => /^\.env/.test(f) && f !== ".env.example");
if (env.length) throw new Error(`Retire ${env.join(", ")} de ce dossier avant de construire pour Cloudflare`);
for (const nom of ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_POSTHOG_KEY"]) {
  if (!process.env[nom]) throw new Error(`${nom} manque : elle est figée dans les pages au build`);
}

// Sous Windows, Next 15.5 cherche son chargeur de polices avec des « / » : aucune police n'est préchargée.
if (process.platform === "win32") {
  const f = "node_modules/next/dist/build/webpack/plugins/next-font-manifest-plugin.js";
  const avant = "_mod_request.includes('/next-font-loader/index.js?')";
  writeFileSync(f, readFileSync(f, "utf8").replace(avant, "_mod_request.replace(/\\\\/g, '/').includes('/next-font-loader/index.js?')"));
}
