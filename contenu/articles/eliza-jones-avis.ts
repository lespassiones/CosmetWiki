import type { Article } from "@/contenu/articles";

/**
 * Publié le 01/01/2027 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz et célébrités » (`topicrem-avis`
 * sortait de la fenêtre des dix derniers), rubrique Marques.
 *
 * Buzz : Marie France (Agathe Chéreau, 30/12/2026, moins de 72 h) présente le
 * « Sérum Super Booster » Eliza Jones à l'acide hyaluronique, vendu chez
 * Action, comme le dupe du Hyaluronic Acid 2% + B5 de The Ordinary. La fiche
 * Action (article 2582110) montre la nouvelle gamme « Eliza Jones Lab »
 * (codes 8719238074685, 8719238074715, 8719238074746) : absente de la base,
 * aucune liste INCI publiée par Action le 01/01/2027. Elle n'est donc ni notée
 * ni décrite ici. Que Choisir publie la liste d'un autre « Super Booster »
 * (acide mandélique, fiche 8719238018405 de la base).
 *
 * Volumes (Planificateur, France, toutes les langues, 01/01/2027) : « eliza
 * jones » 1 k à 10 k (+900 % sur trois mois), « eliza jones serum » 100 à 1 k,
 * « serum action » 100 à 1 k, « the ordinary acide hyaluronique » 100 à 1 k,
 * « serum acide hyaluronique » 1 k à 10 k ; « dupe the ordinary » 10 à 100.
 * Suggestions Google du 01/01/2027 : « eliza jones avis », « eliza jones
 * hyaluronic acid », « eliza jones crème avis », « eliza jones super booster
 * age defense utilisation », « eliza jones action ». Premiers résultats : fiches
 * Action, Skinsort, Que Choisir, Test-Achats ; aucune page ne note la marque.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 01/01/2027. Eliza Jones : 64 fiches notées, note médiane 12,1 ; 22 à 15 ou
 * plus ; 49 avec PARFUM ; 6 avec au moins un rouge. Sérums « sérum » contenant
 * de l'acide hyaluronique, toutes marques : 4 703 fiches, médiane 12,14.
 * Sérum visage et cou à l'acide hyaluronique : 8719238041892 (12 ingrédients,
 * 16,25) et 8719238042073 (20 ingrédients, 11,63). Couleurs
 * (`cosme_check.ingredients`) : SODIUM HYALURONATE, GLYCERIN, AQUA vert ;
 * PPG-26-BUTETH-26, PEG-40 HYDROGENATED CASTOR OIL orange ; PARFUM,
 * PHENOXYETHANOL, PROPYLENE GLYCOL jaune. Gouttes SPF 30 : OCTOCRYLENE rouge.
 * Crème vitamine C : ETHYLHEXYL METHOXYCINNAMATE et HEXAMETHYLINDANOPYRAN
 * rouges. Sérums de la marque (33) : médiane 16,24 sans parfum (12) contre 11,83
 * avec (21) ; 13 notés 15 ou plus.
 */
const article: Article = {
  slug: "eliza-jones-avis",
  titre: "Eliza Jones (Action) : on a noté 64 produits, et le même sérum existe en deux formules",
  titreSeo: "Eliza Jones avis : 64 produits d'Action notés",
  resume:
    "Eliza Jones, la marque d'Action, a une note médiane de 12,1 dans Cosme Check. Son sérum à l'acide hyaluronique existe en deux formules : 16,25 et 11,63.",
  chapo:
    "Eliza Jones, la marque de soins vendue chez Action, vaut la moyenne du marché : note médiane 12,1 sur 64 produits. Son meilleur est un sérum au rétinol, son pire une crème solaire. ++Et son sérum à l'acide hyaluronique existe en deux formules, à presque cinq points d'écart.++",
  publieLe: "2027-01-01",
  modifieLe: "2027-01-01",
  minutes: 3,
  theme: "Eliza Jones",
  motsCles: [
    "eliza jones",
    "eliza jones avis",
    "eliza jones serum",
    "eliza jones hyaluronic acid",
    "eliza jones action",
    "serum action",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/eliza-jones-avis.webp",
    alt: "Des flacons compte-gouttes ambrés et des pots de crème posés sur un étal de marché.",
    largeur: 1200,
    hauteur: 800,
    credit: "Kolobetsoo, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Essential_natural_oils_and_skin_care_products.jpg",
  },
  blocs: [
    { type: "h2", texte: "Eliza Jones, c'est bien ?" },
    {
      type: "p",
      texte:
        "Oui, dans la moyenne, avec de vraies bonnes surprises. Le 30 décembre, [Marie France](https://www.mariefrance.fr/beaute/action-a-moins-de-3-euros-ce-serum-a-lacide-hyaluronique-lisse-les-ridules-de-deshydratation-comme-celui-de-the-ordinary-1324186.html) présentait son sérum d'Action comme le dupe de celui de The Ordinary. Un dupe, c'est un produit moins cher qui imite un produit connu. On a donc noté toute la marque.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 64, libelle: "produits Eliza Jones dans notre base" },
        { valeur: 22, libelle: "sont notés 15 ou plus" },
        { valeur: 77, unite: "%", libelle: "contiennent du parfum" },
      ],
      legende: "Base Cosme Check, fiches actives Eliza Jones, relevé du 2027-01-01.",
    },

    { type: "h2", texte: "Quels produits Eliza Jones choisir ?" },
    {
      type: "p",
      texte:
        "Les sérums sans parfum et la crème aux céramides sont en tête. Les crèmes à filtres solaires ferment la marche : le filtre pèse lourd dans la note, comme chez [Cien, la marque de Lidl](/blog/cien-lidl).",
    },
    {
      type: "barres",
      titre: "Huit produits Eliza Jones, huit notes",
      sur: 20,
      barres: [
        { libelle: "Super Booster Age Defense (rétinol)", valeur: 16.66 },
        { libelle: "Crème visage aux céramides", valeur: 16.53 },
        { libelle: "Super Booster anti-imperfections", valeur: 16.33 },
        { libelle: "Sérum acide hyaluronique, formule A", valeur: 16.25 },
        { libelle: "Crème ultra-hydratante acide hyaluronique", valeur: 12.06 },
        { libelle: "Sérum acide hyaluronique, formule B", valeur: 11.63 },
        { libelle: "Super Booster Brightening (vitamine C)", valeur: 7.82 },
        { libelle: "Gouttes protectrices SPF 30", valeur: 3.48 },
      ],
      legende: "Base Cosme Check, notes relevées le 2027-01-01. La note juge la composition, pas l'efficacité.",
    },
    {
      type: "p",
      texte:
        "Les gouttes SPF 30 contiennent de l'octocrylène, un filtre classé rouge. Pour comparer : le sérum Acide Hyaluronique 2 % + B5 de The Ordinary, dans sa formule actuelle, obtient 12,05.",
    },

    { type: "h2", texte: "Pourquoi le même sérum a-t-il deux notes ?" },
    {
      type: "p",
      texte:
        "Parce que la marque a changé sa formule en gardant le nom. Même étiquette, deux listes INCI, la liste officielle des ingrédients ([comment la lire](/blog/liste-inci)). L'[acide hyaluronique](/blog/acide-hyaluronique) est vert dans les deux.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Formule B : 11,63",
        points: ["20 ingrédients.", "Deux agents orange qui mélangent l'eau et l'huile.", "Du parfum."],
      },
      apres: {
        titre: "Formule A : 16,25",
        points: ["12 ingrédients, aucun orange.", "Pas de parfum.", "Le même acide hyaluronique."],
      },
      legende: "Base Cosme Check, fiches 8719238041892 et 8719238042073, relevé du 2027-01-01.",
    },
    {
      type: "appli",
      titre: "Deux flacons au même nom ? L'app sait lequel tu tiens",
      points: [
        "Scanne le code-barres : la bonne formule s'affiche, pas sa jumelle.",
        "Produit trop neuf ? Prends la liste INCI en photo.",
        "Chaque ingrédient a sa couleur, et la note tombe en dix secondes.",
      ],
      ecran: {
        produit: "Eliza Jones, Sérum acide hyaluronique",
        note: 11.63,
        lignes: [
          { nom: "Sodium Hyaluronate", couleur: "vert" },
          { nom: "PPG-26-Buteth-26", couleur: "orange" },
          { nom: "PEG-40 Hydrogenated Castor Oil", couleur: "orange" },
          { nom: "Parfum", couleur: "jaune" },
        ],
      },
    },

    { type: "h2", texte: "Et le nouveau sérum « dupe » d'Action ?" },
    {
      type: "p",
      texte:
        "C'est la nouvelle gamme Eliza Jones Lab. Sa liste n'est pas encore publiée, et elle n'est pas dans notre base : on ne la note pas à l'aveugle.",
    },
    {
      type: "etapes",
      titre: "Chez Action, en 3 gestes",
      etapes: [
        { titre: "Retourne la boîte", texte: "La liste INCI est imprimée dessus, du plus dosé au moins dosé.", picto: "flacon" },
        { titre: "Cherche Parfum", texte: "Sans parfum, les sérums de la marque ont en médiane quatre points de plus.", picto: "loupe" },
        { titre: "Scanne-le gratuitement", texte: "La note s'affiche, même pour un produit tout neuf.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Un petit prix n'est pas une petite formule : 13 sérums Eliza Jones sur 33 sont notés 15 ou plus. Mais le nom ne suffit pas, c'est la liste qui compte. Le rétinol du Super Booster se met le soir : lis notre guide du [rétinol](/blog/retinol).",
    },
  ],
  faq: [
    {
      question: "Eliza Jones avis ?",
      reponse:
        "Sur la composition, Eliza Jones, la marque de soins d'Action, obtient une note médiane de 12,1 dans Cosme Check, sur 64 produits. C'est la moyenne du marché. Les sérums sans parfum, comme le Super Booster Age Defense au rétinol (16,66), sont les mieux notés. Les soins à filtres solaires sont les moins bien notés.",
    },
    {
      question: "Eliza Jones hyaluronic acid, ça vaut quoi ?",
      reponse:
        "Le sérum visage et cou à l'acide hyaluronique existe en deux formules dans notre base. La formule courte, sans parfum, obtient 16,25 sur 20. L'autre, avec parfum et deux émulsifiants orange, obtient 11,63 sur 20. Scanne le code-barres de ton flacon pour savoir laquelle tu as.",
    },
    {
      question: "Eliza Jones crème avis ?",
      reponse:
        "Tout dépend de la crème. La crème visage aux céramides obtient 16,53 sur 20, l'une des meilleures notes de la marque. La crème ultra-hydratante à l'acide hyaluronique obtient 12,06. Les crèmes à la vitamine C, qui contiennent des filtres solaires classés rouges, descendent sous 8 dans notre base.",
    },
    {
      question: "Eliza Jones super booster age defense utilisation ?",
      reponse:
        "Ce sérum contient du rétinol : applique-le le soir, sur peau sèche, deux ou trois fois par semaine au début, puis plus souvent si ta peau le supporte. Mets une crème solaire le lendemain matin. Enceinte ou en cas de doute, demande conseil à ton pharmacien avant de l'utiliser.",
    },
  ],
  notes: [
    { produit: "Eliza Jones, Super Booster Age Defense Serum (30 ml)", ean: "8719238028480", note: 16.66, releveeLe: "2027-01-01" },
    { produit: "Eliza Jones, Ceramide Face Cream", ean: "8719238042165", note: 16.53, releveeLe: "2027-01-01" },
    { produit: "Eliza Jones, Super Booster anti-imperfections", ean: "8719827011428", note: 16.33, releveeLe: "2027-01-01" },
    { produit: "Eliza Jones, Hyaluronic Acid Face & Neckline Serum (formule A)", ean: "8719238041892", note: 16.25, releveeLe: "2027-01-01" },
    { produit: "Eliza Jones, Hyaluronic Acid Ultra Hydrating Face Cream", ean: "8719238042288", note: 12.06, releveeLe: "2027-01-01" },
    { produit: "Eliza Jones, Hyaluronic Acid Face & Neckline Serum (formule B)", ean: "8719238042073", note: 11.63, releveeLe: "2027-01-01" },
    { produit: "Eliza Jones, Super Booster Brightening", ean: "8719238042400", note: 7.82, releveeLe: "2027-01-01" },
    { produit: "Eliza Jones, Gouttes Protectrices Quotidiennes SPF 30", ean: "8719238047832", note: 3.48, releveeLe: "2027-01-01" },
    { produit: "The Ordinary, Acide Hyaluronique 2% + B5 (30 ml)", ean: "0769915233728", note: 12.05, releveeLe: "2027-01-01" },
  ],
};

export default article;
