import type { Article } from "@/contenu/articles";

/**
 * Publié le 24/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « Cosme Check pratique »
 * (`code-barre-cosmetique` sortait de la fenêtre des dix derniers) : un
 * mode d'emploi de la liste que l'app lit pour le lecteur.
 *
 * Volumes (Planificateur, « Obtenir le volume de recherche », 24/12/2026,
 * France, toutes les langues) : « inci » 1 k à 10 k (concurrence faible) ;
 * « liste inci » 100 à 1 k ; « inci c est quoi », « inci cosmétique »,
 * « composition cosmétique » 10 à 100 ; « lire étiquette cosmétique » et
 * « ordre des ingrédients cosmétique » sans volume.
 * Suggestions Google : « inci c'est quoi », « liste inci cosmétique »,
 * « liste inci def », « comment lire une liste inci », « inci naturel »,
 * « inci application ».
 * Premiers résultats sur « liste INCI c'est quoi comment lire » :
 * consoGlobe, Futura, Greenweez, L'info durable, Cosmébio. Des règles
 * générales, aucune liste réellement comptée.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives de la catégorie
 * `creme-hydratante` dont la liste a au moins trois ingrédients, relevé du
 * 24/12/2026 : 48 057 listes ; longueur médiane 26 ; 83,6 % commencent par
 * l'eau (AQUA, WATER, EAU) ; 73,2 % contiennent PARFUM ou FRAGRANCE, à la
 * 15e place (médiane) ; notes médianes 11,87 avec parfum, 12,53 sans.
 * Crèmes dont le nom annonce l'ingrédient, et qui le rangent après le
 * parfum : argan 22,4 % (150 sur 671), acide hyaluronique 14,6 % (234 sur
 * 1 604), karité 13,2 % (151 sur 1 141), aloe vera 12,0 % (213 sur 1 774).
 * Couleurs (`cosme_check.ingredients`) : AQUA, GLYCERIN, SODIUM
 * HYALURONATE, CETEARYL OLIVATE vert ; DIMETHICONE, PHENOXYETHANOL,
 * PARFUM, CI 42090 jaune ; C13-14 ISOPARAFFIN, CHLORPHENESIN, LAURETH-7,
 * C12-14 PARETH-12 orange.
 * Source : règlement (CE) n° 1223/2009, article 19.
 */
const article: Article = {
  slug: "liste-inci",
  titre: "Une crème « à l'argan » sur cinq le range après le parfum : lis la liste INCI de ta crème en 30 secondes",
  titreSeo: "Liste INCI : comment la lire en 30 secondes",
  resume:
    "La liste INCI, c'est la composition officielle au dos d'un cosmétique, du plus dosé au moins dosé. 48 057 crèmes lues : la règle du parfum, et 3 gestes.",
  chapo:
    "La liste INCI, c'est la composition officielle écrite au dos de chaque cosmétique, du plus dosé au moins dosé. On en a lu 48 057 : ++le parfum est le meilleur repère pour savoir ce qui compte vraiment.++",
  publieLe: "2026-12-24",
  modifieLe: "2026-12-24",
  minutes: 3,
  theme: "Liste INCI",
  motsCles: [
    "inci",
    "liste inci",
    "inci c'est quoi",
    "comment lire une liste inci",
    "liste inci cosmétique",
    "inci naturel",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/liste-inci.webp",
    alt: "Gros plan sur la liste des ingrédients imprimée au dos d'un après-shampooing : Aqua, Cetearyl Alcohol, Glycerin, Parfum.",
    largeur: 1200,
    hauteur: 645,
    credit: "AnginaKup, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:INCI_Conditioner.jpg",
  },
  blocs: [
    { type: "h2", texte: "INCI, c'est quoi ?" },
    {
      type: "p",
      texte:
        "L'INCI, c'est le nom international des ingrédients cosmétiques : le même mot partout en Europe, en anglais ou en latin pour les plantes. La liste est obligatoire sur chaque produit, d'après l'article 19 du [règlement (CE) n° 1223/2009](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32009R1223), en vigueur depuis 2013.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 48057, libelle: "listes de crèmes hydratantes lues dans notre base" },
        { valeur: 26, libelle: "ingrédients dans une liste, en médiane" },
        { valeur: 83.6, unite: "%", libelle: "commencent par l'eau, Aqua" },
      ],
      legende: "Base Cosme Check, fiches actives « crème hydratante », relevé du 2026-12-24.",
    },

    { type: "h2", texte: "Dans quel ordre se lit la liste ?" },
    {
      type: "p",
      texte:
        "Du plus dosé au moins dosé. Une exception : sous ==1 % du produit==, les ingrédients peuvent être écrits dans n'importe quel ordre. Le parfum, présent dans 73,2 % des crèmes, est en général dosé sous ce seuil. Il sert donc de repère : ce qui vient après est en petite quantité.",
    },
    {
      type: "inci",
      produit: "Neutrogena, Hydro Boost Gel-crème",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Dimethicone", couleur: "jaune", position: 2, note: "Un silicone, juste après l'eau." },
        { nom: "Glycerin", couleur: "vert", position: 3 },
        { nom: "C13-14 Isoparaffin", couleur: "orange", position: 10 },
        { nom: "Chlorphenesin", couleur: "orange", position: 12, note: "Un conservateur." },
        { nom: "Laureth-7", couleur: "orange", position: 14 },
        { nom: "Sodium Hyaluronate", couleur: "vert", position: 15, note: "L'acide hyaluronique du nom, en 15e place.", vedette: true },
        { nom: "Parfum", couleur: "jaune", position: 17, note: "Le repère : la suite est à petite dose." },
        { nom: "CI 42090", couleur: "jaune", position: 20, note: "Un colorant bleu, placé en fin." },
      ],
      legende: "Liste de la fiche 0062600963215, base Cosme Check, couleurs de l'app, relevé du 2026-12-24.",
    },
    {
      type: "appli",
      titre: "La liste au dos, l'app la lit pour toi",
      points: [
        "Scanne le code-barres : la liste s'affiche dans l'ordre.",
        "Chaque ingrédient a sa couleur, du vert au rouge.",
        "La note de la composition tombe en dix secondes.",
      ],
      ecran: {
        produit: "Neutrogena, Hydro Boost Gel-crème",
        note: 7.15,
        lignes: [
          { nom: "Sodium Hyaluronate", couleur: "vert" },
          { nom: "Dimethicone", couleur: "jaune" },
          { nom: "Chlorphenesin", couleur: "orange" },
          { nom: "Laureth-7", couleur: "orange" },
        ],
      },
    },

    { type: "h2", texte: "Le nom sur le pot dit-il ce qu'il y a dedans ?" },
    {
      type: "p",
      texte:
        "Pas toujours. L'ingrédient du nom est presque toujours dans la liste, mais parfois tout au fond. Même constat pour les [céramides](/blog/ceramides), des graisses qui retiennent l'eau de la peau : souvent en 20e place.",
    },
    {
      type: "barres",
      titre: "Crèmes qui rangent l'ingrédient du nom après le parfum",
      unite: "%",
      sur: 100,
      barres: [
        { libelle: "« Argan » dans le nom", valeur: 22.4 },
        { libelle: "« Acide hyaluronique »", valeur: 14.6 },
        { libelle: "« Karité »", valeur: 13.2 },
        { libelle: "« Aloe vera »", valeur: 12 },
      ],
      legende: "Base Cosme Check, crèmes hydratantes dont le nom annonce l'ingrédient, relevé du 2026-12-24.",
    },
    {
      type: "comparaison",
      titre: "Même marque, deux listes",
      avant: {
        titre: "Hydro Boost Gel-crème",
        points: ["Acide hyaluronique en 15e place.", "Parfum et quatre ingrédients orange.", "Note : 7,15."],
      },
      apres: {
        titre: "Hydro Boost Water Gel sans parfum",
        points: ["Acide hyaluronique en 6e place.", "Un seul ingrédient orange.", "Note : 16,38."],
      },
      legende: "Base Cosme Check, fiches 0062600963215 et 0070501064825, relevé du 2026-12-24.",
    },

    { type: "h2", texte: "Comment lire une liste INCI en magasin ?" },
    {
      type: "etapes",
      titre: "Au dos du pot, en 3 gestes",
      etapes: [
        { titre: "Lis les 5 premiers", texte: "Ils font l'essentiel du produit.", picto: "liste" },
        { titre: "Trouve le parfum", texte: "Ce qui le suit est à petite dose.", picto: "loupe" },
        { titre: "Cherche l'ingrédient promis", texte: "Avant le parfum, il compte. Après, il est à petite dose.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le devant du pot vend, le dos informe. Pour aller plus loin, vois comment [analyser une composition](/blog/analyse-composition-cosmetique) et ce que dit vraiment le [code-barres](/blog/code-barre-cosmetique).",
    },
  ],
  faq: [
    {
      question: "Inci c'est quoi ?",
      reponse:
        "INCI veut dire International Nomenclature of Cosmetic Ingredients, la nomenclature internationale des ingrédients cosmétiques. C'est le nom officiel de chaque ingrédient, le même dans toute l'Europe. La liste INCI est obligatoire au dos de chaque cosmétique vendu dans l'Union européenne, précédée du mot « Ingredients ».",
    },
    {
      question: "Comment lire une liste INCI ?",
      reponse:
        "On la lit de haut en bas : le premier ingrédient est le plus dosé, souvent l'eau. Sous 1 % du produit, l'ordre devient libre. Le parfum sert de repère, car il est en général sous ce seuil. Les colorants, écrits CI suivi de cinq chiffres, peuvent être placés à la fin.",
    },
    {
      question: "Inci naturel ?",
      reponse:
        "La liste INCI ne dit pas si un ingrédient est naturel. Elle donne son nom, en latin pour les plantes, comme Butyrospermum Parkii pour le karité. Une plante peut être transformée, et un ingrédient de synthèse peut être très bien toléré. Pour le naturel, il faut regarder un label, pas la liste.",
    },
    {
      question: "Inci application ?",
      reponse:
        "Plusieurs applications lisent la liste INCI pour toi : Cosme Check, INCI Beauty ou Yuka. Elles ne notent pas de la même façon, on les a comparées dans [notre article sur Yuka et INCI Beauty](/blog/yuka-ou-inci-beauty). Avec Cosme Check, tu scannes le code-barres et tu vois chaque ingrédient en couleur.",
    },
  ],
  notes: [
    { produit: "Neutrogena, Hydro Boost Gel-crème (47 ml)", ean: "0062600963215", note: 7.15, releveeLe: "2026-12-24" },
    { produit: "Neutrogena, Hydro Boost Water Gel sans parfum (50 ml)", ean: "0070501064825", note: 16.38, releveeLe: "2026-12-24" },
  ],
};

export default article;
