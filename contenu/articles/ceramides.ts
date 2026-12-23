import type { Article } from "@/contenu/articles";

/**
 * Publié le 23/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients » (`beurre-de-karite`
 * sortait de la fenêtre des dix derniers). Actualité : Biba Magazine
 * (22/12/2026) sur l'association céramides, cholestérol et acides gras.
 *
 * Volumes (Planificateur, « Obtenir le volume de recherche », 23/12/2026,
 * France, toutes les langues) : « céramide » 1 k à 10 k ; « céramides »
 * 100 à 1 k ; « crème céramide » 10 à 100 ; « cerave céramides » sans
 * volume.
 * Suggestions Google : « céramides c'est quoi », « ceramide crème visage »,
 * « céramides cheveux », « céramide bienfaits visage », « mixa ceramide
 * protect avis », « creme ceramide mixa ».
 * Premiers résultats sur « céramide crème visage c'est quoi » : Sephora,
 * Notino, Galeries Lafayette, pharmacies en ligne. Aucun ne dit où les
 * céramides sont rangés dans la liste.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives dont la liste
 * contient « CERAMIDE », relevé du 23/12/2026 : 10 509 fiches, place
 * médiane du premier céramide 20e, 196 dans les cinq premiers (1,9 %),
 * 5 681 dans la seconde moitié de la liste, 1 608 après le parfum ;
 * cholestérol dans 3 787, trio (céramide, cholestérol et un acide gras
 * libre nommé : linoléique, stéarique, palmitique, oléique, linolénique,
 * myristique, laurique ou béhénique) dans 1 600 (15,2 %), note médiane
 * 11,98 contre 12,06 pour l'ensemble.
 * Couleurs (`cosme_check.ingredients`) : CERAMIDE NP, AP, EOP, CHOLESTEROL,
 * PHYTOSPHINGOSINE, STEARIC ACID, OLEIC ACID vert ; CETEARETH-20,
 * BEHENTRIMONIUM METHOSULFATE, HYDROGENATED POLYDECENE orange ;
 * PHENOXYETHANOL jaune ; CYCLOHEXASILOXANE rouge.
 * Mixa Ceramide Protect : aucun « CERAMIDE » dans la liste, mais
 * 2-OLEAMIDO-1,3-OCTADECANEDIOL et HYDROXYPALMITOYL SPHINGANINE, deux
 * pseudo-céramides.
 * Sources : Man et al. 1993 (PubMed 8507075), Zettersten et al. 1997
 * (PubMed 9308554).
 */
const article: Article = {
  slug: "ceramides",
  titre: "Céramides : ta crème en contient sûrement, mais à quelle place ? On a lu 10 509 listes",
  titreSeo: "Céramides c'est quoi ? 10 509 listes lues",
  resume:
    "Les céramides sont les lipides qui tiennent ta peau. 10 509 produits en contiennent, souvent en 20e place. Le trio qui compte et les notes.",
  chapo:
    "Les céramides sont des lipides (des graisses) que ta peau fabrique pour retenir l'eau. Dans notre base, ++10 509 produits en contiennent, mais la moitié les range au 20e rang ou plus loin.++ Voici comment lire la liste.",
  publieLe: "2026-12-23",
  modifieLe: "2026-12-23",
  minutes: 3,
  theme: "Céramides",
  motsCles: [
    "céramide",
    "céramides",
    "céramides c'est quoi",
    "ceramide crème visage",
    "céramide bienfaits visage",
    "céramides cheveux",
    "mixa ceramide protect avis",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/ceramides.webp",
    alt: "Dans une salle de bain, une personne en peignoir fait pénétrer une crème sur son avant-bras devant le miroir.",
    largeur: 1200,
    hauteur: 800,
    credit: "Shixart1985, via Wikimedia Commons",
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Woman_applying_cream_on_her_arm_in_a_bathroom.jpg",
    position: "50% 30%",
  },
  blocs: [
    { type: "h2", texte: "Céramides, c'est quoi ?" },
    {
      type: "p",
      texte:
        "Les céramides sont des lipides, des graisses, qui collent les cellules de la couche du dessus de ta peau comme un ciment entre des briques. Ce ciment, c'est la ==barrière cutanée== : elle garde l'eau dedans. Dans une crème, on les lit dans la liste INCI, la liste officielle au dos : « Ceramide NP », « AP » ou « EOP ».",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 10509, libelle: "produits de notre base avec un céramide dans la liste" },
        { valeur: 20, libelle: "la place médiane du premier céramide dans la liste" },
        { valeur: 1.9, unite: "%", libelle: "seulement le mettent dans les cinq premiers" },
      ],
      legende: "Base Cosme Check, fiches actives dont la liste contient « Ceramide », relevé du 2026-12-23.",
    },

    { type: "h2", texte: "Pourquoi la place dans la liste compte-t-elle ?" },
    {
      type: "p",
      texte:
        "La liste va du plus dosé au moins dosé. Les céramides marchent à petite dose, mais ils marchent mieux en équipe : avec du cholestérol et des acides gras, les deux autres graisses du ciment ([Man et al., 1993](https://pubmed.ncbi.nlm.nih.gov/8507075/) ; [Zettersten et al., 1997](https://pubmed.ncbi.nlm.nih.gov/9308554/)). Ce trio complet n'est que dans 1 600 produits sur 10 509.",
    },
    {
      type: "inci",
      produit: "CeraVe, Crème hydratante visage",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Glycerin", couleur: "vert", position: 2 },
        { nom: "Niacinamide", couleur: "vert", position: 4 },
        { nom: "Ceramide NP", couleur: "vert", position: 7, note: "Le premier céramide, bien placé.", vedette: true },
        { nom: "Ceramide EOP", couleur: "vert", position: 9 },
        { nom: "Ceteareth-20", couleur: "orange", position: 12, note: "Un émulsifiant." },
        { nom: "Behentrimonium Methosulfate", couleur: "orange", position: 13, note: "Un adoucissant." },
        { nom: "Cholesterol", couleur: "vert", position: 16 },
        { nom: "Phenoxyethanol", couleur: "jaune", position: 17, note: "Un conservateur." },
      ],
      legende: "Liste de la fiche 3337875597449, base Cosme Check, couleurs de l'app, relevé du 2026-12-23.",
    },
    {
      type: "appli",
      titre: "Les céramides de ta crème, l'app te dit où ils sont",
      points: [
        "Scanne le pot : la liste s'affiche dans l'ordre, ingrédient par ingrédient.",
        "Chaque céramide a sa couleur et sa place.",
        "La note tombe en dix secondes : tu vois ce qui la fait baisser.",
      ],
      ecran: {
        produit: "CeraVe, Crème hydratante visage",
        note: 12.17,
        lignes: [
          { nom: "Ceramide NP", couleur: "vert" },
          { nom: "Cholesterol", couleur: "vert" },
          { nom: "Ceteareth-20", couleur: "orange" },
          { nom: "Behentrimonium Methosulfate", couleur: "orange" },
        ],
      },
    },

    { type: "h2", texte: "Plus de céramides, meilleure crème ?" },
    {
      type: "p",
      texte:
        "Non : les céramides sont verts, ce sont leurs voisins qui font la note. Une crème à sept céramides peut finir bien plus bas qu'une crème à un seul. Même règle que pour le [squalane](/blog/squalane).",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Dr.Jart+ Ceramidin Ultra",
        points: ["Sept céramides différents.", "Un silicone classé rouge en 4e place.", "Note : 4,27."],
      },
      apres: {
        titre: "Byoma, gel-crème hydratant",
        points: ["Un seul céramide, en 7e place.", "Le trio complet : cholestérol et acides gras.", "Aucun orange ni rouge : 16,63."],
      },
      legende: "Base Cosme Check, fiches 8809844996997 et 5060489792952, relevé du 2026-12-23.",
    },
    {
      type: "barres",
      titre: "Huit soins aux céramides, huit notes",
      sur: 20,
      barres: [
        { libelle: "Byoma, gel-crème hydratant", valeur: 16.63 },
        { libelle: "Mixa, Ceramide Protect crème", valeur: 16.56 },
        { libelle: "Eucerin, AtopiControl baume", valeur: 16.39 },
        { libelle: "CeraVe, crème hydratante visage", valeur: 12.17 },
        { libelle: "CeraVe, baume hydratant", valeur: 12.09 },
        { libelle: "Dr.Jart+, Ceramidin crème", valeur: 8.48 },
        { libelle: "Bioderma, Atoderm", valeur: 7.76 },
        { libelle: "Dr.Jart+, Ceramidin Ultra", valeur: 4.27 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-23.",
    },

    { type: "h2", texte: "Comment choisir une crème aux céramides ?" },
    {
      type: "etapes",
      titre: "En rayon, en 3 gestes",
      etapes: [
        { titre: "Cherche le mot Ceramide", texte: "Le nom sur le pot ne suffit pas : lis la liste au dos.", picto: "loupe" },
        { titre: "Repère le trio", texte: "Cholestérol et un acide gras, comme Linoleic Acid, dans la même liste.", picto: "liste" },
        { titre: "Regarde les voisins", texte: "Un silicone rouge ou trois orange pèsent plus que les céramides.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Un céramide est un bon ingrédient, pas une garantie. Pour une [peau sèche en hiver](/blog/peau-seche-visage) ou une [peau sensible](/blog/creme-peau-sensible), lis toute la liste, et compare avec notre [avis sur les crèmes CeraVe](/blog/cerave-creme-hydratante).",
    },
  ],
  faq: [
    {
      question: "Céramides c'est quoi ?",
      reponse:
        "Ce sont des lipides que la peau fabrique elle-même. Ils forment, avec le cholestérol et des acides gras, le ciment entre les cellules de la couche du dessus. Ce ciment retient l'eau. Dans une liste INCI, ils s'écrivent Ceramide NP, AP, EOP ou NS, souvent après le 20e ingrédient.",
    },
    {
      question: "Céramide bienfaits visage ?",
      reponse:
        "Une crème aux céramides aide la peau à garder son eau et limite la sensation de tiraillement, surtout en hiver. L'effet est meilleur quand le cholestérol et un acide gras sont aussi dans la liste. Une peau qui reste rouge, qui gratte ou qui pèle fort mérite l'avis d'un dermatologue ou d'un pharmacien.",
    },
    {
      question: "Céramides cheveux ?",
      reponse:
        "On en trouve dans 1 159 produits capillaires de notre base, surtout des shampooings et des masques. Ils gainent la fibre et la rendent plus douce. Attention au nom : un shampooing « ciment-céramide » peut n'en avoir aucun dans sa liste. Lis le mot Ceramide au dos, pas seulement sur l'étiquette.",
    },
    {
      question: "Mixa Ceramide Protect avis ?",
      reponse:
        "Sa crème a une bonne note dans notre base, 16,56, et sa lotion pour le corps 12,29. Le mot Ceramide n'est pas dans la liste : Mixa utilise deux pseudo-céramides, des molécules fabriquées qui imitent les céramides de la peau. C'est un choix courant, et ce n'est pas un défaut.",
    },
  ],
  notes: [
    { produit: "CeraVe, Crème hydratante visage peaux normales à sèches (52 ml)", ean: "3337875597449", note: 12.17, releveeLe: "2026-12-23" },
    { produit: "CeraVe, Baume Hydratant (454 g)", ean: "3433425349381", note: 12.09, releveeLe: "2026-12-23" },
    { produit: "Byoma, Moisturizing Gel-Cream", ean: "5060489792952", note: 16.63, releveeLe: "2026-12-23" },
    { produit: "Mixa, Crème Céramide Protection Nourrissante (400 ml)", ean: "3600551184005", note: 16.56, releveeLe: "2026-12-23" },
    { produit: "Mixa, Céramide Protect Lotion pour le Corps (400 ml)", ean: "3600551158211", note: 12.29, releveeLe: "2026-12-23" },
    { produit: "Eucerin, AtopiControl Baume (250 ml)", ean: "4005900699206", note: 16.39, releveeLe: "2026-12-23" },
    { produit: "Dr.Jart+, Ceramidin Cream (50 ml)", ean: "8809642719729", note: 8.48, releveeLe: "2026-12-23" },
    { produit: "Dr.Jart+, Ceramidin Ultra Moisturizing Cream (50 ml)", ean: "8809844996997", note: 4.27, releveeLe: "2026-12-23" },
    { produit: "Bioderma, Atoderm", ean: "3401565359201", note: 7.76, releveeLe: "2026-12-23" },
  ],
};

export default article;
