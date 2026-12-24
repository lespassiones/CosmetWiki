// Après `opennextjs-cloudflare build` : écrit .open-next/assets/_headers.
// Les fichiers statiques partent sans passer par Next, donc sans les en-têtes de next.config.ts.
// On les relit dans le build (routes-manifest.json) : une seule source, rien à recopier.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const { headers } = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
const regles = ["/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable"];
for (const { source, headers: liste } of headers) {
  if (source.startsWith("/api/")) continue; // servi par le Worker, Next pose déjà l'en-tête
  const chemin = source === "/(.*)" ? "/*" : source;
  if (/[(:]/.test(chemin)) throw new Error(`Motif d'en-tête à traduire à la main dans cloudflare/preparer.mjs : ${source}`);
  if (chemin !== "/*" && !existsSync(`public${chemin}`)) continue;
  // `!` retire d'abord la valeur par défaut des fichiers statiques.
  const lignes = liste.flatMap(({ key, value }) => (key === "Cache-Control" ? [`! ${key}`, `${key}: ${value}`] : [`${key}: ${value}`]));
  regles.push(`${chemin}\n${lignes.map((l) => `  ${l}`).join("\n")}`);
}
// Sans « utf-8 », un lecteur de llms.txt peut abîmer les accents.
for (const [motif, type] of [["/*.txt", "text/plain"], ["/*.html", "text/html"], ["/*.js", "application/javascript"]]) {
  regles.push(`${motif}\n  ! Content-Type\n  Content-Type: ${type}; charset=utf-8`);
}
regles.push("https://cosmecheck.mrenabler.workers.dev/*\n  X-Robots-Tag: noindex, nofollow");
for (const l of regles.join("\n").split("\n")) if (l.length > 2000) throw new Error("Ligne de _headers au-delà de 2 000 caractères");
writeFileSync(".open-next/assets/_headers", regles.join("\n\n") + "\n");
console.log(`_headers : ${regles.length} règles écrites`);

if (!Object.keys(JSON.parse(readFileSync(".next/server/next-font-manifest.json", "utf8")).app ?? {}).length) {
  throw new Error("Aucune police préchargée : voir cloudflare/avant-build.mjs");
}
