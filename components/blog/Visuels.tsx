import type { ReactNode } from "react";

import type { Bloc, Chiffre, Couleur, LigneEcran, Picto } from "@/contenu/articles";
import { couleurDeNote, insecables, nombreFr, texteValeur } from "@/lib/article";
import { AppelTelecharger } from "./AppelTelecharger";
import { TexteRiche } from "./TexteRiche";

/**
 * Les visuels d'un article : ce qui explique l'idée par le dessin plutôt que
 * par un paragraphe (demande du 30/11/2026 : des articles courts, très
 * illustrés, très vulgarisés, où l'app se voit).
 *
 * Tous sont rendus au build, en HTML et en CSS : aucune image à charger,
 * aucun JavaScript à eux (le seul morceau vivant est le bouton du bloc
 * `appli`, le même `AppelTelecharger` que les autres appels). Leurs textes
 * passent par `TexteRiche` comme le reste de l'article : un visuel ne peut
 * pas devenir du code.
 *
 * Les animations sont en CSS seul (`app/globals.css`, classes `cc-*`) : les
 * barres poussent, les anneaux se remplissent et les cartes montent quand
 * elles entrent à l'écran, là où le navigateur connaît les animations liées
 * au défilement ; ailleurs, le visuel s'affiche directement dans son état
 * final. Rien ne bouge pour qui demande moins d'animations.
 *
 * Le format de chaque bloc est décrit dans `contenu/articles.ts` (type `Bloc`).
 */

type BlocDe<T extends Bloc["type"]> = Extract<Bloc, { type: T }>;

const t = insecables;

function Riche({ texte }: { texte: string }) {
  return <TexteRiche texte={t(texte)} />;
}

/** Les classes du bouton plein du site, celui du hero, de l'en-tête et des appels d'article. */
export const BOUTON_ROSE =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#F43F5E] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(244,63,94,0.55)] transition hover:bg-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300";

/**
 * La ligne sous le bouton du bloc `appli`, écrite ici et nulle part ailleurs
 * pour qu'elle reste vraie : télécharger, scanner un produit et lire la note
 * de sa composition ne coûtent rien (app, écran « Crédits & fonctionnalités »,
 * section « Toujours gratuit » ; `FREE_BENEFITS` de `lib/pricingPlans.ts`).
 * Les fonctions personnalisées consomment des crédits : elles ne sont pas
 * dans cette phrase.
 */
export const MENTION_GRATUIT = "Gratuit : télécharger l'app, scanner un produit et voir la note de sa composition. iPhone et Android.";

const ROSE = "#F43F5E";

/** Les couleurs de l'app (`tailwind.config.ts`, `rating`), et ce qu'elles veulent dire. */
const COULEURS: Record<Couleur, { fond: string; texte: string; pastille: string; libelle: string; hex: string }> = {
  vert: {
    fond: "bg-rating-vert",
    texte: "text-rating-vert",
    pastille: "bg-rating-vert-soft text-rating-vert-ink ring-rating-vert/20",
    libelle: "sûr",
    hex: "#16A34A",
  },
  jaune: {
    fond: "bg-rating-jaune",
    texte: "text-rating-jaune",
    pastille: "bg-rating-jaune-soft text-rating-jaune-ink ring-rating-jaune/30",
    libelle: "à surveiller",
    hex: "#CA8A04",
  },
  orange: {
    fond: "bg-rating-orange",
    texte: "text-rating-orange",
    pastille: "bg-rating-orange-soft text-rating-orange-ink ring-rating-orange/30",
    libelle: "pénalisé",
    hex: "#EA580C",
  },
  rouge: {
    fond: "bg-rating-rouge",
    texte: "text-rating-rouge",
    pastille: "bg-rating-rouge-soft text-rating-rouge-ink ring-rating-rouge/30",
    libelle: "à éviter",
    hex: "#DC2626",
  },
};

const CARTE = "rounded-2xl bg-white shadow-[0_4px_16px_-8px_rgba(17,17,17,0.08)] ring-1 ring-black/[0.05]";

function Surtitre({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
      <span aria-hidden className="h-px w-4 bg-rose-300" />
      {children}
    </p>
  );
}

function Legende({ texte, className = "mt-3" }: { texte?: string; className?: string }) {
  if (!texte) return null;
  return (
    <figcaption className={`text-[12.5px] leading-snug text-ink-subtle ${className}`}>
      <Riche texte={texte} />
    </figcaption>
  );
}

/* ------------------------------------------------------------------ étapes */

const COLONNES: Record<number, string> = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" };

/**
 * Des étapes numérotées. De 2 à 4, elles se rangent en cartes côte à côte sur
 * un écran large, reliées par une flèche ; sur un téléphone (et toujours à
 * partir de 5), elles se suivent en colonne le long d'un fil.
 */
export function Etapes({ bloc }: { bloc: BlocDe<"etapes"> }) {
  const n = bloc.etapes.length;
  const enLigne = n >= 2 && n <= 4;
  return (
    <figure className="my-8">
      {bloc.titre && <Surtitre>{t(bloc.titre)}</Surtitre>}
      <ol className={`grid gap-3 ${enLigne ? `${COLONNES[n]} sm:gap-4` : ""}`}>
        {bloc.etapes.map((e, i) => {
          const dernier = i === n - 1;
          return (
            <li
              key={i}
              className={`cc-apparait relative flex gap-3.5 ${
                enLigne
                  ? "sm:flex-col sm:gap-3 sm:rounded-2xl sm:bg-white sm:p-4 sm:shadow-[0_4px_16px_-8px_rgba(17,17,17,0.08)] sm:ring-1 sm:ring-black/[0.05]"
                  : ""
              }`}
            >
              {!dernier && (
                <span
                  aria-hidden
                  className={`absolute -bottom-3 left-[17px] top-10 w-0.5 rounded-full bg-rose-100 ${enLigne ? "sm:hidden" : ""}`}
                />
              )}
              {!dernier && enLigne && (
                <span
                  aria-hidden
                  className="absolute -right-5 top-[22px] z-10 hidden h-6 w-6 items-center justify-center rounded-full bg-white text-[13px] text-rose-500 shadow-sm ring-1 ring-rose-100 sm:flex"
                >
                  →
                </span>
              )}
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F43F5E] text-[15px] font-bold text-white shadow-[0_6px_14px_-6px_rgba(244,63,94,0.7)]">
                {i + 1}
              </span>
              <div className="min-w-0 pb-1 pt-1.5 sm:pt-0">
                <p className="flex items-start gap-1.5 text-[15.5px] font-semibold leading-snug text-ink">
                  {e.picto && <Pictogramme nom={e.picto} className="mt-0.5 h-[18px] w-[18px] shrink-0 text-rose-500" />}
                  <span>{t(e.titre)}</span>
                </p>
                {e.texte && (
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-muted">
                    <Riche texte={e.texte} />
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/* ------------------------------------------------------------- comparaison */

/** Deux colonnes face à face : à gauche ce qu'on évite (rose), à droite ce qu'on fait (vert). */
export function Comparaison({ bloc }: { bloc: BlocDe<"comparaison"> }) {
  return (
    <figure className="my-8">
      {bloc.titre && <Surtitre>{t(bloc.titre)}</Surtitre>}
      <div className="grid items-stretch gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-3">
        <Colonne cote="avant" titre={bloc.avant.titre} points={bloc.avant.points} />
        <div aria-hidden className="flex items-center justify-center">
          <span className="flex h-8 w-8 rotate-90 items-center justify-center rounded-full bg-white text-[15px] text-rose-500 shadow-sm ring-1 ring-black/[0.06] sm:rotate-0">
            →
          </span>
        </div>
        <Colonne cote="apres" titre={bloc.apres.titre} points={bloc.apres.points} />
      </div>
      <Legende texte={bloc.legende} />
    </figure>
  );
}

function Colonne({ cote, titre, points }: { cote: "avant" | "apres"; titre: string; points: readonly string[] }) {
  const avant = cote === "avant";
  return (
    <div
      className={`rounded-2xl p-4 ring-1 sm:p-5 ${
        avant ? "bg-rose-50/70 ring-rose-100" : "cc-apparait bg-emerald-50/70 ring-emerald-100"
      }`}
    >
      <p className={`flex items-center gap-2 text-[15px] font-bold ${avant ? "text-rose-700" : "text-emerald-700"}`}>
        <span
          aria-hidden
          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${
            avant ? "bg-rose-100 text-rose-600" : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {avant ? "✕" : "✓"}
        </span>
        {t(titre)}
      </p>
      <ul className="mt-3 space-y-2 text-[14.5px] leading-snug text-ink">
        {points.map((p, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className={`mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full ${avant ? "bg-rose-300" : "bg-emerald-400"}`} />
            <span>
              <Riche texte={p} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ barres */

/**
 * Un graphique en barres horizontales. Chaque ligne se lit aussi en texte
 * (libellé, valeur) : la barre ne fait que le montrer. Des notes sur 20
 * prennent d'office la couleur que leur donne l'app.
 */
export function Barres({ bloc }: { bloc: BlocDe<"barres"> }) {
  const haut = bloc.sur ?? Math.max(...bloc.barres.map((b) => b.valeur), 1);
  const notes = bloc.sur === 20 && !bloc.unite;
  return (
    <figure className={`my-8 p-5 sm:p-6 ${CARTE}`}>
      <p className="text-[15.5px] font-semibold leading-snug text-ink">
        <Riche texte={bloc.titre} />
      </p>
      <ul className="mt-4 space-y-3.5">
        {bloc.barres.map((b, i) => {
          const part = Math.max(0, Math.min(1, b.valeur / haut));
          const couleur = b.couleur ?? (notes ? couleurDeNote(b.valeur) : undefined);
          return (
            <li key={i}>
              <div className="flex items-baseline justify-between gap-3 text-[14px] leading-snug">
                <span className="min-w-0 text-ink">
                  <Riche texte={b.libelle} />
                </span>
                <span className="shrink-0 font-semibold tabular-nums text-ink">{texteValeur(b.valeur, bloc.unite, bloc.sur)}</span>
              </div>
              <div aria-hidden className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-black/[0.05]">
                <div
                  className={`cc-barre h-full rounded-full ${couleur ? COULEURS[couleur].fond : "bg-gradient-to-r from-rose-400 to-[#F43F5E]"}`}
                  style={{ width: `${Math.max(part * 100, 1.5)}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <Legende texte={bloc.legende} />
    </figure>
  );
}

/* ---------------------------------------------------------------- chiffres */

const GRILLE_CHIFFRES: Record<number, string> = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" };

/** 1 à 3 chiffres clés : en anneau quand ils ont une échelle, en grand sinon. */
export function Chiffres({ bloc }: { bloc: BlocDe<"chiffres"> }) {
  return (
    <figure className="my-8">
      <div className={`grid gap-3 ${GRILLE_CHIFFRES[bloc.elements.length] ?? "sm:grid-cols-3"}`}>
        {bloc.elements.map((c, i) => (
          <Tuile key={i} chiffre={c} seule={bloc.elements.length === 1} />
        ))}
      </div>
      <Legende texte={bloc.legende} />
    </figure>
  );
}

function Tuile({ chiffre: c, seule }: { chiffre: Chiffre; seule: boolean }) {
  const echelle = c.sur ?? (c.unite === "%" ? 100 : undefined);
  const note = c.sur === 20 && !c.unite;
  const couleur = c.couleur ?? (note ? couleurDeNote(c.valeur) : undefined);
  const hex = couleur ? COULEURS[couleur].hex : ROSE;
  const nombre = nombreFr(c.valeur);
  // Le suffixe s'écrit en petit sous le nombre (ou à côté pour « % ») : le
  // texte de la page reste « 11,32/20 », « 22 % », comme `texteValeur`.
  const suffixe = note ? "/20" : c.unite === "%" ? " %" : c.unite ? ` ${c.unite}` : "";

  return (
    <div
      className={`cc-apparait flex items-center gap-4 p-4 ${CARTE} ${seule ? "sm:gap-5 sm:p-5" : "sm:flex-col sm:gap-3 sm:p-5 sm:text-center"}`}
    >
      {echelle ? (
        <div className="relative h-[88px] w-[88px] shrink-0">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(17,17,17,0.07)" strokeWidth="3.4" />
            <circle
              className="cc-anneau"
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke={hex}
              strokeWidth="3.4"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={100 - Math.max(0, Math.min(1, c.valeur / echelle)) * 100}
            />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
            <span className="text-[19px] font-bold tabular-nums tracking-tight text-ink">
              {nombre}
              {c.unite === "%" && <span className="text-[13px]">{suffixe}</span>}
            </span>
            {c.unite !== "%" && suffixe && (
              <span className="mt-1 max-w-[70px] truncate text-[10.5px] font-semibold text-ink-muted">{suffixe}</span>
            )}
          </span>
        </div>
      ) : (
        <span
          className="shrink-0 text-[32px] font-bold leading-none tracking-tight tabular-nums sm:text-[38px]"
          style={{ color: hex }}
        >
          {nombre}
          {suffixe && <span className="text-[15px] font-semibold sm:text-[17px]">{suffixe}</span>}
        </span>
      )}
      <p className="text-[14px] leading-snug text-ink-muted">
        <Riche texte={c.libelle} />
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------- inci */

/**
 * Une liste d'ingrédients comme l'app la montre : chaque nom avec sa couleur
 * et ce qu'elle veut dire, l'ingrédient du sujet surligné. Les couleurs
 * viennent de la base, jamais de mémoire.
 */
export function ListeInci({ bloc }: { bloc: BlocDe<"inci"> }) {
  const avecPlaces = bloc.ingredients.some((i) => i.position !== undefined);
  return (
    <figure className={`my-8 overflow-hidden ${CARTE}`}>
      <div className="flex items-center gap-2 border-b border-black/[0.05] bg-rose-50/60 px-5 py-3">
        <Pictogramme nom="liste" className="h-4 w-4 text-rose-500" />
        <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-600">La liste, ingrédient par ingrédient</p>
      </div>
      {bloc.produit && (
        <p className="px-5 pt-4 text-[15px] font-semibold leading-snug text-ink">
          <Riche texte={bloc.produit} />
        </p>
      )}
      <ol className="px-2.5 py-3 sm:px-3.5">
        {bloc.ingredients.map((ing, i) => {
          const c = COULEURS[ing.couleur];
          return (
            <li
              key={i}
              className={`cc-apparait flex items-start gap-3 rounded-xl px-2.5 py-2.5 ${ing.vedette ? "bg-amber-50 ring-1 ring-amber-200" : ""}`}
            >
              {avecPlaces && (
                <span className="w-6 shrink-0 pt-px text-right text-[12px] font-semibold tabular-nums text-ink-subtle">
                  {ing.position !== undefined && (
                    <>
                      <span className="sr-only">place </span>
                      {ing.position}
                    </>
                  )}
                </span>
              )}
              <span
                aria-hidden
                className={`mt-[6px] h-2.5 w-2.5 shrink-0 rounded-full ${c.fond} ${c.texte} ${ing.vedette ? "cc-halo" : ""}`}
              />
              <div className="min-w-0 flex-1">
                <p className="break-words font-mono text-[13.5px] font-medium text-ink">{ing.nom}</p>
                {ing.note && (
                  <p className="mt-0.5 text-[13px] leading-snug text-ink-muted">
                    <Riche texte={ing.note} />
                  </p>
                )}
              </div>
              <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ${c.pastille}`}>{c.libelle}</span>
            </li>
          );
        })}
      </ol>
      <Legende texte={bloc.legende} className="border-t border-black/[0.05] px-5 py-3" />
    </figure>
  );
}

/* ------------------------------------------------------------------- appli */

/** Les lignes de la maquette quand l'article n'en donne pas : les trois verdicts, sans aucun produit. */
const LIGNES_DEFAUT: readonly LigneEcran[] = [
  { nom: "Ingrédient sûr", couleur: "vert" },
  { nom: "À surveiller", couleur: "jaune" },
  { nom: "À éviter", couleur: "rouge" },
];

/**
 * « Cosme Check fait ça pour toi » : ce que l'app fait pour le lecteur sur le
 * sujet de l'article, une maquette de son écran d'analyse, et un bouton vers
 * les magasins (`/dl?c=<slug>&m=blog&e=appli`, mesuré comme les autres
 * appels). Il tient la place de l'appel du milieu.
 */
export function Appli({ bloc, slug }: { bloc: BlocDe<"appli">; slug: string }) {
  return (
    <aside
      aria-label="Cosme Check fait ça pour toi"
      className="my-10 overflow-hidden rounded-3xl bg-gradient-to-br from-rose-50 via-white to-amber-50 p-5 ring-1 ring-rose-100 sm:p-7"
    >
      <div className="grid items-center gap-6 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-8">
        <Maquette ecran={bloc.ecran} />
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-500">
            <span aria-hidden className="h-px w-6 bg-rose-300" />
            Cosme Check fait ça pour toi
          </p>
          <p className="mt-3 text-balance text-[21px] font-bold leading-tight tracking-tight text-ink sm:text-[23px]">
            {t(bloc.titre)}
          </p>
          <ul className="mt-4 space-y-2.5 text-[15px] leading-snug text-ink">
            {bloc.points.map((p, i) => (
              <li key={i} className="flex gap-2.5">
                <span
                  aria-hidden
                  className="mt-px inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[12px] font-bold text-emerald-700"
                >
                  ✓
                </span>
                <span>
                  <Riche texte={p} />
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col items-start gap-2">
            <AppelTelecharger slug={slug} emplacement="appli" className={BOUTON_ROSE}>
              {t(bloc.bouton ?? "Essayer gratuitement")} <span aria-hidden>→</span>
            </AppelTelecharger>
            <p className="text-[12.5px] leading-snug text-ink-muted">{t(MENTION_GRATUIT)}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** Un code-barres dessiné en CSS : des traits de largeurs variées. */
const CODE_BARRES =
  "repeating-linear-gradient(90deg, #1F2937 0 2px, transparent 2px 4px, #1F2937 4px 5px, transparent 5px 8px, #1F2937 8px 11px, transparent 11px 12px, #1F2937 12px 13px, transparent 13px 16px)";

/**
 * L'écran d'analyse de l'app, dessiné : un code-barres que le lecteur balaie,
 * le nom du produit, sa note quand l'article la donne (relevée dans la base),
 * et les ingrédients avec leur couleur. Une maquette, pas une capture : elle
 * ne montre que ce que l'article affirme déjà.
 */
function Maquette({ ecran }: { ecran: BlocDe<"appli">["ecran"] }) {
  const lignes = ecran?.lignes?.length ? ecran.lignes.slice(0, 4) : LIGNES_DEFAUT;
  const note = ecran?.note;
  return (
    <div
      role="img"
      aria-label={`Maquette de l'écran d'analyse de Cosme Check${ecran?.produit ? ` pour ${ecran.produit}` : ""}`}
      className="mx-auto w-[150px] sm:w-[170px]"
    >
      <div aria-hidden className="rounded-[30px] bg-[#0F172A] p-[7px] shadow-[0_24px_40px_-20px_rgba(15,23,42,0.55)]">
        <div className="relative overflow-hidden rounded-[24px] bg-[#FAFAFA] pb-3">
          <div className="mx-auto mt-2 h-[5px] w-12 rounded-full bg-black/80" />
          <div className="relative mx-3 mt-3 h-[58px] overflow-hidden rounded-xl bg-white ring-1 ring-black/[0.06]">
            <div className="absolute inset-x-3 inset-y-2.5 opacity-80" style={{ backgroundImage: CODE_BARRES }} />
            <div className="cc-scan absolute inset-x-1.5 top-1/2 h-[2px] rounded-full bg-[#F43F5E] shadow-[0_0_8px_rgba(244,63,94,0.9)]" />
          </div>
          <div className="mx-3 mt-2.5 flex items-center justify-between gap-1.5">
            <p className="min-w-0 truncate text-[10px] font-semibold text-ink">{ecran?.produit ?? "Ton produit"}</p>
            {note !== undefined && (
              <span
                className={`shrink-0 rounded-md px-1.5 py-0.5 text-[9.5px] font-bold ring-1 ${COULEURS[couleurDeNote(note)].pastille}`}
              >
                {texteValeur(note, undefined, 20)}
              </span>
            )}
          </div>
          <ul className="mx-2 mt-2 space-y-1.5">
            {lignes.map((l, i) => (
              <li
                key={i}
                className="cc-apparait flex items-center gap-1.5 rounded-lg bg-white px-2 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.04]"
              >
                <span className={`h-2 w-2 shrink-0 rounded-full ${COULEURS[l.couleur].fond}`} />
                <span className="min-w-0 truncate text-[9.5px] font-medium text-ink">{l.nom}</span>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-600 text-white shadow-[0_6px_12px_-4px_rgba(244,63,94,0.7)]">
            <Pictogramme nom="scan" className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ pictogrammes */

/** Des dessins au trait, 24 × 24, dans la couleur du texte. */
const TRACES: Record<Picto, ReactNode> = {
  scan: (
    <>
      <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
      <path d="M7 8v8M10 8v8M13.5 8v8M17 8v8" />
    </>
  ),
  liste: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
    </>
  ),
  loupe: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.2-4.2" />
    </>
  ),
  flacon: (
    <>
      <path d="M9 3h6M10 3v4l-3 3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9l-3-3V3" />
      <path d="M7 14h10" />
    </>
  ),
  goutte: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />,
  soleil: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  lune: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />,
  main: (
    <path d="M8 13V6a1.5 1.5 0 0 1 3 0v5.5M11 11.5V4.5a1.5 1.5 0 0 1 3 0v7M14 11.5V6.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-5-2.7l-2.4-3.7a1.5 1.5 0 0 1 2.5-1.7L8 15" />
  ),
  coche: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.8 2.8L16.5 9" />
    </>
  ),
  alerte: (
    <>
      <path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4M12 17h.01" />
    </>
  ),
  temps: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  coeur: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />,
};

export function Pictogramme({ nom, className }: { nom: Picto; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {TRACES[nom] ?? TRACES.coche}
    </svg>
  );
}
