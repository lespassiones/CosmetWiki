import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { absente, destination } from "../cloudflare/absente.mjs";
import { retiredReason } from "../lib/retiredRoutes";

// Aucune page 404 pour une personne : une adresse qui n'existe pas mène à une vraie page (cloudflare/absente.mjs).
const pages = [
  ...["", "/fonctionnalites", "/comment-ca-marche", "/faq", "/blog", "/en-savoir-plus", "/equipe", "/contact", "/marques", "/cgu", "/confidentialite", "/mentions-legales"].map((p) => p || "/"),
  ...["niacinamide", "creme-nivea-composition", "nivea-q10", "huile-de-ricin", "huile-de-douche", "creme-de-nuit", "topicrem-avis", "embryolisse-avis", "yuka-ou-inci-beauty"].map((s) => `/blog/${s}`),
];
const existe = (p: string) => pages.includes(p) || retiredReason(p) !== null || existsSync(new URL(`../app${p}/page.tsx`, import.meta.url));

const CAS: Record<string, string> = {
  // La page voulue : un mot proche, une faute de frappe
  "/fonctionalites": "/fonctionnalites", "/Contact.html": "/contact", "/conatct": "/contact", "/articles": "/blog", "/articles/niacinamide": "/blog/niacinamide", "/niacinamide": "/blog/niacinamide",
  "/blog/niacynamide": "/blog/niacinamide", "/blog/yuka-inci-beauty": "/blog/yuka-ou-inci-beauty", "/%C3%A9quipe": "/equipe", "/cgv": "/cgu", "/accueil": "/",
  // Ce qui vit dans l'application : l'accueil avec l'invitation à la télécharger
  "/tarifs": "/offre", "/login": "/auth", "/produit/creme-nivea": "/search", "/telecharger": "/search",
  // La même famille ; un autre sujet n'est pas une faute de frappe
  "/blog/un-article-parti": "/blog", "/blog/nivea-q12": "/blog", "/blog/huile-de-coco": "/blog", "/marques/nivea": "/marques", "/a/zzz": "/",
  // La page stratégique
  "/cette-page-n-existe-pas": "/", "/a/b/c/d": "/", "/%E0%A4%A": "/", "//evil.example/x": "/", "/wp-admin": "/",
};
const demande = (chemin: string, init?: RequestInit) => new Request(`https://www.cosme-check.com${chemin}`, init);
const plan = async () => new Response(pages.map((p) => `<url><loc>https://www.cosme-check.com${p}</loc></url>`).join(""));
const perdue = (headers?: Headers) => new Response("absente", { status: 404, headers });
const jamais = async (): Promise<Response> => { throw new Error("une visite normale ne lit pas le plan"); };

describe("adresses inconnues", () => {
  it("mènent à la bonne page, et cette page existe", () => {
    for (const [de, vers] of Object.entries(CAS)) {
      expect(destination(de, pages), de).toBe(vers);
      expect(existe(vers), vers).toBe(true);
    }
  });

  it("ne tournent jamais en rond, même sans le plan du site", () => {
    for (const liste of [pages, []]) for (const depart of [...Object.keys(CAS), ...pages]) {
      const vus = new Set<string>();
      for (let ici = depart; ici !== "/"; ici = destination(ici, liste)) {
        expect(vus.has(ici) || vus.size > 4, `${depart} : ${[...vus].join(" > ")}`).toBe(false);
        vus.add(ici);
      }
    }
  });

  it("partent par une redirection provisoire, avec les cookies et l'origine de la visite", async () => {
    const entetes = new Headers();
    entetes.append("set-cookie", "a=1");
    entetes.append("set-cookie", "b=2");
    const r = await absente(demande("/articles?utm_source=tiktok&_rsc=abc", { headers: { rsc: "1" } }), perdue(entetes), plan);
    expect([r.status, r.headers.get("location"), r.headers.get("cache-control"), r.headers.get("x-page-absente")]).toEqual([302, "/blog?utm_source=tiktok", "no-store", "1"]);
    expect(r.headers.getSetCookie()).toEqual(["a=1", "b=2"]);
    expect((await absente(demande("/zzz", { method: "HEAD" }), perdue(), plan)).status).toBe(302);
    expect((await absente(demande("/%E0%A4%A"), new Response("400", { status: 400 }), plan)).headers.get("location")).toBe("/");
  });

  it("laissent leur 404 aux fichiers et aux adresses techniques, et les autres réponses intactes", async () => {
    for (const c of ["/api/rien", "/_next/static/x", "/image/x.webp", "/flux.json", "/robots2.txt", "/plan.xml", "/wp-login.php", "/.well-known/assetlinks", "/.env"]) expect((await absente(demande(c), perdue(), plan)).status, c).toBe(404);
    expect((await absente(demande("/zzz", { method: "POST", body: "x" }), perdue(), plan)).status).toBe(404);
    expect((await absente(demande("/"), perdue(), plan)).status).toBe(404);
    expect((await absente(demande("/faq"), new Response("panne", { status: 500 }), plan)).status).toBe(500);
    const bonne = new Response("ok");
    expect(await absente(demande("/faq"), bonne, jamais)).toBe(bonne);
  });
});
