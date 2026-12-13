import type { Article } from "@/contenu/articles";

/**
 * Publié le 13/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz » (`creme-de-change-visage` sortait
 * de la fenêtre des dix derniers) : la marque dont la recherche a bondi de
 * +900 % sur trois mois, décryptée par la composition (méthode des grandes
 * marques, `LECONS.md` : la marque est dans la requête visée).
 *
 * Volumes (Planificateur, « Trouver de nouveaux mots clés », 13/12/2026,
 * France, French) : « typology » 100 k à 1 M (+900 % sur trois mois),
 * « typology avis » 10 k à 100 k (+900 %), « typology avis dermatologue »,
 * « sérum typology » (+900 %), « sérum teinté typology », « typology
 * sephora » 1 k à 10 k ; « typology crème solaire », « typology creme »,
 * « typology vitamine c » 100 à 1 k ; « crème solaire minérale » 1 k à 10 k.
 * Premiers résultats sur « typology avis » : Trustpilot, Custplace, la liste
 * de Que Choisir, deux blogs ; aucun ne lit toute la gamme.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 13/12/2026. Typology : 276 fiches, note médiane 16,3 ; 214 à 15 ou plus ;
 * 24 à 20 (huiles végétales pures) ; aucun ingrédient rouge ; parfum dans 2.
 * Treize produits solaires : onze entre 7,6 et 8,13 (filtres UV de synthèse
 * classés orange), le stick à 12,31, le sérum à l'oxyde de zinc à 16,55. Hors
 * solaires : 263 fiches, médiane 16,3. Rubrique « creme-solaire » de la base :
 * 14 961 fiches, médiane 7,2 ; 1 043 à filtres minéraux seuls (oxyde de zinc,
 * dioxyde de titane), médiane 16,47 ; 12 402 avec au moins un filtre de
 * synthèse courant, médiane 4,24. Couleurs (`cosme_check.ingredients`) :
 * DIETHYLAMINO HYDROXYBENZOYL HEXYL BENZOATE, ETHYLHEXYL TRIAZONE,
 * BIS-ETHYLHEXYLOXYPHENOL METHOXYPHENYL TRIAZINE, PHENYLBENZIMIDAZOLE
 * SULFONIC ACID orange ; TITANIUM DIOXIDE, ZINC OXIDE, O-CYMEN-5-OL jaune ;
 * AQUA, PROPANEDIOL DICAPRYLATE, SODIUM HYALURONATE, GLYCERIN vert.
 */
const article: Article = {
  slug: "typology-avis",
  titre: "Tu aimes Typology ? On a lu ses 276 produits : un seul rayon fait plonger la note",
  titreSeo: "Typology avis : 276 produits notés",
  resume:
    "Typology : 276 produits lus, note médiane 16,3 et aucun ingrédient rouge. Seules ses crèmes solaires tombent autour de 8. On t'explique pourquoi.",
  chapo:
    "Typology tient ses promesses sur la composition : ++note médiane 16,3 sur ses 276 produits, aucun ingrédient rouge++. Une seule exception, et elle surprend : ses crèmes solaires, autour de 8. Voici pourquoi, et ce que ça change pour toi.",
  publieLe: "2026-12-13",
  modifieLe: "2026-12-13",
  minutes: 3,
  theme: "Typology",
  motsCles: [
    "typology avis",
    "typology",
    "typology composition",
    "sérum typology",
    "typology crème solaire",
    "sérum teinté typology",
    "typology avis dermatologue",
    "crème solaire minérale",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/typology-avis.webp",
    alt: "Trois flacons compte-gouttes en verre ambré avec une étiquette vierge, sur un fond blanc.",
    largeur: 1024,
    hauteur: 683,
    credit: "Auteur inconnu, via rawpixel",
    licence: "CC0",
    source: "https://www.rawpixel.com/image/11515788/bottles-beard-oil-blank-label",
  },
  blocs: [
    { type: "h2", texte: "Typology, c'est une bonne marque ?" },
    {
      type: "p",
      texte:
        "Côté composition, oui. Typology, c'est la marque parisienne aux flacons sobres et aux listes courtes (« crème à 9 ingrédients »). On a lu les 276 fiches de notre base : presque toutes passent au vert.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 276, libelle: "produits Typology lus dans notre base" },
        { valeur: 16.3, libelle: "leur note médiane : la moitié fait mieux" },
        { valeur: 0, libelle: "ingrédient classé rouge, sur toute la gamme" },
      ],
      legende: "Base Cosme Check, fiches Typology actives, relevé du 2026-12-13.",
    },

    { type: "h2", texte: "Pourquoi la crème solaire Typology a-t-elle une note plus basse ?" },
    {
      type: "p",
      texte:
        "À cause de ses filtres UV, les ingrédients qui arrêtent les rayons du soleil. Les filtres de synthèse sont classés orange dans l'app. Ils sont pourtant autorisés et dosés au maximum par l'annexe VI du [règlement (CE) 1223/2009](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32009R1223), mis à jour en 2022.",
    },
    {
      type: "inci",
      produit: "Typology, Crème Solaire Visage SPF 50 à l'Acide Hyaluronique",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Propanediol Dicaprylate", couleur: "vert", position: 2 },
        { nom: "Diethylamino Hydroxybenzoyl Hexyl Benzoate", couleur: "orange", position: 3, note: "Un filtre UV de synthèse, en troisième place.", vedette: true },
        { nom: "Ethylhexyl Triazone", couleur: "orange", position: 5 },
        { nom: "Titanium Dioxide", couleur: "jaune", position: 6 },
        { nom: "Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine", couleur: "orange", position: 7 },
        { nom: "Phenylbenzimidazole Sulfonic Acid", couleur: "orange", position: 11 },
      ],
      legende: "Liste de la fiche Crème Solaire Visage SPF 50 à l'Acide Hyaluronique, couleurs de la base Cosme Check, relevé du 2026-12-13.",
    },
    {
      type: "barres",
      titre: "Six produits Typology, six notes",
      sur: 20,
      barres: [
        { libelle: "Huile de figue de Barbarie bio", valeur: 20 },
        { libelle: "Sérum acide hyaluronique 4 % + B5", valeur: 16.62 },
        { libelle: "Sérum protecteur SPF 30 au zinc", valeur: 16.55 },
        { libelle: "Crème visage à 9 ingrédients", valeur: 16.25 },
        { libelle: "Eau micellaire à 7 ingrédients", valeur: 11.23 },
        { libelle: "Crème solaire visage SPF 50", valeur: 8.13 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-13.",
    },
    {
      type: "appli",
      titre: "Ton flacon Typology, l'app le lit pour toi",
      points: [
        "Scanne le code-barres : la liste s'affiche, ingrédient par ingrédient.",
        "Les filtres UV ressortent en orange, le reste en vert.",
        "La note tombe en quelques secondes, avant de passer en caisse.",
      ],
      ecran: {
        produit: "Typology, Crème Solaire Visage SPF 50",
        note: 8.13,
        lignes: [
          { nom: "Aqua", couleur: "vert" },
          { nom: "Ethylhexyl Triazone", couleur: "orange" },
          { nom: "Titanium Dioxide", couleur: "jaune" },
        ],
      },
    },

    { type: "h2", texte: "Faut-il préférer une crème solaire minérale ?" },
    {
      type: "p",
      texte:
        "Pour la note, oui : sur 14 961 crèmes solaires de la base, les filtres minéraux font bien mieux. Mais la meilleure crème solaire reste celle qu'on met, en quantité. Relis nos [7 erreurs avec le SPF 50](/blog/spf-50-visage-7-erreurs).",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Filtres de synthèse",
        points: ["12 402 crèmes solaires.", "Note médiane 4,24.", "Texture fine, sans trace blanche."],
      },
      apres: {
        titre: "Filtres minéraux seuls",
        points: ["1 043 crèmes solaires.", "Note médiane 16,47.", "Oxyde de zinc ou dioxyde de titane, parfois un voile blanc."],
      },
      legende: "Base Cosme Check, rubrique crème solaire, fiches actives, relevé du 2026-12-13.",
    },
    {
      type: "etapes",
      titre: "Choisir son Typology, en 3 gestes",
      etapes: [
        { titre: "Retourne le flacon", texte: "La liste INCI, celle des ingrédients, est au dos.", picto: "flacon" },
        { titre: "Cherche les filtres", texte: "Zinc Oxide seul : filtre minéral. Des noms en « triazone » ou « triazine » : synthèse.", picto: "loupe" },
        { titre: "Un doute ? Scanne-le", texte: "La note s'affiche en quelques secondes.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Chez Typology, presque tout est vert. Pour aller plus loin : le [squalane](/blog/squalane), l'[acide hyaluronique](/blog/acide-hyaluronique) et comment [lire le code-barres](/blog/code-barre-cosmetique) de ton flacon.",
    },
  ],
  faq: [
    {
      question: "Typology est-elle une bonne marque ?",
      reponse:
        "Côté composition, oui. Sur les 276 produits Typology de notre base, la note médiane est 16,3, 214 dépassent 15 et aucun ne contient d'ingrédient classé rouge. Les seules notes basses sont celles des crèmes solaires à filtres de synthèse. Une bonne composition ne dit rien de ta peau : teste un nouveau soin sur une petite zone.",
    },
    {
      question: "Typology crème solaire : pourquoi une note plus basse ?",
      reponse:
        "Parce que ses filtres UV de synthèse sont classés orange dans l'app, et qu'ils arrivent haut dans la liste. Onze produits solaires Typology ont entre 7,6 et 8,13. Ces filtres sont autorisés en Europe. Le sérum protecteur SPF 30 de la marque, à l'oxyde de zinc, a 16,55.",
    },
    {
      question: "Que vaut le sérum teinté Typology ?",
      reponse:
        "Côté composition, il est bien noté : 16,2 dans notre base pour la teinte Type 2 Clair, sans ingrédient rouge ni orange. Il ne remplace pas une crème solaire : s'il n'affiche pas de SPF, ajoute ta protection le matin. Scanne ta teinte pour voir sa liste.",
    },
  ],
  notes: [
    { produit: "Typology, Huile Végétale de Figue de Barbarie Bio", ean: "3665467004922", note: 20, releveeLe: "2026-12-13" },
    { produit: "Typology, Sérum Hydratant Acide Hyaluronique Multi-moléculaire 4 % + B5 2 %", ean: "3665467011067", note: 16.62, releveeLe: "2026-12-13" },
    { produit: "Typology, Sérum Protecteur Urbain SPF 30 Resvératrol 1 % + Polysaccharides", ean: "3665467008128", note: 16.55, releveeLe: "2026-12-13" },
    { produit: "Typology, Crème Visage à 9 Ingrédients", ean: "3665467010978", note: 16.25, releveeLe: "2026-12-13" },
    { produit: "Typology, Sérum Teinté Type 2 Clair T10", ean: "3665467006834", note: 16.2, releveeLe: "2026-12-13" },
    { produit: "Typology, Eau Micellaire à 7 Ingrédients D11", ean: "3665467009477", note: 11.23, releveeLe: "2026-12-13" },
    { produit: "Typology, Crème Solaire Visage SPF 50 à l'Acide Hyaluronique", ean: "3665467008111", note: 8.13, releveeLe: "2026-12-13" },
  ],
};

export default article;
