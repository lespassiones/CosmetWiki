// L'entrée du site chez Cloudflare : le serveur produit par OpenNext (.open-next/worker.js), avec autour
// ce que l'hébergeur doit garantir : adresse du visiteur, hôte unique, cache des images, tâches planifiées.
// Les fichiers de public/ et de _next/static partent sans passer ici (en-têtes : cloudflare/preparer.mjs).
import site from "../.open-next/worker.js";
import { absente } from "./absente.mjs";
import { adresseStable } from "./adresse.mjs";

// Next remplace Request à la première visite : on garde celui de Cloudflare.
const Requete = globalThis.Request;
const HOTE = "www.cosme-check.com";

/** Les crons de l'ancien vercel.json (heures UTC). Chez Cloudflare, 1 = dimanche : le lundi s'écrit MON. */
const TACHES = {
  "0 8 * * *": "/api/beta/cron",
  "0 3 * * MON": "/api/indexnow",
};

/** Tout en-tête qui dit qui est le visiteur vient de Cloudflare, jamais du visiteur. */
function entetesSurs(request) {
  const h = new Headers(request.headers);
  for (const nom of [...h.keys()]) {
    if (/^(x-vercel-.*|x-real-ip|x-forwarded-.*|forwarded|true-client-ip)$/.test(nom)) h.delete(nom);
  }
  // Lus par lib/clientIp.ts et app/api/contact/route.ts.
  const ip = adresseStable(h.get("cf-connecting-ip"));
  if (ip) for (const nom of ["x-real-ip", "x-forwarded-for"]) h.set(nom, ip);
  return h;
}

/** Next encode l'AVIF aux 5/8 de la qualité demandée (image-optimizer.js) ; OpenNext l'oublie et sort des images 50 % plus lourdes. */
const commeNext = (image) => ({
  transform: (o) => commeNext(image.transform(o)),
  output: (o) => image.output(o.format === "image/avif" ? { ...o, quality: Math.round((o.quality * 5) / 8) } : o),
});

/** Images redimensionnées : gardées au bord du réseau jusqu'au prochain déploiement, original servi si le service refuse. */
async function image(request, env, ctx, url) {
  const accepte = request.headers.get("accept") ?? "";
  const format = accepte.includes("image/avif") ? "avif" : accepte.includes("image/webp") ? "webp" : "original";
  const cle = new Requete(`${url.origin}${url.pathname}${url.search}&f=${format}&v=${env.VERSION?.id ?? ""}`);
  const garde = await caches.default.match(cle);
  if (garde) return garde;

  let r = null;
  try {
    r = await site.fetch(request, { ...env, IMAGES: { input: (flux) => commeNext(env.IMAGES.input(flux)) } }, ctx);
  } catch (e) {
    console.error("[image]", e);
  }
  if (!r || r.status >= 500) {
    // Quota d'images dépassé ou panne : mieux vaut l'image d'origine qu'un trou dans la page.
    const src = url.searchParams.get("url") ?? "";
    if (!/^\/(image|beta-captures|badges|icons|pwa)\//.test(src)) return r ?? new Response(null, { status: 502 });
    const original = await env.ASSETS.fetch(new URL(src, url));
    const h = new Headers(original.headers);
    h.set("cache-control", "public, max-age=300");
    return new Response(original.body, { status: original.status, headers: h });
  }
  if (r.status === 200 && request.method === "GET") {
    const copie = new Response(r.clone().body, r);
    copie.headers.set("cache-control", "public, max-age=2592000");
    ctx.waitUntil(caches.default.put(cle, copie).catch(() => {}));
  }
  return r;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // Secours des règles de la zone : mêmes redirections que chez Vercel.
    if (url.hostname === "cosme-check.com") return Response.redirect(`https://${HOTE}${url.pathname}${url.search}`, 307);
    if (url.protocol === "http:" && url.hostname === HOTE) return Response.redirect(`https://${HOTE}${url.pathname}${url.search}`, 308);

    // Jamais de page 404 pour une personne : une adresse inconnue mène à une vraie page.
    const jamaisPerdue = (r) =>
      absente(request, r, () => site.fetch(new Requete(`https://${HOTE}/sitemap.xml`), env, ctx));

    // Une adresse mal écrite (« %E0%A4%A ») : ailleurs ou 400, sans la donner au site.
    try {
      decodeURIComponent(url.pathname);
    } catch {
      return jamaisPerdue(new Response("400 Bad Request", { status: 400 }));
    }

    const sure = new Requete(request, { headers: entetesSurs(request) });
    const estImage = url.pathname === "/_next/image";
    const reponse = estImage ? await image(sure, env, ctx, url) : await jamaisPerdue(await site.fetch(sure, env, ctx));
    const r = new Response(reponse.body, reponse);

    // Next parle ici au cache d'un hébergeur (« s-maxage ») : le navigateur, lui, redemande la page à chaque visite.
    const cache = r.headers.get("cache-control") ?? "";
    if (cache.startsWith("s-maxage") || estImage) r.headers.set("cache-control", "public, max-age=0, must-revalidate");
    // L'adresse d'essai ne doit jamais être dans un moteur de recherche.
    if (url.hostname.endsWith(".workers.dev")) r.headers.set("x-robots-tag", "noindex, nofollow");
    return r;
  },

  /**
   * Une tâche par passage : l'échec de l'une ne touche pas l'autre. IndexNow refuse souvent les adresses de sortie
   * partagées de Cloudflare (429) : la route répond 502 et ce passage finit en erreur, visible dans les journaux.
   */
  async scheduled(evenement, env, ctx) {
    const chemin = TACHES[evenement.cron];
    if (!chemin) throw new Error(`Cron inconnu : ${evenement.cron}`);
    const r = await site.fetch(
      new Requete(`https://${HOTE}${chemin}`, { headers: { authorization: `Bearer ${env.CRON_SECRET}` } }),
      env,
      ctx,
    );
    const corps = (await r.text()).slice(0, 500);
    if (!r.ok) throw new Error(`${chemin} : HTTP ${r.status} ${corps}`);
    console.log(`[cron] ${chemin} : ${corps}`);
  },
};
