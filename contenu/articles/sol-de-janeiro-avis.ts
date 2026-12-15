import type { Article } from "@/contenu/articles";

/**
 * Publié le 15/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz » (`masque-byoma` sortait de la
 * fenêtre des dix derniers) : une marque portée par les réseaux et les
 * coffrets de Noël, décryptée par la composition, la marque dans la requête.
 *
 * Volumes (Planificateur, 15/12/2026, France, toutes les langues) : « sol de
 * janeiro » 100 k à 1 M (+900 % sur trois mois), « brume sol de janeiro »
 * 10 k à 100 k (+900 %), « creme sol de janeiro » 1 k à 10 k, « sol de
 * janeiro avis » 100 à 1 k (+900 %). Suggestions Google : « avis yuka »,
 * « avis composition », « brume sol de janeiro danger », « quelle brume sol
 * de janeiro choisir », « 62 », « 68 », « 40 ». Premiers résultats sur la
 * composition : des magasins et des bases d'ingrédients en anglais.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 15/12/2026. 213 fiches à la marque, 2 écartées (une huile d'avocat Green
 * Idea, une brume Victoria's Secret mal rangées) : 211, note médiane 12,25,
 * 87 à 15 ou plus. Brumes vendues seules dont la liste commence par l'alcool
 * dénaturé : 35, note médiane 11,28, de 11,08 à 15,93 (la brume Coco Cabana à
 * filtres UV, 1,47, et les coffrets sont à part). BUTYLPHENYL
 * METHYLPROPIONAL (Lilial) : 7 fiches, dont les 4 anciennes Bum Bum Cream
 * (12,19) ; 7 fiches de la nouvelle formule, sans Lilial, à 16,25 ou 16,27.
 * Interdiction : règlement (UE) 2021/1902, annexe II, ligne 1666, applicable
 * au 01/03/2022. Allergènes du parfum : règlement (UE) 2023/1545 (dates du
 * 31/07/2026 et du 31/07/2028). Couleurs : `cosme_check.ingredients`.
 */
const article: Article = {
  slug: "sol-de-janeiro-avis",
  titre: "Sol de Janeiro : on a lu 211 produits, et ta vieille Bum Bum Cream cache peut-être un parfum interdit depuis 2022",
  titreSeo: "Sol de Janeiro avis : brumes et crèmes notées",
  resume:
    "Sol de Janeiro : 211 produits lus. La nouvelle Bum Bum Cream a 16,27, l'ancienne 12,19, et les brumes tournent autour de 11. Voici pourquoi.",
  chapo:
    "Côté composition, les crèmes Sol de Janeiro s'en sortent bien, les brumes moins : note médiane 11,28. ++Et si un vieux pot de Bum Bum Cream traîne chez toi, regarde sa liste : l'ancienne formule contient un parfum interdit en Europe depuis 2022.++",
  publieLe: "2026-12-15",
  modifieLe: "2026-12-15",
  minutes: 3,
  theme: "Sol de Janeiro",
  motsCles: [
    "sol de janeiro avis",
    "sol de janeiro",
    "brume sol de janeiro",
    "crème sol de janeiro",
    "sol de janeiro composition",
    "sol de janeiro avis yuka",
    "brume sol de janeiro danger",
    "bum bum cream",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/sol-de-janeiro-avis.webp",
    alt: "Plusieurs flacons de parfum en verre posés sur un plateau argenté, dans une lumière chaude.",
    largeur: 1024,
    hauteur: 683,
    credit: "Jenn Durfey, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/52498245@N03/5365251823",
  },
  blocs: [
    { type: "h2", texte: "Sol de Janeiro, c'est une bonne marque ?" },
    {
      type: "p",
      texte:
        "Ça dépend du rayon. Les crèmes pour le corps sont souvent bien notées, les brumes parfumées restent moyennes. Et un même nom peut cacher deux formules.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 211, libelle: "produits Sol de Janeiro lus dans notre base" },
        { valeur: 11.28, libelle: "la note médiane des 35 brumes : la moitié fait mieux" },
        { valeur: 7, libelle: "fiches avec un parfum interdit depuis 2022" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-15.",
    },

    { type: "h2", texte: "Ancienne ou nouvelle Bum Bum Cream : qu'est-ce qui change ?" },
    {
      type: "p",
      texte:
        "Un ingrédient du parfum : le Lilial. Dans la liste, il s'écrit Butylphenyl Methylpropional. L'Europe l'a classé toxique pour la reproduction, puis interdit dans les cosmétiques au 1er mars 2022 ([règlement (UE) 2021/1902](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32021R1902)). La formule actuelle n'en a plus.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Ancienne formule",
        points: ["Butylphenyl Methylpropional en 31e place, classé rouge.", "Note : 12,19/20.", "Interdite à la vente en Europe, mais peut-être dans ton placard."],
      },
      apres: {
        titre: "Nouvelle formule",
        points: ["Plus de Lilial dans la liste.", "Note : 16,27/20.", "Toujours du parfum, en 7e place."],
      },
      legende: "Brazilian Bum Bum Cream, base Cosme Check, relevé du 2026-12-15.",
    },
    {
      type: "appli",
      titre: "Ton pot, ancienne ou nouvelle formule ? L'app te le dit",
      points: [
        "Scanne le code-barres : la liste s'affiche, ingrédient par ingrédient.",
        "Le Lilial ressort en rouge, s'il est là.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "Sol de Janeiro, ancienne Bum Bum Cream",
        note: 12.19,
        lignes: [
          { nom: "Glycerin", couleur: "vert" },
          { nom: "Parfum", couleur: "jaune" },
          { nom: "Butylphenyl Methylpropional", couleur: "rouge" },
        ],
      },
    },

    { type: "h2", texte: "Pourquoi les brumes Sol de Janeiro sont-elles moins bien notées ?" },
    {
      type: "p",
      texte:
        "Parce qu'une brume, c'est de l'alcool, de l'eau et du parfum. Rien n'y hydrate la peau. La suite de la liste, ce sont des allergènes : des molécules du parfum qui peuvent faire réagir certaines peaux.",
    },
    {
      type: "inci",
      produit: "Sol de Janeiro, brume Cheirosa 62",
      ingredients: [
        { nom: "Alcohol Denat.", couleur: "jaune", position: 1, note: "L'alcool, l'ingrédient principal.", vedette: true },
        { nom: "Aqua", couleur: "vert", position: 2 },
        { nom: "Parfum", couleur: "jaune", position: 3 },
        { nom: "Coumarin", couleur: "jaune", position: 7, note: "Un des neuf allergènes du parfum affichés." },
        { nom: "Limonene", couleur: "jaune", position: 8 },
        { nom: "Linalool", couleur: "jaune", position: 9 },
      ],
      legende: "Liste de la fiche Cheirosa 62, 240 ml, couleurs de la base Cosme Check, relevé du 2026-12-15.",
    },
    {
      type: "barres",
      titre: "Six produits, six notes",
      sur: 20,
      barres: [
        { libelle: "Gommage Bum Bum Body Scrub", valeur: 16.41 },
        { libelle: "Nouvelle Bum Bum Cream", valeur: 16.27 },
        { libelle: "Crème Beija Flor", valeur: 12.41 },
        { libelle: "Brume Cheirosa 68", valeur: 11.34 },
        { libelle: "Brume Cheirosa 62", valeur: 11.11 },
        { libelle: "Spray solaire Rio Radiance SPF 50", valeur: 2.88 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-15.",
    },

    { type: "h2", texte: "Comment bien choisir (et bien utiliser) sa brume ?" },
    {
      type: "etapes",
      titre: "Trois gestes simples",
      etapes: [
        { titre: "Vise les vêtements", texte: "Ta peau réagit au parfum ? Vaporise le tissu, après un essai sur un coin caché.", picto: "main" },
        { titre: "Hydrate à part", texte: "L'alcool ne nourrit pas la peau. Une crème d'abord, la brume ensuite.", picto: "goutte" },
        { titre: "Trie tes vieux pots", texte: "Butylphenyl Methylpropional dans la liste ? Ne le finis pas.", picto: "loupe" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Même nom, deux formules : lis la liste, pas le pot. Avant d'offrir, vois aussi nos articles sur les [coffrets beauté](/blog/coffret-beaute), les [crèmes pour peau sensible](/blog/creme-peau-sensible) et les [crèmes périmées](/blog/creme-perimee).",
    },
  ],
  faq: [
    {
      question: "Les brumes Sol de Janeiro sont-elles dangereuses ?",
      reponse:
        "Non pour la plupart des gens : aucune des 35 brumes classiques de notre base ne contient d'ingrédient classé rouge. Mais elles sont riches en alcool et en parfum, qui peuvent piquer ou faire réagir une peau sensible. Évite la peau irritée ou tout juste rasée. Si des plaques apparaissent, arrête et demande à ton pharmacien.",
    },
    {
      question: "Quelle brume Sol de Janeiro choisir ?",
      reponse:
        "Choisis surtout à l'odeur : les compositions se ressemblent. Certaines fiches de la 39 et de la 40 montent à 15,93, car leur liste n'affiche aucun allergène. Prudence : une étiquette ancienne peut en dire moins. L'Europe impose d'en nommer davantage depuis le 31 juillet 2026 ([règlement 2023/1545](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32023R1545)), avec un délai jusqu'en 2028 pour les stocks.",
    },
    {
      question: "Que vaut la crème Sol de Janeiro Bum Bum Cream ?",
      reponse:
        "La formule actuelle a 16,27 dans notre base : des huiles végétales, du beurre de cupuaçu, un seul ingrédient orange et du parfum en 7e place. Elle adoucit et parfume la peau. Son extrait de guarana contient de la caféine, mais n'en attends pas un effet sur la cellulite : une crème ne la fait pas disparaître.",
    },
  ],
  notes: [
    { produit: "Sol de Janeiro, Bum Bum Body Scrub (220 g)", ean: "0810912030619", note: 16.41, releveeLe: "2026-12-15" },
    { produit: "Sol de Janeiro, Brazilian Bum Bum Cream, nouvelle formule (240 ml)", ean: "0810912032019", note: 16.27, releveeLe: "2026-12-15" },
    { produit: "Sol de Janeiro, Brazilian Bum Bum Cream, ancienne formule (240 ml)", ean: "0851604006000", note: 12.19, releveeLe: "2026-12-15" },
    { produit: "Sol de Janeiro, Cheirosa 40 Brume Parfumée (240 ml)", ean: "0810912031968", note: 15.93, releveeLe: "2026-12-15" },
    { produit: "Sol de Janeiro, Beija Flor Elasti-Cream (240 ml)", ean: "0810912032200", note: 12.41, releveeLe: "2026-12-15" },
    { produit: "Sol de Janeiro, Cheirosa 68 Brume Parfumée (240 ml)", ean: "0810912032248", note: 11.34, releveeLe: "2026-12-15" },
    { produit: "Sol de Janeiro, Cheirosa 62 Brume Parfumée (240 ml)", ean: "0810912032569", note: 11.11, releveeLe: "2026-12-15" },
    { produit: "Sol de Janeiro, Rio Radiance Spray pour le Corps SPF 50 (200 ml)", ean: "0810912034990", note: 2.88, releveeLe: "2026-12-15" },
  ],
};

export default article;
