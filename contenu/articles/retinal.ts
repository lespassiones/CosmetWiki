import type { Article } from "@/contenu/articles";

/**
 * Publié le 02/01/2027 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients et compositions »
 * (`ceramides` sortait de la fenêtre des dix derniers), rubrique Ingrédients.
 *
 * Demande : buzz de moins de 72 h sur la crème Retinal Shot de Celimax,
 * virale sur TikTok (Paris Match, 01/01/2027 ; Paris Select Book). Le produit
 * n'est pas dans la base : l'article porte sur l'ingrédient (leçon des buzz
 * d'ingrédient, `volufiline`, `pdrn`). Volumes (Planificateur, France, toutes
 * les langues, 02/01/2027) : « retinal » 10 k à 100 k ; « celimax retinal »
 * 1 k à 10 k ; « rétinal », « retinal ou retinol », « retinaldehyde »,
 * « serum retinal » 100 à 1 k ; « creme retinal » 100 à 1 k, +900 % sur trois
 * mois et sur un an. Suggestions Google du 02/01/2027 : « rétinal ou
 * rétinol », « rétinal pharmacie », « rétinal the ordinary », « retinal
 * enceinte », « retinal c est quoi ». Premiers résultats : Aroma-Zone,
 * boutiques K-beauty, Elle Belgique ; aucune page ne lit de listes.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives dont la liste
 * contient RETINAL, relevé du 02/01/2027 : 404 fiches, note médiane 12,24,
 * place médiane 19e (sur 38 ingrédients en médiane) ; 152 avec « rétinal »
 * dans le nom ; 49 avec « rétinol » dans le nom, dont 12 sans RETINOL dans la
 * liste ; 101 rangées en soins « jour ». Couleurs (`cosme_check.ingredients`) :
 * RETINAL vert, RETINOL jaune, BHT rouge, CLIMBAZOLE rouge, NIACINAMIDE vert,
 * SQUALANE vert, CI 17200 jaune.
 *
 * Réglementation : le règlement (UE) 2024/996 plafonne le rétinol, l'acétate
 * de rétinyle et le palmitate de rétinyle (CAS 68-26-8, 127-47-9, 79-81-2) ;
 * le rétinal (CAS 116-31-4) n'y figure pas.
 */
const article: Article = {
  slug: "retinal",
  titre: "Rétinal ou rétinol ? On a lu 404 listes, et la loi n'en plafonne qu'un",
  titreSeo: "Rétinal ou rétinol : différence et 404 listes",
  resume:
    "Le rétinal est une forme de vitamine A, une étape plus près de la forme active que le rétinol. 404 produits en contiennent dans Cosme Check.",
  chapo:
    "Le rétinal, c'est de la vitamine A, une étape plus loin que le rétinol sur le chemin de la forme qui agit. La crème au rétinal de Celimax affole TikTok, alors on a lu les 404 listes de notre base. ++Surprise : la règle européenne qui plafonne le rétinol ne dit rien du rétinal.++",
  publieLe: "2027-01-02",
  modifieLe: "2027-01-02",
  minutes: 3,
  theme: "Rétinal",
  motsCles: [
    "rétinal",
    "retinal",
    "rétinal ou rétinol",
    "rétinaldéhyde",
    "serum retinal",
    "creme retinal",
    "celimax retinal",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/retinal.webp",
    alt: "Une personne en peignoir applique un soin sur son visage devant le miroir de la salle de bain, des patchs sous les yeux.",
    largeur: 1200,
    hauteur: 800,
    credit: "Shixart1985, via Wikimedia Commons",
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Woman_applies_skincare_product_in_bathroom.jpg",
    position: "50% 25%",
  },
  blocs: [
    { type: "h2", texte: "C'est quoi, le rétinal ?" },
    {
      type: "p",
      texte:
        "Le rétinal, ou rétinaldéhyde, est une forme de vitamine A. Dans la peau, il devient en une seule étape de l'acide rétinoïque, la forme qui agit ([Saurat et al., 1994](https://pubmed.ncbi.nlm.nih.gov/7798613/)). La crème Retinal Shot de Celimax, qui tourne sur TikTok ([Paris Select Book](https://www.parisselectbook.com/?p=241594)), n'est pas encore dans notre base. Ses 404 cousines, si.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 404, libelle: "produits de notre base contiennent du rétinal" },
        { valeur: 152, libelle: "l'annoncent dans leur nom" },
        { valeur: 12, libelle: "s'appellent « rétinol » mais ne contiennent que du rétinal" },
      ],
      legende: "Base Cosme Check, fiches actives dont la liste INCI contient RETINAL, relevé du 2027-01-02.",
    },

    { type: "h2", texte: "Rétinal ou rétinol : quelle différence ?" },
    {
      type: "p",
      texte:
        "Le [rétinol](/blog/retinol) doit passer par le rétinal avant d'agir : deux étapes au lieu d'une. Côté tolérance, une étude a trouvé les deux proches, et bien plus doux que l'acide rétinoïque des médicaments ([Fluhr et al., 1999](https://pubmed.ncbi.nlm.nih.gov/10473963/)).",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Rétinol",
        points: [
          "Deux étapes avant la forme qui agit.",
          "Dose plafonnée par une règle européenne de 2024.",
          "Jaune dans l'app.",
        ],
      },
      apres: {
        titre: "Rétinal",
        points: [
          "Une seule étape.",
          "Absent de cette règle : aucune dose maximale fixée.",
          "Vert dans l'app.",
        ],
      },
      legende: "Saurat et al. 1994 ; règlement (UE) 2024/996 ; couleurs de la base Cosme Check, relevé du 2027-01-02.",
    },
    {
      type: "p",
      texte:
        "Le [règlement (UE) 2024/996](https://eur-lex.europa.eu/eli/reg/2024/996/oj) limite le rétinol et deux de ses esters à 0,3 % sur le visage. Le rétinal n'est pas dans la liste : la dose dépend de la marque. Avène l'écrit sur la boîte (0,05 ou 0,1 %), d'autres non.",
    },
    {
      type: "barres",
      titre: "Huit soins au rétinal, huit notes",
      sur: 20,
      barres: [
        { libelle: "Avène, Retrinal 0.1 Crème Intensive", valeur: 16.67 },
        { libelle: "Avène, Retrinal 0.05 Crème", valeur: 16.65 },
        { libelle: "Paula's Choice, Rétinaldéhyde Duo PRO", valeur: 16.52 },
        { libelle: "Beauty of Joseon, Revive Eye Serum", valeur: 16.47 },
        { libelle: "Isdin, Retinal Intense", valeur: 12.25 },
        { libelle: "The Inkey List, Advanced Retinal Serum", valeur: 12.2 },
        { libelle: "Medik8, Crystal Retinal 10", valeur: 8.01 },
        { libelle: "The Ordinary, Émulsion de Rétinal 0.2 %", valeur: 7.92 },
      ],
      legende: "Base Cosme Check, notes relevées le 2027-01-02. La note juge toute la composition, pas l'efficacité.",
    },
    {
      type: "appli",
      titre: "Rétinal ou rétinol ? L'app lit la liste à ta place",
      points: [
        "Scanne le code-barres : la liste s'affiche, ingrédient par ingrédient.",
        "Le rétinal, le rétinol et leurs voisins ont chacun leur couleur.",
        "La note tombe en dix secondes, même si le nom de la boîte prête à confusion.",
      ],
      ecran: {
        produit: "Medik8, Crystal Retinal 10",
        note: 8.01,
        lignes: [
          { nom: "Retinal", couleur: "vert" },
          { nom: "Squalane", couleur: "vert" },
          { nom: "Climbazole", couleur: "rouge" },
          { nom: "BHT", couleur: "rouge" },
        ],
      },
    },

    { type: "h2", texte: "Comment utiliser un soin au rétinal ?" },
    {
      type: "p",
      texte:
        "Comme le rétinol : doucement, et le soir. 101 des 404 produits sont pourtant rangés en soins de jour, donc la crème solaire du matin n'est pas en option.",
    },
    {
      type: "etapes",
      titre: "Débuter le rétinal en 4 gestes",
      etapes: [
        { titre: "Le soir seulement", texte: "Sur peau sèche, une noisette pour tout le visage.", picto: "lune" },
        { titre: "Deux soirs par semaine", texte: "Puis un soir sur deux si ta peau ne tire pas.", picto: "temps" },
        { titre: "Crème solaire le matin", texte: "La vitamine A rend la peau plus sensible au soleil.", picto: "soleil" },
        { titre: "Un doute ? Scanne-le", texte: "La liste te dit s'il contient du rétinal, du rétinol ou les deux.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le rétinal est un cousin plus direct du rétinol, pas un actif magique. Peau sensible ? Le [bakuchiol](/blog/bakuchiol) est une piste plus douce. Enceinte, on met la vitamine A de côté : notre guide [cosmétiques et grossesse](/blog/cosmetiques-grossesse) dit quoi repérer. Et si c'est le collagène qui t'intéresse, lis d'abord ce que font vraiment les [crèmes au collagène](/blog/creme-collagene).",
    },
  ],
  faq: [
    {
      question: "Rétinal ou rétinol ?",
      reponse:
        "Les deux sont des formes de vitamine A. Le rétinal devient en une seule étape la forme qui agit sur la peau, le rétinol en deux. Le rétinol convient bien pour débuter. Le rétinal va plus directement au but, avec une tolérance proche dans les études. Dans les deux cas, on commence doucement, le soir, avec une crème solaire le matin.",
    },
    {
      question: "Rétinal pharmacie ?",
      reponse:
        "Oui, on en trouve en pharmacie et en parapharmacie. Dans notre base, la gamme Retrinal d'Avène est la mieux notée : 16,67 pour la crème intensive à 0,1 % et 16,65 pour la crème à 0,05 %. Le sérum Retinal Intense d'Isdin obtient 12,25. Aucun n'est un médicament : ce sont des cosmétiques, vendus sans ordonnance.",
    },
    {
      question: "Rétinal The Ordinary ?",
      reponse:
        "L'Émulsion de Rétinal 0,2 % de The Ordinary obtient 7,92 sur 20 dans Cosme Check. Le rétinal y est placé haut, en sixième position, mais la note juge toute la liste, pas seulement l'actif. Scanne ton flacon pour voir chaque ingrédient en couleur et comprendre ce qui fait baisser la note.",
    },
    {
      question: "Rétinal enceinte ?",
      reponse:
        "Par prudence, les soins à la vitamine A, rétinal compris, se mettent de côté pendant la grossesse et l'allaitement. Avant de continuer ou de commencer un produit, demande l'avis de ton médecin, de ta sage-femme ou de ton pharmacien. Des actifs plus doux existent pour prendre soin de ta peau pendant ces mois-là.",
    },
  ],
  notes: [
    { produit: "Avène, Retrinal 0.1 Crème Intensive Multi-correctrice (30 ml)", ean: "3282770397024", note: 16.67, releveeLe: "2027-01-02" },
    { produit: "Avène, Retrinal 0.05 Crème Multi-correctrice (30 ml)", ean: "3282770397031", note: 16.65, releveeLe: "2027-01-02" },
    { produit: "Paula's Choice, Clinical Sérum Rétinaldéhyde Duo PRO (30 ml)", ean: "0655439015004", note: 16.52, releveeLe: "2027-01-02" },
    { produit: "Beauty of Joseon, Sérum Yeux Revitalisant Ginseng + Rétinal (30 ml)", ean: "8809109681460", note: 16.47, releveeLe: "2027-01-02" },
    { produit: "Isdin, Isdinceutics Retinal Intense (50 ml)", ean: "8429420260979", note: 12.25, releveeLe: "2027-01-02" },
    { produit: "The Inkey List, Advanced Retinal Serum (15 ml)", ean: "5061087560806", note: 12.2, releveeLe: "2027-01-02" },
    { produit: "Medik8, Crystal Retinal 10 (30 ml)", ean: "0818625024512", note: 8.01, releveeLe: "2027-01-02" },
    { produit: "The Ordinary, Émulsion de Rétinal 0.2 %", ean: "0769915233353", note: 7.92, releveeLe: "2027-01-02" },
  ],
};

export default article;
