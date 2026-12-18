import type { Article } from "@/contenu/articles";

/**
 * Publié le 18/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « routines » (`soin-visage-homme` sortait
 * de la fenêtre des dix derniers) : la douche en hiver, en pleine saison des
 * peaux sèches.
 *
 * Volumes (Planificateur, 18/12/2026, France, toutes les langues) :
 * « huile de douche », « huile lavante », « gel douche dove », « gel douche le
 * petit marseillais » 1 k à 10 k ; « gel douche peau sèche », « huile de
 * douche nuxe », « huile de douche avene », « gel douche sans savon »,
 * « crème lavante » 100 à 1 k ; « gel douche ou huile de douche » 10 à 100.
 * Suggestions Google : « huile de douche et gel douche difference », « huile
 * de douche avant ou apres gel douche », « huile de douche pour peau tres
 * seche », et les marques (Bioderma, SVR, Uriage, La Roche-Posay).
 * Premiers résultats : pages de marque (Dove), Aroma-Zone, boutiques et
 * comparateurs ; aucun ne lit les listes de plusieurs marques.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 18/12/2026. Huiles de douche et huiles lavantes (nom « huile de douche »,
 * « huile lavante », « huile bain et douche », « shower oil », sans « gel »,
 * « crème », « savon », « mousse » ni « lait ») : 696 fiches, note médiane
 * 11,47 ; eau en premier 429 (61,6 %) ; un sulfate (laureth, lauryl, myreth
 * ou coco sulfate) 444 (63,8 %) ; SODIUM LAURETH SULFATE 205 (29,5 %).
 * Gels douche (`categorie_niveau3` = gel-douche) : 27 213 fiches, SODIUM
 * LAURETH SULFATE dans 16 063 (59 %). Couleurs (`cosme_check.ingredients`) :
 * AQUA, GLYCERIN, COCO-GLUCOSIDE vert ; COCAMIDOPROPYL BETAINE, PARFUM,
 * TRITICUM VULGARE GERM OIL jaune ; SODIUM LAURETH SULFATE orange.
 * Sources lues ce jour : AAD (conseils contre la peau sèche), Lee et
 * Maibach 1995 (référence bibliographique).
 */
const article: Article = {
  slug: "huile-de-douche",
  titre: "Ton huile de douche est souvent un gel douche déguisé : on a lu 696 listes",
  titreSeo: "Huile de douche ou gel douche : la vraie liste",
  resume:
    "Six huiles de douche sur dix commencent par de l'eau, et 64 % contiennent un sulfate, comme un gel douche. Lis les trois premiers ingrédients.",
  chapo:
    "Une huile de douche n'est souvent qu'un gel douche plus doux : sur 696 listes, six sur dix commencent par de l'eau. ++L'huile arrive parfois en treizième place.++ Voici comment choisir, et comment se doucher en hiver sans tirer.",
  publieLe: "2026-12-18",
  modifieLe: "2026-12-18",
  minutes: 3,
  theme: "Huile de douche",
  motsCles: [
    "huile de douche",
    "huile lavante",
    "huile de douche ou gel douche",
    "gel douche peau sèche",
    "gel douche dove",
    "gel douche le petit marseillais",
    "huile de douche peau très sèche",
    "gel douche sans sulfate",
  ],
  categorie: "Routines",
  couverture: {
    src: "/image/blog/huile-de-douche.webp",
    alt: "Le dos de trois flacons de gel douche, jaune, orange et vert, avec leur liste d'ingrédients et leur code-barres.",
    largeur: 1200,
    hauteur: 798,
    credit: "GS1Brasil, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Shower_gel_bottles.jpg",
  },
  blocs: [
    { type: "h2", texte: "Une huile de douche, c'est vraiment de l'huile ?" },
    {
      type: "p",
      texte:
        "Rarement. Dans la liste INCI, la liste des ingrédients au dos du flacon, le premier est le plus abondant. Et sur les huiles de douche de notre base, c'est le plus souvent de l'eau.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 696, libelle: "huiles de douche et huiles lavantes lues" },
        { valeur: 61.6, unite: "%", libelle: "commencent par de l'eau, pas par une huile" },
        { valeur: 63.8, unite: "%", libelle: "contiennent un sulfate, comme un gel douche", couleur: "orange" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-18.",
    },

    { type: "h2", texte: "Quelle différence entre huile de douche et gel douche ?" },
    {
      type: "p",
      texte:
        "Souvent, le même lavant : le **sodium laureth sulfate** (SLES). C'est un tensioactif, une molécule qui fait mousser et décolle le gras. Il est dans 59 % des 27 213 gels douche de la base. Cosme Check le classe orange : c'est le cousin adouci du SLS, l'irritant de référence des laboratoires ([Lee et Maibach, 1995](https://doi.org/10.1111/j.1600-0536.1995.tb00438.x)).",
    },
    {
      type: "inci",
      produit: "Sanex, Advanced Hydrate 24h, huile de douche",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1, note: "De l'eau, en premier." },
        { nom: "Sodium Laureth Sulfate", couleur: "orange", position: 2, note: "Le lavant des gels douche.", vedette: true },
        { nom: "Glycerin", couleur: "vert", position: 3 },
        { nom: "Cocamidopropyl Betaine", couleur: "jaune", position: 4 },
        { nom: "Coco-Glucoside", couleur: "vert", position: 5 },
        { nom: "Parfum", couleur: "jaune", position: 6 },
        { nom: "Triticum Vulgare Germ Oil", couleur: "jaune", position: 13, note: "La seule huile : du germe de blé." },
      ],
      legende: "Liste de la fiche 8718951059450, base Cosme Check, couleurs de l'app, relevé du 2026-12-18.",
    },
    {
      type: "appli",
      titre: "Huile ou gel déguisé ? L'app lit la liste pour toi",
      points: [
        "Scanne le flacon : la liste s'affiche, ingrédient par ingrédient.",
        "Le sulfate ressort en orange, à sa vraie place.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "Sanex, Advanced Hydrate 24h, huile de douche",
        note: 11.21,
        lignes: [
          { nom: "Aqua", couleur: "vert" },
          { nom: "Sodium Laureth Sulfate", couleur: "orange" },
          { nom: "Glycerin", couleur: "vert" },
          { nom: "Parfum", couleur: "jaune" },
        ],
      },
    },

    { type: "h2", texte: "En hiver, faut-il passer à l'huile de douche ?" },
    {
      type: "p",
      texte:
        "Pas forcément : lis la liste, pas le nom. Certains gels douche n'ont aucun sulfate, et certaines huiles commencent vraiment par une huile.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Une « huile » de douche",
        points: ["Sanex Advanced Hydrate 24h.", "Eau, puis sulfate en 2e place.", "Huile en 13e place. Note : 11,21/20."],
      },
      apres: {
        titre: "Un gel douche",
        points: ["Dove Deeply Nourishing.", "Aucun sulfate dans la liste.", "Huiles de soja et de tournesol en 7e et 9e place. Note : 11,86/20."],
      },
      legende: "Base Cosme Check, relevé du 2026-12-18.",
    },
    {
      type: "barres",
      titre: "Huiles lavantes et gels : sept notes",
      sur: 20,
      barres: [
        { libelle: "Bio Beauté by Nuxe, huile de douche", valeur: 16.55 },
        { libelle: "Avène, XeraCalm A.D huile lavante", valeur: 12.41 },
        { libelle: "Bioderma, Atoderm huile de douche", valeur: 12.33 },
        { libelle: "La Roche-Posay, Lipikar huile lavante AP+", valeur: 11.68 },
        { libelle: "Eucerin, pH5 huile de douche", valeur: 11.6 },
        { libelle: "Le Petit Marseillais, douche crème fleur d'oranger", valeur: 7.73 },
        { libelle: "Mixa, huile de douche relipidante", valeur: 6.74 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-18. Une même gamme peut avoir plusieurs formules selon le format et le pays.",
    },

    { type: "h2", texte: "Comment se doucher en hiver sans dessécher sa peau ?" },
    {
      type: "p",
      texte:
        "Le lavant compte, mais l'eau aussi. L'Académie américaine de dermatologie conseille des douches courtes et tièdes, puis une crème tout de suite après ([AAD](https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin)).",
    },
    {
      type: "etapes",
      titre: "La douche d'hiver, en 4 gestes",
      etapes: [
        { titre: "Lis les trois premiers mots", texte: "Une vraie huile commence par une huile, pas par Aqua puis un sulfate.", picto: "loupe" },
        { titre: "5 à 10 minutes, eau tiède", texte: "L'eau très chaude enlève le gras qui protège la peau.", picto: "temps" },
        { titre: "Tapote, ne frotte pas", texte: "Laisse la peau un peu humide en sortant.", picto: "main" },
        { titre: "Crème dans les 5 minutes", texte: "Elle garde l'eau encore présente sur la peau.", picto: "goutte" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le nom « huile » ne garantit rien : la liste, si. Après la douche, choisis une crème à la [glycérine](/blog/glycerine), garde la [vaseline](/blog/vaseline) pour les zones qui tirent, et suis nos gestes contre [la peau sèche du visage](/blog/peau-seche-visage).",
    },
  ],
  faq: [
    {
      question: "Huile de douche et gel douche : quelle différence ?",
      reponse:
        "Sur le papier, l'huile de douche contient plus de corps gras et mousse moins. Dans les faits, six huiles de douche sur dix de notre base commencent par de l'eau, et près des deux tiers contiennent un sulfate, comme un gel douche. La différence se lit dans les trois premiers ingrédients, pas sur l'étiquette.",
    },
    {
      question: "Huile de douche avant ou après gel douche ?",
      reponse:
        "Ni l'un ni l'autre : une huile de douche remplace le gel douche, elle lave seule. Utiliser les deux revient à laver deux fois. Si ta peau tire, garde un seul produit doux, une douche courte et tiède, puis une crème hydratante dans les cinq minutes qui suivent, sur une peau encore un peu humide.",
    },
    {
      question: "Quelle huile de douche pour une peau très sèche ?",
      reponse:
        "Cherche une liste qui commence par une huile végétale ou de la glycérine, sans sulfate dans les premiers ingrédients, et de préférence sans parfum. Une peau très sèche qui démange, rougit ou craque malgré ces gestes mérite l'avis d'un dermatologue ou d'un pharmacien.",
    },
  ],
  notes: [
    { produit: "Sanex, Advanced Hydrate 24h, Huile de douche (500 ml)", ean: "8718951059450", note: 11.21, releveeLe: "2026-12-18" },
    { produit: "Dove, Deeply Nourishing, gel douche (500 ml)", ean: "8712561594240", note: 11.86, releveeLe: "2026-12-18" },
    { produit: "Bio Beauté by Nuxe, Huile de Douche Hydratante & Tonifiante (200 ml)", ean: "3264680010507", note: 16.55, releveeLe: "2026-12-18" },
    { produit: "Avène, XeraCalm A.D Huile Lavante Relipidante (400 ml)", ean: "3282770146790", note: 12.41, releveeLe: "2026-12-18" },
    { produit: "Bioderma, Atoderm Huile de Douche (500 ml)", ean: "3701129810194", note: 12.33, releveeLe: "2026-12-18" },
    { produit: "La Roche-Posay, Lipikar Huile Lavante AP+ (400 ml)", ean: "3337875735759", note: 11.68, releveeLe: "2026-12-18" },
    { produit: "Eucerin, pH5 Huile de Douche (400 ml)", ean: "4005800019531", note: 11.6, releveeLe: "2026-12-18" },
    { produit: "Le Petit Marseillais, Douche Crème Extra Doux Fleur d'Oranger (300 ml)", ean: "3251241005973", note: 7.73, releveeLe: "2026-12-18" },
    { produit: "Mixa, Expert Peau Sensible Huile de Douche Relipidante (400 ml)", ean: "3600550281118", note: 6.74, releveeLe: "2026-12-18" },
  ],
};

export default article;
