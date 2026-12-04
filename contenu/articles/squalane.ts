import type { Article } from "@/contenu/articles";

/**
 * Publié le 04/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients » (`acide-azelaique`
 * sortait de la fenêtre des dix derniers).
 *
 * Volumes (Planificateur, 22/11/2026, moins de 60 jours : non remesuré) :
 * « squalane » 1 k à 10 k. Suggestions Google du jour : « squalane
 * végétal », « squalane the ordinary », « squalane d'olive », « squalane ou
 * acide hyaluronique », « squalane danger », « squalane bienfaits visage »,
 * « squalane végétal c est quoi ». Premiers résultats : Aroma-Zone, Notino,
 * Typology, COSMILE, aucun ne lit les listes de produits notés.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives dont la liste
 * contient SQUALANE, relevé du 04/12/2026 : 22 236 fiches, note médiane
 * 12,08, 9e place médiane dans la liste. 3 854 fonds de teint et poudres.
 * Au moins un ingrédient rouge dans 3 090 (14 %), médiane 7,48 contre 12,23
 * sans ; BHT dans 1 349, médiane 7,62. Couleurs (`cosme_check.ingredients`) :
 * SQUALANE, CAPRYLIC/CAPRIC TRIGLYCERIDE, SIMMONDSIA CHINENSIS SEED OIL,
 * HYDROXYPINACOLONE RETINOATE vert ; SQUALENE, RETINOL jaune ; BHT rouge.
 * Requin : BLOOM, rapporté par Premium Beauty News (31/03/2015) ; origines :
 * COSMILE Europe.
 */
const article: Article = {
  slug: "squalane",
  titre: "Squalane : requin ou olive ? Ton étiquette ne le dit pas, alors on a lu 22 236 listes",
  titreSeo: "Squalane : c'est quoi, requin ou olive ?",
  resume:
    "Le squalane est une huile douce, proche de ta peau, présente dans 22 236 produits de notre base. Requin ou olive, et pourquoi ce n'est pas lui qui fait la note.",
  chapo:
    "Le squalane est une huile légère qui adoucit la peau sans la graisser. ++Il peut venir de l'olive, de la canne à sucre ou du foie de requin, et la liste écrit le même mot.++ On a lu 22 236 compositions pour voir ce qui compte vraiment.",
  publieLe: "2026-12-04",
  modifieLe: "2026-12-04",
  minutes: 3,
  theme: "Squalane",
  motsCles: [
    "squalane",
    "squalane c'est quoi",
    "squalane végétal",
    "squalane d'olive",
    "squalane requin",
    "squalane the ordinary",
    "squalane danger",
    "squalane ou acide hyaluronique",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/squalane.webp",
    alt: "Un petit flacon de verre en forme de goutte, rempli d'huile d'olive dorée, suspendu près d'une fenêtre.",
    largeur: 1024,
    hauteur: 768,
    credit: "Smabs Sputzer (1956-2017), via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/10413717@N08/6825479819",
  },
  blocs: [
    { type: "h2", texte: "Le squalane, c'est quoi ?" },
    {
      type: "p",
      texte:
        "Le squalane est un émollient, c'est-à-dire une huile qui assouplit et adoucit la peau. Ta peau fabrique déjà sa cousine, le squalène, dans son sébum ; le squalane en est la version stabilisée, qui ne rancit pas ([COSMILE Europe](https://cosmileeurope.eu/fr/inci/ingredient/15418/squalane/)).",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 22236, libelle: "produits de notre base en contiennent" },
        { valeur: 3854, libelle: "sont des fonds de teint ou des poudres" },
        { valeur: 14, unite: "%", libelle: "y ajoutent un ingrédient classé rouge", couleur: "rouge" },
      ],
      legende: "Base Cosme Check, fiches actives dont la liste contient Squalane, relevé du 2026-12-04.",
    },

    { type: "h2", texte: "Le squalane fait-il la note de ta crème ?" },
    {
      type: "p",
      texte:
        "Non. Le squalane est classé vert, et le flacon qui n'en contient que lui obtient 20. Ce qui fait chuter une note est autour : avec un ingrédient rouge, la note médiane tombe à 7,48, contre 12,23 sans.",
    },
    {
      type: "barres",
      titre: "Du squalane dans chacun, sept notes",
      sur: 20,
      barres: [
        { libelle: "The Ordinary, 100% Squalane", valeur: 20 },
        { libelle: "The Inkey List, Squalane", valeur: 20 },
        { libelle: "Nuxe, Rêve de Miel Super Baume", valeur: 16.76 },
        { libelle: "Caudalie, Vinosource Crème SOS", valeur: 16.4 },
        { libelle: "Typology, Gommage au squalane d'olive", valeur: 16.2 },
        { libelle: "The Ordinary, Squalane Cleanser", valeur: 12.03 },
        { libelle: "La Roche-Posay, Toleriane Ultra Fluide", valeur: 7.19 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-04.",
    },
    {
      type: "inci",
      produit: "The Ordinary, Retinol 0.5% in Squalane",
      ingredients: [
        { nom: "Squalane", couleur: "vert", position: 1, note: "La base du sérum." },
        { nom: "Caprylic/Capric Triglyceride", couleur: "vert", position: 2 },
        { nom: "Simmondsia Chinensis Seed Oil", couleur: "vert", position: 3, note: "L'huile de jojoba." },
        { nom: "Retinol", couleur: "jaune", position: 4 },
        { nom: "BHT", couleur: "rouge", position: 8, note: "Un conservateur classé rouge.", vedette: true },
      ],
      legende: "Liste de la fiche The Ordinary Retinol 0.5% in Squalane, couleurs de la base Cosme Check, relevé du 2026-12-04.",
    },
    {
      type: "appli",
      titre: "Le squalane est vert, l'app te montre ses voisins",
      points: [
        "Scanne le flacon : la liste s'affiche, ingrédient par ingrédient.",
        "Squalane en vert, conservateur à éviter en rouge.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "The Ordinary, Retinol 0.5% in Squalane",
        note: 12.17,
        lignes: [
          { nom: "Squalane", couleur: "vert" },
          { nom: "Simmondsia Chinensis Seed Oil", couleur: "vert" },
          { nom: "Retinol", couleur: "jaune" },
          { nom: "BHT", couleur: "rouge" },
        ],
      },
    },

    { type: "h2", texte: "Squalane de requin ou d'olive : comment savoir ?" },
    {
      type: "p",
      texte:
        "Sur la liste, impossible : le nom INCI, celui de la liste d'ingrédients, reste « Squalane ». L'association BLOOM a fait tester des crèmes hydratantes : l'Europe était passée presque toute au végétal, l'Asie beaucoup moins ([Premium Beauty News, 2015](https://www.premiumbeautynews.com/en/shark-squalene-in-moisturizers,7993)).",
    },
    {
      type: "comparaison",
      avant: { titre: "Crèmes vendues en Asie", points: ["8 sur 15 contenaient du squalène de requin."] },
      apres: { titre: "Crèmes vendues en Europe", points: ["3 sur 32 seulement.", "Le marché européen était passé surtout au végétal."] },
      legende: "Tests de l'association BLOOM, rapportés par Premium Beauty News le 31 mars 2015.",
    },

    { type: "h2", texte: "Comment choisir un produit au squalane ?" },
    {
      type: "etapes",
      titre: "En rayon, en 3 gestes",
      etapes: [
        { titre: "Lis la boîte", texte: "« Végétal », « d'olive » ou « de canne à sucre » : l'origine est dite.", picto: "flacon" },
        { titre: "Regarde ses voisins", texte: "BHT, parfum : c'est eux qui pèsent sur la note.", picto: "loupe" },
        { titre: "Un doute ? Scanne-le", texte: "La liste en couleurs s'affiche en dix secondes.", picto: "scan" },
      ],
    },
    {
      type: "p",
      texte:
        "Le squalane accompagne souvent le [rétinol](/blog/retinol) ou le [bakuchiol](/blog/bakuchiol). Peau qui marque vite ? Lis [ce que veut dire « comédogène »](/blog/comedogene), avant d'en mettre tous les soirs.",
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le squalane est une huile douce et bien tolérée. Choisis-le végétal, et juge ton produit sur toute sa liste, pas sur ce seul mot. Même logique que pour la [lanoline](/blog/lanoline).",
    },
  ],
  faq: [
    {
      question: "Squalane ou acide hyaluronique : lequel choisir ?",
      reponse:
        "Ils ne font pas la même chose. L'acide hyaluronique attire l'eau dans la peau ; le squalane, une huile, l'empêche de repartir. Les deux vont très bien ensemble : l'acide hyaluronique d'abord, sur peau humide, puis quelques gouttes de squalane ou une crème qui en contient.",
    },
    {
      question: "Squalane danger : faut-il s'en méfier ?",
      reponse:
        "Non : le squalane est classé vert dans notre base, et le flacon pur obtient 20. Il est stable et convient à la plupart des peaux. Ce qui compte, c'est le reste de la liste : sur 22 236 produits, 14 % ajoutent un ingrédient classé rouge, souvent un conservateur comme le BHT.",
    },
    {
      question: "Squalane végétal, c'est quoi ?",
      reponse:
        "C'est du squalane tiré d'une plante : surtout l'olive, mais aussi la canne à sucre. Il a la même molécule et le même nom dans la liste que celui du foie de requin. Seule la boîte peut te dire l'origine : cherche « végétal », « d'olive » ou « de canne à sucre ».",
    },
  ],
  notes: [
    { produit: "The Ordinary, 100% Squalane Dérivé de Plantes (30 ml)", ean: "0769915195590", note: 20, releveeLe: "2026-12-04" },
    { produit: "The Inkey List, Squalane Huile (30 ml)", ean: "5060422295106", note: 20, releveeLe: "2026-12-04" },
    { produit: "Nuxe, Rêve de Miel Super Baume Réparateur (40 ml)", ean: "3264680012532", note: 16.76, releveeLe: "2026-12-04" },
    { produit: "Caudalie, Vinosource Crème SOS Hydratation Intense (50 ml)", ean: "3522930002598", note: 16.4, releveeLe: "2026-12-04" },
    { produit: "Typology, Gommage Visage Régénérant au Squalane d'Olive", ean: "3665467004908", note: 16.2, releveeLe: "2026-12-04" },
    { produit: "The Ordinary, Squalane Cleanser (240 ml)", ean: "0769915234213", note: 12.03, releveeLe: "2026-12-04" },
    { produit: "La Roche-Posay, Toleriane Ultra Fluide (40 ml)", ean: "3337872414091", note: 7.19, releveeLe: "2026-12-04" },
    { produit: "The Ordinary, Retinol 0.5% in Squalane (30 ml)", ean: "0769915194012", note: 12.17, releveeLe: "2026-12-04" },
  ],
};

export default article;
