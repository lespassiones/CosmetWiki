/**
 * Aucune page « 404 » pour une personne (consigne de Brian, 27/12/2026) : une adresse qui n'existe pas mène tout de suite à une vraie page.
 * Dans l'ordre : la page voulue si on la reconnaît, sa famille, puis la page stratégique. `cloudflare/worker.mjs` passe ici chaque réponse 404 de Next ;
 * `app/not-found.tsx` se sert de la même règle quand la page avait déjà commencé à s'afficher (une analyse partagée, `/a/…`).
 * Pour un robot, l'en-tête `x-page-absente` dit que la page n'existe pas (`scripts/seo/apres-publication.mjs`).
 */

/**
 * Où va quelqu'un dont on ne reconnaît pas l'adresse. Une seule ligne à changer : la page qui envoie le plus de monde vers l'application.
 * Au 27/12/2026, 3 clics vers les magasins en 28 jours (docs/seo/donnees, `clics_magasin`) : trop peu pour choisir, donc l'accueil.
 */
export const STRATEGIQUE = '/';

/** Les mots que les gens tapent, et la page qu'ils cherchent. */
const MOTS = {
  '/': 'accueil home index a',
  '/blog': 'article articles actualites news conseils guide guides',
  '/fonctionnalites': 'fonctions features',
  '/comment-ca-marche': 'how-it-works methode notation score scores',
  '/marques': 'marque brand brands badge',
  '/faq': 'questions-frequentes questions aide help support',
  '/contact': 'contactez-nous nous-contacter',
  '/equipe': 'team a-propos about qui-sommes-nous',
  '/beta': 'beta-test beta-testeur testeur',
  '/confidentialite': 'politique-de-confidentialite politique-confidentialite rgpd cookies privacy-policy',
  '/cgu': 'cgv conditions conditions-generales terms',
  '/mentions-legales': 'mentions legal',
  '/suppression-compte': 'supprimer-compte supprimer-mon-compte delete-account',
  // Ce qui vit dans l'application : ces trois adresses ouvrent l'accueil avec l'invitation à la télécharger (lib/retiredRoutes.ts).
  '/search': 'recherche rechercher chercher produit product products ingredient scan scanner scanner-un-produit application app telecharger download',
  '/auth': 'login signin sign-in connexion se-connecter signup sign-up inscription compte mon-compte account',
  '/offre': 'offres premium prix price pricing tarif tarifs abonnement',
};
/** Des pages absentes du plan du site, ou qui servent même s'il ne se lit pas. */
const TOUJOURS = ['/blog', '/marques', '/faq', '/contact', '/beta', '/suppression-compte'];
/** Ce qui garde son 404 : les adresses techniques, les fichiers, et tout ce qui commence par un point (/.well-known, /.env). */
const GARDE = /^\/(api|_next|cdn-cgi)(\/|$)|\/\.|\.(?!html?\/?$)[a-z0-9]{1,10}\/?$/i;

const ALIAS = new Map(Object.entries(MOTS).flatMap(([page, mots]) => mots.split(' ').map((m) => [m, page])));
const simple = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dernier = (page) => page.slice(page.lastIndexOf('/') + 1);
/** Un nombre change le sujet (« Q10 », « Q12 »), sauf l'année : l'article de 2026 répond à qui cherche celui de 2025. */
const nombres = (t) => (t.match(/\d+/g) ?? []).filter((n) => !/^20\d\d$/.test(n)).join();

/** Le nombre de fautes de frappe entre deux mots : une lettre en trop, oubliée, changée, ou deux lettres voisines inversées. */
function ecart(a, b) {
  const t = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) t[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    t[i][j] = Math.min(t[i][j - 1] + 1, t[i - 1][j] + 1, t[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) t[i][j] = Math.min(t[i][j], t[i - 2][j - 2] + 1);
  }
  return t[a.length][b.length];
}

/** À quel point deux noms de page se ressemblent : 3 le même, 2 une faute de frappe, moins de 1 presque les mêmes mots, 0 rien de sûr. */
function ressemblance(a, b) {
  if (a === b) return 3;
  if (nombres(a) !== nombres(b)) return 0;
  const lettres = Math.abs(a.length - b.length) > 2 ? 9 : ecart(a, b), court = Math.min(a.length, b.length);
  if (lettres <= (court > 8 ? 2 : court > 4 ? 1 : 0)) return 2 - lettres / 10;
  const mots = (t) => new Set(t.split('-').map((m) => m.replace(/s$/, ''))), x = mots(a), y = mots(b), communs = [...x].filter((m) => y.has(m)).length, part = communs / (x.size + y.size - communs);
  return part >= 0.6 ? part : 0;
}
/** La page la plus proche, seulement si aucune autre ne lui ressemble autant. */
function plusProche(nom, pages) {
  const notes = pages.map((page) => ({ page, note: ressemblance(nom, dernier(page)) })).filter((x) => x.note).sort((a, b) => b.note - a.note);
  return notes[0] && notes[0].note !== notes[1]?.note ? notes[0].page : null;
}

function chercher(morceaux, pages) {
  const [tete, ...suite] = morceaux, nom = morceaux.at(-1);
  if (!tete) return STRATEGIQUE;
  const connues = [...new Set([...TOUJOURS, ...pages])].filter((p) => p !== '/'), entiere = `/${morceaux.join('/')}`;
  if (connues.includes(entiere)) return entiere;
  if (!suite.length) return ALIAS.get(nom) ?? plusProche(nom, connues) ?? STRATEGIQUE;
  // « /articles/niacinamide » se cherche parmi les articles ; ce qui ne s'y trouve pas va à la liste des articles.
  const famille = connues.includes(`/${tete}`) ? `/${tete}` : ALIAS.get(tete) ?? plusProche(tete, connues.filter((p) => p.lastIndexOf('/') === 0));
  if (famille && famille !== '/') return plusProche(nom, connues.filter((p) => p.startsWith(`${famille}/`))) ?? famille;
  return plusProche(nom, connues) ?? ALIAS.get(nom) ?? STRATEGIQUE;
}

/** La page où mène une adresse qui n'existe pas. `pages` : les chemins du plan du site. Jamais l'adresse elle-même. */
export function destination(chemin, pages = []) {
  let lu = chemin;
  try { lu = decodeURIComponent(chemin); } catch { /* une adresse mal écrite se lit telle quelle */ }
  const page = chercher(lu.replace(/\.html?\/?$/i, '').split('/').map(simple).filter(Boolean), pages);
  return page === (chemin.replace(/\/+$/, '') || '/') ? STRATEGIQUE : page;
}

let plan = { pages: [], le: 0 };
/** Les pages du site, lues dans son plan au premier lien mort, puis gardées dix minutes. */
async function pagesDuPlan(lire) {
  if (Date.now() - plan.le < 600_000) return plan.pages;
  try {
    const pages = [...(await (await lire()).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    if (pages.length) plan = { pages, le: Date.now() };
  } catch { /* sans le plan, les mots connus et les familles suffisent */ }
  return plan.pages;
}

/** Une adresse coupée au milieu d'un signe (« /%E0%A4%A ») : Next la refuse avec une 400 ou une 500, la personne n'y peut rien. */
const illisible = (chemin) => { try { decodeURIComponent(chemin); return false; } catch { return true; } };

/** La réponse du site, ou la redirection si la page n'existe pas. `lire` rend la réponse de /sitemap.xml. */
export async function absente(request, reponse, lire) {
  const url = new URL(request.url), perdue = reponse.status === 404 || (reponse.status >= 400 && illisible(url.pathname));
  if (!perdue || !['GET', 'HEAD'].includes(request.method)) return reponse;
  if (GARDE.test(url.pathname)) return reponse;
  const page = destination(url.pathname, await pagesDuPlan(lire));
  if (page === (url.pathname.replace(/\/+$/, '') || '/')) return reponse;
  await reponse.body?.cancel();
  // `_rsc` appartient à la demande de Next, pas à la page ; le reste (d'où vient la visite) suit la personne.
  if (url.searchParams.has('_rsc')) url.searchParams.delete('_rsc');
  // 302 : l'adresse peut exister demain, et un navigateur garde une 301 pour toujours.
  const entetes = new Headers({ location: page + url.search, 'cache-control': 'no-store', 'x-page-absente': '1' });
  for (const nom of ['strict-transport-security', 'referrer-policy']) if (reponse.headers.has(nom)) entetes.set(nom, reponse.headers.get(nom));
  // Une session renouvelée au passage doit arriver au navigateur, sinon la personne est déconnectée.
  for (const c of reponse.headers.getSetCookie()) entetes.append('set-cookie', c);
  return new Response(null, { status: 302, headers: entetes });
}
