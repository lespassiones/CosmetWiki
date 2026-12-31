import type { Article } from "@/contenu/articles";

/**
 * Publié le 31/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « comparatifs honnêtes » (`embryolisse-avis`
 * sortait de la fenêtre des dix derniers). Aucun buzz cosmétique de moins de
 * 72 h exploitable ce jour-là.
 *
 * Volumes (Planificateur, France, 20/12/2026, moins de 60 jours) : « creme la
 * mer » 1 k à 10 k (+900 % sur un an) ; « crème de la mer », « la crème de la
 * mer » 100 à 1 k. Suggestions Google du 31/12/2026 : « crème de la mer avis »,
 * « creme de la mer morte », « la mer creme de nuit », « la mer creme soyeuse
 * regeneration intense », « creme hydratante la mer avis ». Premiers résultats :
 * pages produits Sephora, un comparateur (info.fr) qui juge sur le prix ; aucune
 * composition lue ingrédient par ingrédient, aucune note.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 31/12/2026. La Mer (groupe Estée Lauder, codes-barres 0747930…) : 87 fiches,
 * note médiane 7,88 ; 84 avec ALGAE EXTRACT ; 22 au cyclopentasiloxane
 * (médiane 1,55) contre 8,06 sans. Attention : les codes 4043142… sont La Mer
 * de Cuxhaven (Allemagne), une autre marque, écartée.
 * Crème de la Mer 30 ml (0747930000020) : 42 ingrédients, 7,60 ; AQUA en 24e
 * place. Couleurs (`cosme_check.ingredients`) : ALGAE EXTRACT, GLYCERIN,
 * LANOLIN ALCOHOL, SESAMUM INDICUM SEED OIL vert ; PARAFFINUM LIQUIDUM,
 * PETROLATUM, ISOHEXADECANE, CERA MICROCRISTALLINA, PARAFFIN, ALUMINUM
 * DISTEARATE orange ; PARFUM jaune. Crème Soyeuse 60 ml (0747930139867) :
 * 1,29 ; CYCLOPENTASILOXANE (2e), CYCLOHEXASILOXANE (6e), BHT rouges.
 * Sources : règlement (UE) 2024/1328 (D4, D5, D6) ; BfR (2018), huiles
 * minérales des cosmétiques ; SCCS, avis sur le BHT (2021).
 */
const article: Article = {
  slug: "creme-de-la-mer",
  titre: "Crème de la Mer : 4 de ses 6 premiers ingrédients viennent du pétrole (et la Nivea est mieux notée)",
  titreSeo: "Crème de la Mer avis : composition et note",
  resume:
    "La Crème de la Mer est notée 7,60 sur 20 : des algues en tête, puis quatre huiles et cires issues du pétrole. On l'a comparée à six crèmes riches.",
  chapo:
    "La Crème de la Mer, c'est un extrait d'algues posé sur une base d'huiles et de cires minérales, très proche de la crème Nivea. Elle obtient 7,60 sur 20 dans Cosme Check. ++Et sa grande sœur, la Crème Soyeuse, tombe à 1,29.++",
  publieLe: "2026-12-31",
  modifieLe: "2026-12-31",
  minutes: 3,
  theme: "Crème de la Mer",
  motsCles: [
    "crème de la mer",
    "creme la mer",
    "crème de la mer avis",
    "la mer creme soyeuse",
    "la mer creme de nuit",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/creme-de-la-mer.webp",
    alt: "Un petit pot de crème rose en verre, au couvercle noir, posé sur une surface grise.",
    largeur: 1200,
    hauteur: 801,
    credit: "Shixart1985, via Wikimedia Commons",
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Cosmetic_jar_with_light_pink_product_displayed_on_a_textured_background.jpg",
  },
  blocs: [
    { type: "h2", texte: "Que contient la Crème de la Mer ?" },
    {
      type: "p",
      texte:
        "Surtout un extrait d'algues, puis des corps gras minéraux. On le lit dans sa liste INCI, la liste officielle des ingrédients, du plus dosé au moins dosé ([comment la lire](/blog/liste-inci)). Cet extrait est dans 84 des 87 produits de la marque.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 4, libelle: "de ses 6 premiers ingrédients sont des huiles ou des cires issues du pétrole" },
        { valeur: 0, libelle: "ingrédient classé rouge dans la liste" },
        { valeur: 24, libelle: "rang de l'eau dans la liste, sur 42 ingrédients" },
      ],
      legende: "Base Cosme Check, Crème de la Mer 30 ml (0747930000020), relevé du 2026-12-31.",
    },

    { type: "h2", texte: "Pourquoi sa note n'est-elle que de 7,60 ?" },
    {
      type: "p",
      texte:
        "Parce que six ingrédients sont orange, dont quatre en tête de liste. Ce sont des occlusifs : ils posent un film qui empêche l'eau de la peau de s'évaporer. Sur la peau, ces huiles minérales ne posent pas de risque connu ([BfR, 2018](https://www.bfr.bund.de/cm/343/hochraffinierte-mineraloele-in-kosmetika-gesundheitliche-risiken-sind-nach-derzeitigem-kenntnisstand-nicht-zu-erwarten.pdf)).",
    },
    {
      type: "inci",
      produit: "La Mer, Crème de la Mer (30 ml)",
      ingredients: [
        { nom: "Algae Extract", couleur: "vert", position: 1, note: "L'extrait d'algues de la marque.", vedette: true },
        { nom: "Paraffinum Liquidum", couleur: "orange", position: 2, note: "Une huile minérale." },
        { nom: "Petrolatum", couleur: "orange", position: 3, note: "La vaseline." },
        { nom: "Glycerin", couleur: "vert", position: 4 },
        { nom: "Isohexadecane", couleur: "orange", position: 5 },
        { nom: "Cera Microcristallina", couleur: "orange", position: 6, note: "Une cire minérale." },
        { nom: "Lanolin Alcohol", couleur: "vert", position: 7 },
        { nom: "Parfum", couleur: "jaune", position: 42 },
      ],
      legende: "Liste de la fiche 0747930000020, base Cosme Check, couleurs de l'app, relevé du 2026-12-31.",
    },
    {
      type: "p",
      texte:
        "Face aux crèmes riches de pharmacie, elle est en bas. La boîte bleue partage presque toute sa base ([on a comparé les deux listes](/blog/creme-nivea-composition)).",
    },
    {
      type: "barres",
      titre: "Huit crèmes riches, huit notes",
      sur: 20,
      barres: [
        { libelle: "Weleda, Skin Food", valeur: 16.14 },
        { libelle: "La Roche-Posay, Cicaplast Baume B5+", valeur: 12.29 },
        { libelle: "CeraVe, Baume Hydratant", valeur: 12.09 },
        { libelle: "La Mer, Crème de Nuit", valeur: 11.79 },
        { libelle: "Nivea, Crème", valeur: 11.32 },
        { libelle: "La Mer, Crème de la Mer", valeur: 7.6 },
        { libelle: "Embryolisse, Lait-crème Concentré", valeur: 7.46 },
        { libelle: "La Mer, Crème Soyeuse", valeur: 1.29 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-31. La note juge la composition, pas l'efficacité ni la texture.",
    },
    {
      type: "appli",
      titre: "Ta crème de luxe, l'app la lit pour toi",
      points: [
        "Scanne le pot : les 42 ingrédients s'affichent, un par un.",
        "Chaque ingrédient a sa couleur, du vert au rouge.",
        "La note de la composition tombe en dix secondes.",
      ],
      ecran: {
        produit: "La Mer, Crème de la Mer",
        note: 7.6,
        lignes: [
          { nom: "Algae Extract", couleur: "vert" },
          { nom: "Paraffinum Liquidum", couleur: "orange" },
          { nom: "Petrolatum", couleur: "orange" },
          { nom: "Parfum", couleur: "jaune" },
        ],
      },
    },

    { type: "h2", texte: "Crème de la Mer ou Crème Soyeuse : laquelle choisir ?" },
    {
      type: "p",
      texte:
        "La Crème Soyeuse remplace les huiles minérales par des silicones, des ingrédients qui rendent la texture glissante. Deux d'entre eux, le D5 et le D6, persistent dans l'environnement : le [règlement (UE) 2024/1328](https://eur-lex.europa.eu/eli/reg/2024/1328/oj) les limitera à 0,1 % dans les soins sans rinçage dès le 6 juin 2027.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Crème Soyeuse : 1,29",
        points: ["Silicone D5 en 2e place, D6 en 6e.", "Du BHT, un antioxydant classé rouge.", "Trois ingrédients rouges."],
      },
      apres: {
        titre: "Crème de la Mer : 7,60",
        points: ["Aucun ingrédient rouge.", "Une base minérale très protectrice.", "Plutôt pour les peaux sèches."],
      },
      legende: "Base Cosme Check, fiches 0747930139867 et 0747930000020, relevé du 2026-12-31.",
    },
    {
      type: "p",
      texte:
        "Le BHT est autorisé jusqu'à 0,8 % ([SCCS, 2021](https://health.ec.europa.eu/publications/butylated-hydroxytoluene-bht_en)). Sur toute la marque, les 22 produits au D5 ont une note médiane de 1,55, contre 8,06 sans.",
    },

    { type: "h2", texte: "Comment choisir une crème riche en magasin ?" },
    {
      type: "etapes",
      titre: "En rayon, en 3 gestes",
      etapes: [
        { titre: "Lis les cinq premiers", texte: "Ce sont eux qui font la crème, pas l'ingrédient vedette.", picto: "liste" },
        { titre: "Repère Cyclopentasiloxane", texte: "C'est le D5, souvent en haut des textures soyeuses.", picto: "loupe" },
        { titre: "Scanne avant d'acheter", texte: "La note dit si la formule suit le prix.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "La Crème de la Mer hydrate comme une bonne crème occlusive, sans ingrédient rouge. Sa base ressemble pourtant à celle de la Nivea. Pour une peau qui tiraille, lis aussi notre point sur la [crème pour peau sensible](/blog/creme-peau-sensible).",
    },
  ],
  faq: [
    {
      question: "Crème de la mer avis ?",
      reponse:
        "Sur sa composition, la Crème de la Mer obtient 7,60 sur 20 dans Cosme Check : un extrait d'algues en tête, aucun ingrédient rouge, mais six ingrédients orange, surtout des huiles et cires minérales. C'est une crème très protectrice pour peau sèche. Des crèmes de pharmacie à la base proche sont mieux notées.",
    },
    {
      question: "La mer crème de nuit avis ?",
      reponse:
        "La Crème de Nuit Régénération Intense de La Mer obtient 11,79 sur 20 dans notre base, la meilleure note des trois crèmes de la gamme. Sa liste commence par l'eau, l'extrait d'algues et le beurre de karité, sans huile minérale. Elle contient du parfum, comme les autres crèmes de la marque.",
    },
    {
      question: "La mer crème soyeuse régénération intense ?",
      reponse:
        "La Crème Soyeuse est la version légère de la Crème de la Mer. Elle obtient 1,29 sur 20 dans Cosme Check, car elle contient deux silicones classés rouges, le D5 et le D6, et du BHT. Le D5 et le D6 seront limités dans les soins sans rinçage en Europe à partir de juin 2027.",
    },
    {
      question: "Crème de la mer morte, c'est la même chose ?",
      reponse:
        "Non. Les crèmes « de la mer Morte » sont vendues par d'autres marques et mettent en avant les sels et la boue de la mer Morte. Il existe aussi une marque allemande nommée La Mer, sans lien avec la Crème de la Mer du groupe Estée Lauder. Scanne le code-barres pour être certain du produit.",
    },
  ],
  notes: [
    { produit: "La Mer, Crème de la Mer Régénération Intense (30 ml)", ean: "0747930000020", note: 7.6, releveeLe: "2026-12-31" },
    { produit: "La Mer, La Crème Soyeuse Régénération Intense (60 ml)", ean: "0747930139867", note: 1.29, releveeLe: "2026-12-31" },
    { produit: "La Mer, La Crème de Nuit Régénération Intense (100 ml)", ean: "0747930161608", note: 11.79, releveeLe: "2026-12-31" },
    { produit: "Weleda, Skin Food Soin Réparateur", ean: "3596200077531", note: 16.14, releveeLe: "2026-12-31" },
    { produit: "La Roche-Posay, Cicaplast Baume B5+", ean: "3337875816847", note: 12.29, releveeLe: "2026-12-31" },
    { produit: "CeraVe, Baume Hydratant Peaux Sèches à Très Sèches (454 g)", ean: "3337875597388", note: 12.09, releveeLe: "2026-12-31" },
    { produit: "Nivea, Crème Hydratante Visage, Corps et Mains (150 ml)", ean: "4005808166190", note: 11.32, releveeLe: "2026-12-31" },
    { produit: "Embryolisse, Lait-crème Concentré Multi-fonctions", ean: "3350900005917", note: 7.46, releveeLe: "2026-12-31" },
  ],
};

export default article;
