import type { Article } from "@/contenu/articles";

/**
 * Publié le 25/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz et célébrités » (`typology-avis`
 * sort de la fenêtre des dix derniers) : la crème culte d'une marque très
 * cherchée en pleine saison des cadeaux, décryptée par sa composition.
 * Aucune célébrité nommée : l'article parle du produit, pas de qui l'utilise.
 *
 * Volumes (Planificateur, « Obtenir le volume de recherche », 25/12/2026,
 * France, toutes les langues) : « charlotte tilbury magic cream »,
 * « magic cream charlotte tilbury avis », « charlotte tilbury avis »,
 * « crème charlotte tilbury », « magic cream » 100 à 1 k chacune ;
 * « charlotte tilbury magic water cream » 10 à 100. Tête « charlotte
 * tilbury » 10 k à 100 k, +900 % sur trois mois (15/12/2026).
 * Suggestions Google : « magic cream charlotte tilbury avis »,
 * « … composition », « … yuka », « … que choisir »,
 * « charlotte tilbury magic cream dupe », « … ingredients ».
 * Premiers résultats : pages de la marque et des parfumeries, aucune
 * composition lue ni comparée en français.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives de la marque,
 * relevé du 25/12/2026 : 846 produits (note médiane 8,12) ; 143 contiennent
 * du cyclopentasiloxane (médiane 2,66), 703 non (médiane 11,6). 24 fiches
 * « Magic Cream » (hors Water, Night, Body) : 3 avec la nouvelle liste
 * (ectoïne, 12,14), 20 avec le cyclopentasiloxane (8 sans filtre solaire,
 * 1,43 avec filtres), 1 Magic Cream Light (1,37).
 * Couleurs (`cosme_check.ingredients`) : AQUA, C12-15 ALKYL BENZOATE,
 * ECTOIN, SODIUM HYALURONATE, ROSA CANINA FRUIT OIL vert ; DIMETHICONE,
 * PHENOXYETHANOL jaune ; CHLORPHENESIN, POLYESTER-7, STEARETH-21, PEG-8
 * orange ; CYCLOPENTASILOXANE, HOMOSALATE, OCTOCRYLENE rouge.
 * Sources : règlement (UE) 2024/1328 (D4, D5, D6) ; nouvelle formule
 * annoncée par la marque, reprise par The Irish Times le 06/03/2026.
 */
const article: Article = {
  slug: "charlotte-tilbury-magic-cream",
  titre: "La Magic Cream sous le sapin ? Vérifie sa formule : selon le pot, sa note va de 1,43 à 12,14",
  titreSeo: "Charlotte Tilbury Magic Cream : avis, 3 notes",
  resume:
    "La Magic Cream de Charlotte Tilbury change de formule en 2026 : le silicone classé rouge est parti, sa note passe de 8 à 12,14. Comment savoir laquelle tu as ?",
  chapo:
    "La Magic Cream de Charlotte Tilbury existe en trois listes d'ingrédients, et leurs notes vont de 1,43 à 12,14. La nouvelle formule de 2026 est la meilleure : ++encore faut-il savoir laquelle est dans ton pot.++",
  publieLe: "2026-12-25",
  modifieLe: "2027-01-02",
  minutes: 3,
  theme: "Charlotte Tilbury Magic Cream",
  motsCles: [
    "charlotte tilbury magic cream",
    "magic cream charlotte tilbury avis",
    "magic cream charlotte tilbury composition",
    "charlotte tilbury avis",
    "crème charlotte tilbury",
    "charlotte tilbury magic cream dupe",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/charlotte-tilbury-magic-cream.webp",
    alt: "Un cadeau emballé dans un papier de Noël, noué d'un ruban rouge.",
    largeur: 1024,
    hauteur: 683,
    credit: "Hades2k, via Flickr",
    licence: "CC BY-SA 2.0",
    source: "https://www.flickr.com/photos/24449221@N05/6598576457",
  },
  blocs: [
    { type: "h2", texte: "La Magic Cream de Charlotte Tilbury, c'est quoi ?" },
    {
      type: "p",
      texte:
        "C'est la crème hydratante star de la maquilleuse britannique Charlotte Tilbury, sortie en 2013. Début 2026, la marque l'a reformulée, comme l'a raconté [The Irish Times](https://www.irishtimes.com/life-style/fashion/2026/03/06/why-is-charlotte-tilbury-reformulating-a-hero-product-that-is-already-a-global-phenomenon/) le 6 mars. Les anciens pots circulent encore.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 24, libelle: "fiches « Magic Cream » dans notre base" },
        { valeur: 3, libelle: "seulement ont la nouvelle liste de 2026" },
        { valeur: 846, libelle: "produits Charlotte Tilbury lus" },
      ],
      legende: "Base Cosme Check, fiches actives de la marque, relevé du 2026-12-25.",
    },

    { type: "h2", texte: "Pourquoi l'ancienne formule a-t-elle une note plus basse ?" },
    {
      type: "p",
      texte:
        "À cause d'un silicone : le ==cyclopentasiloxane==, aussi appelé D5. Il rend la crème soyeuse, mais il persiste dans l'environnement. Le [règlement (UE) 2024/1328](https://eur-lex.europa.eu/eli/reg/2024/1328/oj) le limitera à 0,1 % dans les soins sans rinçage à partir du 6 juin 2027.",
    },
    {
      type: "inci",
      produit: "Charlotte Tilbury, Magic Cream (ancienne formule)",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "C12-15 Alkyl Benzoate", couleur: "vert", position: 2 },
        { nom: "Cyclopentasiloxane", couleur: "rouge", position: 10, note: "Le silicone D5, retiré en 2026.", vedette: true },
        { nom: "Dimethicone", couleur: "jaune", position: 11 },
        { nom: "Polyester-7", couleur: "orange", position: 12 },
        { nom: "Phenoxyethanol", couleur: "jaune", position: 13, note: "Un conservateur." },
        { nom: "Chlorphenesin", couleur: "orange", position: 21, note: "Un autre conservateur." },
      ],
      legende: "Liste de la fiche 5056446602983, base Cosme Check, couleurs de l'app, relevé du 2026-12-25.",
    },
    {
      type: "comparaison",
      titre: "Deux pots, deux listes",
      avant: {
        titre: "Ancienne Magic Cream",
        points: ["Cyclopentasiloxane en 10e place.", "Chlorphénésine pour conserver.", "Note : 8."],
      },
      apres: {
        titre: "Magic Cream 2026",
        points: ["Plus de cyclopentasiloxane.", "De l'ectoïne, une molécule hydratante.", "Note : 12,14."],
      },
      legende: "Base Cosme Check, fiches 5056446602983 et 5056446656917, relevé du 2026-12-25.",
    },
    {
      type: "appli",
      titre: "Ancien ou nouveau pot ? L'app te le dit",
      points: [
        "Scanne le code-barres : la liste du pot s'affiche.",
        "Le silicone classé rouge saute aux yeux.",
        "La note tombe en dix secondes.",
      ],
      ecran: {
        produit: "Charlotte Tilbury, Magic Cream 2026",
        note: 12.14,
        lignes: [
          { nom: "Ectoin", couleur: "vert" },
          { nom: "Sodium Hyaluronate", couleur: "vert" },
          { nom: "Dimethicone", couleur: "jaune" },
          { nom: "Steareth-21", couleur: "orange" },
        ],
      },
    },

    { type: "h2", texte: "Et le reste de la gamme Magic ?" },
    {
      type: "p",
      texte:
        "La gamme va du très bon au faible. La version avec filtres solaires (SPF 15) tombe à 1,43, avec deux filtres classés rouges. Sur toute la marque, les 143 produits au cyclopentasiloxane ont une note médiane de 2,66, contre 11,6 sans.",
    },
    {
      type: "barres",
      titre: "Sept soins Magic, sept notes",
      sur: 20,
      barres: [
        { libelle: "Magic Water Cream", valeur: 16.41 },
        { libelle: "Magic Body Cream", valeur: 16.23 },
        { libelle: "Magic Cream 2026", valeur: 12.14 },
        { libelle: "Magic Serum", valeur: 8.12 },
        { libelle: "Magic Cream ancienne", valeur: 8 },
        { libelle: "Magic Night Cream", valeur: 7.91 },
        { libelle: "Magic Cream SPF 15", valeur: 1.43 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-25 (Magic Water Cream : 2027-01-02).",
    },

    { type: "h2", texte: "Comment savoir quelle Magic Cream tu as ?" },
    {
      type: "p",
      texte:
        "Le nom sur le pot est le même. Seule la liste au dos fait la différence : on t'explique comment [lire une liste INCI](/blog/liste-inci) en 30 secondes.",
    },
    {
      type: "etapes",
      titre: "Le pot en main, en 3 gestes",
      etapes: [
        { titre: "Retourne la boîte", texte: "La liste des ingrédients est au dos.", picto: "flacon" },
        { titre: "Cherche Cyclopentasiloxane", texte: "Vers la 10e place : c'est l'ancienne formule.", picto: "loupe" },
        { titre: "Cherche Ectoin", texte: "Elle est là : c'est la formule 2026.", picto: "coche" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Même nom, même pot, pas la même crème. Le réflexe vaut pour tous les cadeaux : vois ce que cachent les [coffrets beauté](/blog/coffret-beaute), et notre avis sur une autre star de Sephora, [Sol de Janeiro](/blog/sol-de-janeiro-avis).",
    },
  ],
  faq: [
    {
      question: "Magic cream charlotte tilbury avis ?",
      reponse:
        "Côté composition, la nouvelle Magic Cream de 2026 est notée 12,14 dans Cosme Check : une base hydratante classique, avec de l'ectoïne et de l'acide hyaluronique. L'ancienne formule fait 8, à cause d'un silicone classé rouge. La version SPF 15 tombe à 1,43. Vérifie la liste au dos avant de juger ton pot.",
    },
    {
      question: "Magic cream charlotte tilbury composition ?",
      reponse:
        "La formule 2026 commence par l'eau, un émollient (C12-15 Alkyl Benzoate) et un émulsifiant, puis du silicone dimethicone. On y trouve ensuite de l'avoine, du beurre de karité, de l'huile de rose musquée, de l'ectoïne et de l'acide hyaluronique. Le parfum vient des huiles, avec linalool et géraniol en fin de liste.",
    },
    {
      question: "Charlotte tilbury magic cream dupe ?",
      reponse:
        "Aucune crème n'a exactement la même liste. Pour une texture proche, cherche une crème riche avec de la glycérine, du beurre de karité et de l'acide hyaluronique dans la première moitié de la liste, sans cyclopentasiloxane. Dans la même marque, la Magic Water Cream, plus légère, est notée 16,41.",
    },
  ],
  notes: [
    { produit: "Charlotte Tilbury, Charlotte's Magic Cream, nouvelle formule", ean: "5056446656917", note: 12.14, releveeLe: "2026-12-25" },
    { produit: "Charlotte Tilbury, Crème magique de Charlotte, ancienne formule (50 ml)", ean: "5056446602983", note: 8, releveeLe: "2026-12-25" },
    { produit: "Charlotte Tilbury, Charlotte's Magic Cream avec filtres solaires (50 ml)", ean: "5060332320028", note: 1.43, releveeLe: "2026-12-25" },
    { produit: "Charlotte Tilbury, Charlotte's Magic Water Cream (15 ml)", ean: "5056446624015", note: 16.41, releveeLe: "2027-01-02" },
    { produit: "Charlotte Tilbury, Charlotte's Magic Body Cream", ean: "5056446615204", note: 16.23, releveeLe: "2026-12-25" },
    { produit: "Charlotte Tilbury, Charlotte's Magic Serum Crystal Elixir", ean: "5056446603836", note: 8.12, releveeLe: "2026-12-25" },
    { produit: "Charlotte Tilbury, Refillable Magic Night Cream (50 ml)", ean: "5060696178174", note: 7.91, releveeLe: "2026-12-25" },
  ],
};

export default article;
