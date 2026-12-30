import type { Article } from "@/contenu/articles";

/**
 * Publié le 30/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « routines et types de peau »
 * (`cold-cream` sortait de la fenêtre des dix derniers), la veille du
 * réveillon : la routine du soir après une soirée maquillée.
 *
 * Volumes (Planificateur, France, toutes les langues : bouton de langue
 * grisé, 30/12/2026) : « lingette démaquillante » 1 k à 10 k ;
 * « démaquillage » 100 à 1 k ; « dormir maquillée », « dormir avec son
 * maquillage » 10 à 100. Suggestions Google du 30/12/2026 : « lingette
 * démaquillante nivea », « … lavable », « lingettes démaquillantes
 * waterproof ». Demande d'actualité : Paris Select Book (14/12/2026) sur la
 * lingette du soir du réveillon ; Le Temps (29/12/2026) sur l'histoire des
 * démaquillants. Premiers résultats : Test Achats, pages de marques et de
 * magasins ; aucune composition lue, aucune note.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, rubrique
 * `demaquillant`, relevé du 30/12/2026 : 901 lingettes démaquillantes ;
 * parfum dans 737 (81,8 %), contre 1 867 eaux micellaires sur 3 456 (54 %) ;
 * 100 lingettes dont le nom dit « sensible », 60 avec du parfum ; BHT dans
 * 30 lingettes ; note médiane 11,83 avec parfum contre 11,93 sans (164) ;
 * Nivea : 94 lingettes, médiane 11,89, de 7,36 à 16,64.
 * Couleurs (`cosme_check.ingredients`) : AQUA, GLYCERIN vert ; AMMONIUM
 * POLYACRYLOYLDIMETHYL TAURATE, MYRTRIMONIUM BROMIDE, PEG-100 STEARATE
 * orange ; BHT rouge ; PARFUM jaune.
 * Sources : SCCS, avis sur le BHT (SCCS/1636/21, 2021) ; Paris Select Book
 * (14/12/2026).
 */
const article: Article = {
  slug: "lingette-demaquillante",
  titre: "Lingettes démaquillantes : 8 sur 10 sont parfumées, et ce parfum passe la nuit sur ta peau",
  titreSeo: "Lingette démaquillante : 901 listes lues",
  resume:
    "Une lingette démaquille en dépannage, à condition de rincer après : 82 % des lingettes de notre base sont parfumées, et leur lotion reste sur la peau.",
  chapo:
    "Une lingette démaquillante suffit pour un soir de fête, à une condition : rincer ton visage à l'eau juste après. Sa lotion, elle, ne se rince pas toute seule. ++Et dans notre base, 8 lingettes sur 10 y ajoutent du parfum.++",
  publieLe: "2026-12-30",
  modifieLe: "2026-12-30",
  minutes: 3,
  theme: "Lingette démaquillante",
  motsCles: [
    "lingette démaquillante",
    "lingettes démaquillantes",
    "lingette démaquillante nivea",
    "lingettes démaquillantes waterproof",
    "dormir maquillée",
  ],
  categorie: "Routines",
  couverture: {
    src: "/image/blog/lingette-demaquillante.webp",
    alt: "Des palettes de fards, dont une à paillettes, un rouge à lèvres et des pinceaux posés sur une table blanche.",
    largeur: 1200,
    hauteur: 800,
    credit: "geehairimages, via Wikimedia Commons",
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Make_Up_Set,_Palettes_and_Brushes_-_50921483638.jpg",
  },
  blocs: [
    { type: "h2", texte: "Une lingette démaquillante suffit-elle ?" },
    {
      type: "p",
      texte:
        "En dépannage, oui : elle enlève le gros du maquillage. Mais une lingette dépose une lotion que personne ne rince, et elle pousse à frotter sur un mascara qui résiste, comme le rappelait [Paris Select Book](https://www.parisselectbook.com/2026/12/14/une-experte-beaute-de-fresha-alerte-sur-la-lingette-utilisee-apres-le-maquillage-le-soir-du-reveillon/) le 14/12/2026.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 82, unite: "%", libelle: "des 901 lingettes de notre base contiennent du parfum" },
        { valeur: 54, unite: "%", libelle: "des eaux micellaires, pour comparer" },
        { valeur: 60, unite: "%", libelle: "des lingettes « peau sensible » sont parfumées quand même" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-30.",
    },

    { type: "h2", texte: "Pourquoi deux lingettes n'ont-elles pas la même note ?" },
    {
      type: "p",
      texte:
        "Le parfum ne fait presque pas bouger la note : il est classé jaune, et les lingettes avec ou sans parfum ont la même médiane. Ce qui creuse l'écart, ce sont les ingrédients orange et rouges de la liste INCI, la liste officielle des ingrédients au dos du paquet ([comment la lire](/blog/liste-inci)).",
    },
    {
      type: "barres",
      titre: "Huit lingettes, huit notes",
      sur: 20,
      barres: [
        { libelle: "Sephora, Lingettes Démaquillantes Apaisantes", valeur: 16.59 },
        { libelle: "Cien, Douceur Lingettes Démaquillantes", valeur: 16.25 },
        { libelle: "Nivea, Lingettes Démaquillantes Aloe Vera Bio", valeur: 16.03 },
        { libelle: "Demak'Up, Lingettes Fraîcheur", valeur: 11.86 },
        { libelle: "L'Oréal Paris, Lingettes Fleurs Rares", valeur: 11.73 },
        { libelle: "Bioderma, Sensibio H2O Lingettes", valeur: 11.66 },
        { libelle: "Neutrogena, Makeup Remover Cleansing Towelettes", valeur: 6.95 },
        { libelle: "Mixa, Expert Peau Sensible au Lait Micellaire", valeur: 3.3 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-30. La note juge la composition, pas l'efficacité.",
    },
    {
      type: "p",
      texte:
        "La dernière est vendue pour les peaux sensibles. Elle contient du BHT en 4e place : un antioxydant qui empêche la formule de rancir, autorisé jusqu'à 0,8 % ([SCCS, 2021](https://health.ec.europa.eu/publications/butylated-hydroxytoluene-bht_en)) et classé rouge dans Cosme Check. Il est dans 30 lingettes de notre base.",
    },
    {
      type: "inci",
      produit: "Mixa, Expert Peau Sensible Lingettes Démaquillantes au Lait Micellaire",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Glycerin", couleur: "vert", position: 2 },
        { nom: "Ammonium Polyacryloyldimethyl Taurate", couleur: "orange", position: 3 },
        { nom: "BHT", couleur: "rouge", position: 4, note: "Un antioxydant, classé rouge dans l'app.", vedette: true },
        { nom: "Myrtrimonium Bromide", couleur: "orange", position: 14 },
        { nom: "PEG-100 Stearate", couleur: "orange", position: 15 },
        { nom: "Parfum", couleur: "jaune", position: 23, note: "Sur une lingette « peau sensible »." },
      ],
      legende: "Liste de la fiche 3600550812145, base Cosme Check, couleurs de l'app, relevé du 2026-12-30.",
    },
    {
      type: "appli",
      titre: "Le parfum et le BHT de ta lingette, l'app les repère pour toi",
      points: [
        "Scanne le paquet : la liste s'affiche, ingrédient par ingrédient.",
        "Le parfum et chaque conservateur ont leur couleur, du vert au rouge.",
        "La note de la composition tombe en dix secondes.",
      ],
      ecran: {
        produit: "Mixa, Expert Peau Sensible Lingettes",
        note: 3.3,
        lignes: [
          { nom: "BHT", couleur: "rouge" },
          { nom: "PEG-100 Stearate", couleur: "orange" },
          { nom: "Parfum", couleur: "jaune" },
          { nom: "Glycerin", couleur: "vert" },
        ],
      },
    },

    { type: "h2", texte: "Comment se démaquiller après une soirée ?" },
    {
      type: "p",
      texte:
        "Même à 4 h du matin, quatre gestes suffisent. Pour un mascara waterproof, une huile ou un baume fait mieux qu'une lingette ([on les a comparés](/blog/eau-micellaire-ou-huile-demaquillante)).",
    },
    {
      type: "etapes",
      titre: "Le démaquillage du réveillon, en 4 gestes",
      etapes: [
        { titre: "Les yeux d'abord", texte: "Pose la lingette dix secondes sur les cils, puis glisse sans frotter.", picto: "temps" },
        { titre: "Une face par zone", texte: "Yeux, lèvres, puis le reste du visage : retourne la lingette à chaque fois.", picto: "main" },
        { titre: "Rince à l'eau", texte: "Un peu d'eau tiède enlève la lotion et le parfum restés sur la peau.", picto: "goutte" },
        { titre: "Une crème simple", texte: "Sans parfum de préférence, et au lit.", picto: "lune" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Une lingette, c'est le plan B du soir de fête : rince après, et choisis-la sans parfum si ta peau tiraille. Pour la crème qui suit, lis notre point sur la [crème pour peau sensible](/blog/creme-peau-sensible).",
    },
  ],
  faq: [
    {
      question: "Lingette démaquillante Nivea ?",
      reponse:
        "Nivea est la marque la plus présente dans notre base, avec 94 lingettes démaquillantes. Leur note médiane est de 11,89, mais elles vont de 7,36 à 16,64 selon la gamme. Les Lingettes Démaquillantes Aloe Vera Bio obtiennent 16,03 et contiennent du parfum. Scanne le paquet pour voir la note de la tienne.",
    },
    {
      question: "Lingettes démaquillantes waterproof ?",
      reponse:
        "Une lingette enlève mal un mascara waterproof, conçu pour résister à l'eau, et pousse à frotter le contour des yeux. Une huile ou un baume démaquillant le dissout mieux : pose-le, attends quelques secondes, puis rince. Garde la lingette pour le reste du visage, et rince toujours ta peau après.",
    },
    {
      question: "Lingette démaquillante lavable ?",
      reponse:
        "Une lingette lavable, en coton ou en microfibre, ne contient aucune lotion : rien ne reste sur ta peau à part ce que tu y mets. Elle s'utilise avec de l'eau ou ton démaquillant habituel, et se lave après chaque soirée. C'est aussi un déchet en moins chaque soir.",
    },
    {
      question: "Dormir avec son maquillage, c'est grave ?",
      reponse:
        "Une nuit maquillée de temps en temps n'est pas un drame, mais le maquillage, le sébum et la poussière restent sur la peau jusqu'au matin. Le geste minimum : une lingette, puis un peu d'eau. Si tes yeux piquent ou rougissent souvent après le mascara, parles-en à ton pharmacien.",
    },
  ],
  notes: [
    { produit: "Sephora, Lingettes Démaquillantes Apaisantes (x10)", ean: "3378872213857", note: 16.59, releveeLe: "2026-12-30" },
    { produit: "Cien, Douceur Lingettes Démaquillantes", ean: "4056489472513", note: 16.25, releveeLe: "2026-12-30" },
    { produit: "Nivea, Lingettes Démaquillantes Aloe Vera Bio", ean: "4005900778093", note: 16.03, releveeLe: "2026-12-30" },
    { produit: "Demak'Up, Fraîcheur Lingettes Démaquillantes (3 x 25)", ean: "3133200057844", note: 11.86, releveeLe: "2026-12-30" },
    { produit: "L'Oréal Paris, Lingettes Démaquillantes Fleurs Rares (25)", ean: "3600523458035", note: 11.73, releveeLe: "2026-12-30" },
    { produit: "Bioderma, Sensibio H2O Lingettes (25)", ean: "3701129812112", note: 11.66, releveeLe: "2026-12-30" },
    { produit: "Neutrogena, Makeup Remover Cleansing Towelettes", ean: "0070501053553", note: 6.95, releveeLe: "2026-12-30" },
    { produit: "Mixa, Expert Peau Sensible Lingettes Démaquillantes au Lait Micellaire", ean: "3600550812145", note: 3.3, releveeLe: "2026-12-30" },
  ],
};

export default article;
