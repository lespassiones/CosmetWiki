import type { Article } from "@/contenu/articles";

/**
 * Publié le 12/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « Cosme Check pratique » (`coffret-beaute`
 * sortait de la fenêtre des dix derniers, la famille tombait à 0 sur 1).
 *
 * Volumes (Planificateur, 12/12/2026, France, toutes langues) : « code barre
 * cosmétique » 1 k à 10 k (+99 900 % sur un an, concurrence faible) ;
 * « scanner code barre » 1 k à 10 k (concurrence élevée) ; « code barre
 * pays », « code barre france », « code barre 3 » 100 à 1 k ; « quelcosmetic »
 * 100 à 1 k ; « inci » 1 k à 10 k, « liste inci » 100 à 1 k. Suggestions du
 * jour : « code barre beauty of joseon », « code barre maquillage »,
 * « scanner code barre produit cosmétique », « application code barre
 * cosmetique », « code barre 3 quel pays », « code barre produits
 * cosmétiques ». Source du préfixe : GS1 France, page « Qu'est-ce qu'un
 * code-barres » (lue le 12/12/2026).
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 12/12/2026. 478 415 fiches, 477 075 avec un code à 13 chiffres. Préfixes
 * (codes à 13 chiffres) : 300 à 379 (GS1 France) 128 749 (27 %) ; 400 à 440
 * (Allemagne) 59 099 (12,4 %) ; 000 à 139 (États-Unis et Canada) 57 033
 * (12 %) ; 800 à 839 (Italie) 48 797 (10,2 %) ; 50 (Royaume-Uni) 26 441
 * (5,5 %) ; 84 (Espagne) 25 627 (5,4 %) ; 87 (Pays-Bas) 20 399 (4,3 %) ; 880
 * (Corée du Sud) 12 085 (2,5 %). Beauty of Joseon : 93 fiches, 91 en 880,
 * 2 coffrets en 474 (Estonie). Couleurs (`cosme_check.ingredients`) : AQUA,
 * PANTHENOL, MADECASSOSIDE vert ; HYDROGENATED POLYISOBUTENE orange.
 */
const article: Article = {
  slug: "code-barre-cosmetique",
  titre: "Code-barres de ta crème : non, le 3 ne veut pas dire « fabriqué en France »",
  titreSeo: "Code barre cosmétique : ce qu'il dit vraiment",
  resume:
    "Le code-barres d'un cosmétique ne dit pas où il est fabriqué, mais il désigne une version précise du produit, avec sa liste. Voici comment s'en servir.",
  chapo:
    "Les premiers chiffres du code-barres d'une crème ne disent pas où elle a été fabriquée. Ils disent où la marque a pris son code. Mais ces 13 chiffres servent à autre chose de bien plus utile : retrouver la bonne liste d'ingrédients.",
  publieLe: "2026-12-12",
  modifieLe: "2026-12-12",
  minutes: 3,
  theme: "Code-barres",
  motsCles: [
    "code barre cosmétique",
    "code barre 3 quel pays",
    "code barre pays",
    "scanner code barre produit cosmétique",
    "application code barre cosmétique",
    "code barre beauty of joseon",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/code-barre-cosmetique.webp",
    alt: "Le dos d'un tube de crème : un code-barres qui commence par 3, le pictogramme du pot ouvert 12M et deux logos de recyclage.",
    largeur: 1200,
    hauteur: 900,
    credit: "Trounce, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:4_PAO_12M_2007-07-12.jpg",
  },
  blocs: [
    { type: "h2", texte: "Un code-barres qui commence par 3 veut-il dire « fabriqué en France » ?" },
    {
      type: "p",
      texte:
        "Non. Le code-barres d'un cosmétique, c'est le code EAN : 13 chiffres qui identifient un produit en caisse. Ses premiers chiffres disent quel bureau de **GS1**, l'organisme qui distribue ces codes, l'a attribué. [GS1 France le dit lui-même](https://www.gs1.fr/code-barres-gs1) : ce n'est pas forcément le pays d'origine du produit.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Ce qu'on croit",
        points: ["Un code en 3, c'est fabriqué en France.", "Un code étranger, c'est louche."],
      },
      apres: {
        titre: "Ce que dit GS1",
        points: [
          "300 à 379 : la marque a pris son code chez GS1 France.",
          "L'usine peut être ailleurs. Seule la mention « fabriqué en » le dit.",
        ],
      },
      legende: "GS1 France, page « Qu'est-ce qu'un code-barres », lue le 2026-12-12.",
    },

    { type: "h2", texte: "D'où viennent les codes-barres de nos cosmétiques ?" },
    {
      type: "p",
      texte:
        "Sur près de 480 000 produits de notre base, plus d'un sur quatre porte un code de GS1 France (300 à 379). Viennent ensuite l'Allemagne (400 à 440) et les États-Unis et le Canada (0 et 1). Une même crème peut même changer de préfixe : la Relief Sun de Beauty of Joseon a un code coréen (880), et son coffret de deux tubes un code estonien (474).",
    },
    {
      type: "barres",
      titre: "Les préfixes de notre base",
      unite: "%",
      sur: 100,
      barres: [
        { libelle: "France", valeur: 27 },
        { libelle: "Allemagne", valeur: 12.4 },
        { libelle: "États-Unis, Canada", valeur: 12 },
        { libelle: "Italie", valeur: 10.2 },
        { libelle: "Royaume-Uni", valeur: 5.5 },
        { libelle: "Espagne", valeur: 5.4 },
      ],
      legende: "Base Cosme Check, 477 075 codes à 13 chiffres, relevé du 2026-12-12.",
    },

    { type: "h2", texte: "Pourquoi scanner le code-barres plutôt que chercher le nom ?" },
    {
      type: "p",
      texte:
        "Parce qu'un même nom cache plusieurs produits. Le Cicaplast Baume de La Roche-Posay existe en B5, en B5+, avec ou sans SPF (l'indice de protection solaire). Chaque version a son code, sa liste INCI (la liste des ingrédients au dos) et sa note.",
    },
    {
      type: "barres",
      titre: "Un seul nom, trois notes",
      sur: 20,
      barres: [
        { libelle: "Cicaplast Baume B5+", valeur: 12.27 },
        { libelle: "Cicaplast Baume B5 (40 ml)", valeur: 11.54 },
        { libelle: "Cicaplast Baume B5+ SPF 50 (40 ml)", valeur: 7.69 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-12.",
    },
    {
      type: "appli",
      titre: "Le code-barres te donne la bonne liste, pas celle d'un cousin",
      points: [
        "Scanne le code-barres : l'app retrouve cette version précise du produit.",
        "La liste s'affiche ingrédient par ingrédient, chacun avec sa couleur.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "La Roche-Posay, Cicaplast Baume B5 (40 ml)",
        note: 11.54,
        lignes: [
          { nom: "Aqua", couleur: "vert" },
          { nom: "Hydrogenated Polyisobutene", couleur: "orange" },
          { nom: "Panthenol", couleur: "vert" },
          { nom: "Madecassoside", couleur: "vert" },
        ],
      },
    },

    { type: "h2", texte: "Comment s'en servir en magasin ?" },
    {
      type: "etapes",
      titre: "En rayon, en 3 gestes",
      etapes: [
        { titre: "Trouve les 13 chiffres", texte: "Sous les barres, au dos ou sous le flacon.", picto: "flacon" },
        { titre: "Scanne le code, pas le nom", texte: "Tu tombes sur la bonne version, avec sa vraie liste.", picto: "scan" },
        { titre: "Code inconnu ? Photo de la liste", texte: "La liste INCI suffit pour lire la composition.", picto: "liste" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le code-barres ne dit ni l'usine ni la qualité : il désigne une version. Pour lire ce qu'elle contient, suis nos [5 étapes pour analyser une composition](/blog/analyse-composition-cosmetique), et compare les apps dans [Yuka ou INCI Beauty](/blog/yuka-ou-inci-beauty). Vu les doublons de noms, la [crème Nivea](/blog/creme-nivea-composition) est un bon exercice.",
    },
  ],
  faq: [
    {
      question: "Code barre 3 : quel pays ?",
      reponse:
        "Un code-barres qui commence par 300 à 379 a été attribué par GS1 France. Cela veut dire que l'entreprise qui vend le produit a pris son code en France, pas que le produit y a été fabriqué. Pour connaître le lieu de fabrication, cherche la mention « fabriqué en » sur l'emballage, quand la marque l'écrit.",
    },
    {
      question: "Comment scanner le code-barres d'un produit cosmétique ?",
      reponse:
        "Ouvre une app de lecture de cosmétiques, vise les barres avec l'appareil photo et attends le bip. Cosme Check affiche alors la liste des ingrédients avec leurs couleurs et la note de la composition. Si le code n'est pas reconnu, prends en photo la liste INCI au dos : elle suffit pour lire la formule.",
    },
    {
      question: "Le code-barres Beauty of Joseon prouve-t-il qu'un produit est authentique ?",
      reponse:
        "Non. Dans notre base, 91 des 93 produits Beauty of Joseon ont un code coréen en 880. Mais deux coffrets vendus en Europe ont un code estonien en 474 : un préfixe différent n'est donc pas un signe de faux. À l'inverse, un code s'imprime facilement. Le plus sûr reste d'acheter chez un revendeur reconnu par la marque.",
    },
  ],
  notes: [
    { produit: "La Roche-Posay, Cicaplast Baume B5+", ean: "3337875816847", note: 12.27, releveeLe: "2026-12-12" },
    { produit: "La Roche-Posay, Cicaplast Baume B5 (40 ml)", ean: "3337872412998", note: 11.54, releveeLe: "2026-12-12" },
    { produit: "La Roche-Posay, Cicaplast Baume B5+ SPF 50 (40 ml)", ean: "3337875876940", note: 7.69, releveeLe: "2026-12-12" },
  ],
};

export default article;
