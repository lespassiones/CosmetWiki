import type { Article } from "@/contenu/articles";

/**
 * Publié le 26/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz et célébrités » (`sol-de-janeiro-avis`
 * sort de la fenêtre des dix derniers) : le cadeau beauté le plus offert de la
 * saison, d'une grande marque de pharmacie, le lendemain de Noël. Aucune
 * célébrité nommée.
 *
 * Volumes (Planificateur, France, toutes les langues) : « huile prodigieuse
 * nuxe » 1 k à 10 k, +900 % sur trois mois (15/12/2026) ; « huile
 * prodigieuse », « nuxe huile prodigieuse avis » 100 à 1 k (15/12/2026) ;
 * « huile prodigieuse or » 100 à 1 k, +900 % (25/12/2026). Moins de 60 jours :
 * pas de nouvelle mesure.
 * Suggestions Google du 26/12/2026 : « huile prodigieuse nuxe composition »,
 * « … cheveux », « … avis », « … avis que choisir », « huile prodigieuse or
 * nuxe avis », « … utilisation », « … florale », « … neroli ».
 * Premiers résultats : la marque, les parfumeries et les pharmacies en ligne
 * (fiches produit, avis clients) ; aucune ne compare les listes des versions.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives Nuxe dont le nom
 * contient « huile prodigieuse », relevé du 26/12/2026 : 80 fiches ; 66
 * listent bien une huile (les 14 autres affichent la liste d'un parfum, d'un
 * gel douche ou d'une crème du coffret) ; 15 contiennent CASTOR OIL/IPDI
 * COPOLYMER (versions Or et coffrets Or, médiane 12,18), 51 non (médiane
 * 16,33). Le polymère est dans 497 produits de la base.
 * Couleurs (`cosme_check.ingredients`) : COCO-CAPRYLATE/CAPRATE, MACADAMIA
 * INTEGRIFOLIA SEED OIL, MICA, CAMELLIA OLEIFERA SEED OIL vert ; PARFUM,
 * CI 77891, CI 77491 jaune ; CASTOR OIL/IPDI COPOLYMER orange.
 * Sources : fiche Huile Prodigieuse Or de la marque ; règlement (CE)
 * 1223/2009 (article 19, liste des ingrédients sur l'emballage).
 */
const article: Article = {
  slug: "huile-prodigieuse-nuxe",
  titre: "L'Huile Prodigieuse reçue à Noël ? Si elle brille, sa note tombe de 16,48 à 12,25",
  titreSeo: "Huile Prodigieuse Nuxe : avis, Or ou classique",
  resume:
    "L'Huile Prodigieuse classique de Nuxe est notée 16,48. La version Or, à paillettes, tombe à 12,25 à cause d'un seul ingrédient. Voici lequel.",
  chapo:
    "L'Huile Prodigieuse de Nuxe a une très bonne composition : 16,48 pour la classique. La version Or, celle qui fait briller la peau, descend à 12,25. ++Un seul ingrédient fait la différence.++",
  publieLe: "2026-12-26",
  modifieLe: "2026-12-26",
  minutes: 3,
  theme: "Huile Prodigieuse Nuxe",
  motsCles: [
    "huile prodigieuse nuxe",
    "huile prodigieuse",
    "huile prodigieuse nuxe composition",
    "huile prodigieuse nuxe avis",
    "huile prodigieuse or",
    "huile prodigieuse or nuxe avis",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/huile-prodigieuse-nuxe.webp",
    alt: "La lumière du soleil traverse un flacon d'huile cosmétique et dessine des reflets dorés.",
    largeur: 1200,
    hauteur: 899,
    credit: "Mariojan photo, via Wikimedia Commons",
    licence: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Optical_caustic_Cosmetic_oil_bottle_in_the_sun_mj.jpg",
  },
  blocs: [
    { type: "h2", texte: "L'Huile Prodigieuse de Nuxe, c'est quoi ?" },
    {
      type: "p",
      texte:
        "C'est une ==huile sèche== : un mélange d'huiles végétales et d'émollients légers qui pénètre vite, sans film gras. On la met sur le visage, le corps et les cheveux. Elle existe en classique, Riche, Florale, Néroli et Or.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 80, libelle: "fiches « Huile Prodigieuse » dans notre base" },
        { valeur: 16.33, libelle: "note médiane des versions sans paillettes" },
        { valeur: 12.18, libelle: "note médiane des versions Or au polymère" },
      ],
      legende: "Base Cosme Check, fiches actives Nuxe, relevé du 2026-12-26.",
    },

    { type: "h2", texte: "Pourquoi la version Or a-t-elle une note plus basse ?" },
    {
      type: "p",
      texte:
        "La liste INCI, c'est la liste officielle des ingrédients, du plus dosé au moins dosé. Celle de l'Or reprend les huiles de la classique, puis ajoute des nacres (le mica et deux pigments) et un ==polymère==. C'est une grosse molécule de synthèse, faite d'huile de ricin liée à un composé chimique, l'IPDI. Les nacres restent bien notées. Le polymère, classé orange, fait chuter la note.",
    },
    {
      type: "inci",
      produit: "Nuxe, Huile Prodigieuse Or (100 ml)",
      ingredients: [
        { nom: "Coco-Caprylate/Caprate", couleur: "vert", position: 1 },
        { nom: "Macadamia Integrifolia Seed Oil", couleur: "vert", position: 2 },
        { nom: "Mica", couleur: "vert", position: 7, note: "La nacre qui fait briller." },
        { nom: "Parfum", couleur: "jaune", position: 9 },
        { nom: "Castor Oil/IPDI Copolymer", couleur: "orange", position: 11, note: "Absent de la classique.", vedette: true },
        { nom: "CI 77891", couleur: "jaune", position: 12, note: "Un pigment blanc." },
        { nom: "CI 77491", couleur: "jaune", position: 16, note: "Un pigment rouge." },
      ],
      legende: "Liste de la fiche 3264680009778, base Cosme Check, couleurs de l'app, relevé du 2026-12-26.",
    },
    {
      type: "appli",
      titre: "Classique ou dorée ? L'app lit ton flacon",
      points: [
        "Scanne le code-barres : la liste de ton flacon s'affiche.",
        "L'ingrédient orange saute aux yeux.",
        "La note de la composition tombe en dix secondes.",
      ],
      ecran: {
        produit: "Nuxe, Huile Prodigieuse Or",
        note: 12.25,
        lignes: [
          { nom: "Macadamia Integrifolia Seed Oil", couleur: "vert" },
          { nom: "Mica", couleur: "vert" },
          { nom: "Parfum", couleur: "jaune" },
          { nom: "Castor Oil/IPDI Copolymer", couleur: "orange" },
        ],
      },
    },

    { type: "h2", texte: "Quelle Huile Prodigieuse est la mieux notée ?" },
    {
      type: "p",
      texte:
        "Toutes les versions sans polymère se tiennent dans un mouchoir de poche. Même l'ancienne Or, vendue avant l'arrivée du polymère, faisait 16,22.",
    },
    {
      type: "barres",
      titre: "Six Huiles Prodigieuses, six notes",
      sur: 20,
      barres: [
        { libelle: "Classique", valeur: 16.48 },
        { libelle: "Riche", valeur: 16.39 },
        { libelle: "Florale", valeur: 16.33 },
        { libelle: "Ancienne Or", valeur: 16.22 },
        { libelle: "Néroli", valeur: 16.01 },
        { libelle: "Or actuelle", valeur: 12.25 },
      ],
      legende: "Base Cosme Check, flacons de 100 ml (50 ml pour l'ancienne Or), notes relevées le 2026-12-26.",
    },

    { type: "h2", texte: "Comment savoir quelle version est dans ton coffret ?" },
    {
      type: "p",
      texte:
        "Dans notre base, 14 fiches de coffrets affichent la liste d'un autre produit de la boîte, souvent le parfum ou le [gel douche](/blog/huile-de-douche). La loi impose la liste sur l'emballage ([règlement (CE) 1223/2009](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32009R1223), article 19) : lis celle du flacon lui-même.",
    },
    {
      type: "etapes",
      titre: "Le flacon en main, en 3 gestes",
      etapes: [
        { titre: "Prends le flacon, pas la boîte", texte: "Sa liste à lui est collée dessus.", picto: "flacon" },
        { titre: "Cherche Mica vers la 7e place", texte: "Il est là : c'est une version Or.", picto: "loupe" },
        { titre: "Cherche Castor Oil/IPDI Copolymer", texte: "Absent ? C'est une formule sans polymère.", picto: "coche" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "La classique fait mieux que la dorée : les paillettes ne changent rien au soin. Pour les autres cadeaux, apprends à [lire une liste INCI](/blog/liste-inci), vois ce que cachent les [coffrets beauté](/blog/coffret-beaute) et la [Magic Cream de Charlotte Tilbury](/blog/charlotte-tilbury-magic-cream).",
    },
  ],
  faq: [
    {
      question: "Huile prodigieuse nuxe composition ?",
      reponse:
        "La classique commence par un émollient léger (Coco-Caprylate/Caprate), l'huile de macadamia, un deuxième émollient et un triglycéride, puis des huiles d'amande douce, de noisette, de camélia, de tsubaki, d'argan, de bourrache et de tournesol. Viennent ensuite la vitamine E, un extrait de romarin, le parfum et quatre allergènes de parfum. Notée 16,48 dans Cosme Check.",
    },
    {
      question: "Huile prodigieuse or nuxe avis ?",
      reponse:
        "Côté composition, l'Huile Prodigieuse Or actuelle est notée 12,25 dans Cosme Check, contre 16,48 pour la classique. Elle garde les mêmes huiles et ajoute des nacres bien notées, mais aussi un polymère classé orange, le Castor Oil/IPDI Copolymer. L'ancienne Or, sans ce polymère, faisait 16,22. Vérifie la liste de ton flacon.",
    },
    {
      question: "Huile prodigieuse nuxe cheveux ?",
      reponse:
        "Oui, la marque la présente comme une huile pour le visage, le corps et les cheveux. Sur les cheveux, une ou deux gouttes suffisent, sur les longueurs et les pointes, sur cheveux secs ou humides. Évite les racines, qui regraissent vite. La version Or laisse des reflets dorés : la classique convient mieux au quotidien.",
    },
  ],
  notes: [
    { produit: "Nuxe, Huile Prodigieuse Huile Sèche Multi-fonctions (100 ml)", ean: "3264680036637", note: 16.48, releveeLe: "2026-12-26" },
    { produit: "Nuxe, Huile Prodigieuse Riche (100 ml)", ean: "3264680018886", note: 16.39, releveeLe: "2026-12-26" },
    { produit: "Nuxe, Huile Prodigieuse Florale (100 ml)", ean: "3264680015946", note: 16.33, releveeLe: "2026-12-26" },
    { produit: "Nuxe, Huile Prodigieuse Or, ancienne formule (50 ml)", ean: "3264680002021", note: 16.22, releveeLe: "2026-12-26" },
    { produit: "Nuxe, Huile Prodigieuse Néroli (100 ml)", ean: "3264680024993", note: 16.01, releveeLe: "2026-12-26" },
    { produit: "Nuxe, Huile Prodigieuse Or (100 ml)", ean: "3264680009778", note: 12.25, releveeLe: "2026-12-26" },
  ],
};

export default article;
