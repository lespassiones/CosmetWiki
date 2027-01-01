import type { Article } from "@/contenu/articles";

/**
 * Publié le 19/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « routines » (`creme-peau-sensible`
 * sortait de la fenêtre des dix derniers, la famille tombait à 1 sur 2) : la
 * crème de l'hiver, avec une grande marque dans la requête (leçon des
 * articles génériques).
 *
 * Volumes (Planificateur, 19/12/2026, France, toutes les langues) :
 * « cold cream », « cold cream avène » 1 k à 10 k ; « crème mixa », « mixa
 * crème visage », « nuxe rêve de miel » 1 k à 10 k ; « crème visage hiver »,
 * « crème visage froid », « crème grand froid » 10 à 100.
 * Suggestions Google : « cold cream avene composition », « … avis », « … 100ml »,
 * « cold cream c'est quoi », « cold cream visage et corps », « cold cream
 * uriage », « … la roche posay », « … weleda », « … bébé ».
 * Premiers résultats sur « cold cream avène avis composition » : Vidal, Que
 * Choisir, pharmacies en ligne, INCIDecoder ; aucun ne compare la gamme ni
 * les autres marques.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives dont le nom
 * contient « cold cream », relevé du 19/12/2026 : 212 fiches, 59 marques,
 * note médiane 11,87 ; cire d'abeille (CERA ALBA ou beeswax) 162 (76,4 %) ;
 * note de 15 ou plus 70 (33 %) ; sous 10, 78 (36,8 %). Couleurs
 * (`cosme_check.ingredients`) : AQUA, CERA ALBA, GLYCERYL STEARATE, CETYL
 * ALCOHOL, CETYL PALMITATE vert ; PARFUM jaune ; PARAFFINUM LIQUIDUM, C20-40
 * PARETH-10 orange ; BHT, CYCLOPENTASILOXANE, CYCLOHEXASILOXANE rouge.
 * Sources lues ce jour : Wikipédia (cold cream), règlement (UE) 2022/2195.
 * Une deuxième fiche du pot Avène Cold Cream (3282770145779), même liste,
 * est notée 2,12 : non citée, signalée dans le rapport.
 */
const article: Article = {
  slug: "cold-cream",
  titre: "Arrête de choisir ton cold cream sur le nom : chez Avène, il va de 1,25 à 16,72",
  titreSeo: "Cold cream : c'est quoi, et lequel choisir ?",
  resume:
    "Un cold cream, c'est de la cire d'abeille, de l'huile et de l'eau. Sur 212 produits qui portent ce nom, un sur trois passe sous 10. Lis la liste.",
  chapo:
    "Un cold cream, c'est une crème de cire d'abeille, d'huile et d'eau, qui protège la peau du froid. Mais le nom n'est pas protégé : ++chez Avène, il va de 1,25 à 16,72.++ Voici ce qu'il faut lire avant d'acheter.",
  publieLe: "2026-12-19",
  modifieLe: "2027-01-01",
  minutes: 3,
  theme: "Cold cream",
  motsCles: [
    "cold cream",
    "cold cream avène",
    "cold cream avène composition",
    "cold cream c'est quoi",
    "cold cream visage",
    "cold cream uriage",
    "cold cream la roche posay",
    "crème visage hiver",
  ],
  categorie: "Routines",
  couverture: {
    src: "/image/blog/cold-cream.webp",
    alt: "Un bocal ouvert de baume maison jaune pâle à la cire d'abeille, posé sur une planche en bois.",
    largeur: 1023,
    hauteur: 767,
    credit: "HealthHomeHappy.com, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/39794839@N03/4819442821",
  },
  blocs: [
    { type: "h2", texte: "C'est quoi, un cold cream ?" },
    {
      type: "p",
      texte:
        "Un cold cream, c'est une émulsion de cire d'abeille, d'huile et d'eau, une recette vieille de près de 2 000 ans ([Wikipédia](https://en.wikipedia.org/wiki/Cold_cream)). La cire laisse un film qui protège la peau du vent et du froid. Mais le nom n'est pas réservé : chaque marque met ce qu'elle veut derrière.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 212, libelle: "produits « cold cream » dans notre base" },
        { valeur: 76.4, unite: "%", libelle: "contiennent bien de la cire d'abeille" },
        { valeur: 36.8, unite: "%", libelle: "ont une note sous 10", couleur: "orange" },
      ],
      legende: "Base Cosme Check, fiches actives dont le nom contient « cold cream », relevé du 2026-12-19.",
    },

    { type: "h2", texte: "Pourquoi le Cold Cream Crème d'Avène n'a-t-il que 6,83 ?" },
    {
      type: "p",
      texte:
        "À cause de deux ingrédients. En premier, une **huile minérale**, issue du pétrole, classée orange, comme la [vaseline](/blog/vaseline). Et en 6e place, le **BHT**, un conservateur que Cosme Check classe rouge par prudence ; l'Europe l'autorise jusqu'à 0,8 % dans une crème ([règlement (UE) 2022/2195](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32022R2195)).",
    },
    {
      type: "inci",
      produit: "Avène, Cold Cream Crème",
      ingredients: [
        { nom: "Paraffinum Liquidum", couleur: "orange", position: 1, note: "Une huile minérale, en premier." },
        { nom: "Aqua", couleur: "vert", position: 2 },
        { nom: "Cera Alba", couleur: "vert", position: 3, note: "La cire d'abeille du cold cream." },
        { nom: "Glyceryl Stearate", couleur: "vert", position: 4 },
        { nom: "Cetyl Alcohol", couleur: "vert", position: 5 },
        { nom: "BHT", couleur: "rouge", position: 6, note: "Le conservateur qui fait chuter la note.", vedette: true },
        { nom: "C20-40 Pareth-10", couleur: "orange", position: 7 },
        { nom: "Parfum", couleur: "jaune", position: 10 },
      ],
      legende: "Liste de la fiche 3282779002721, base Cosme Check, couleurs de l'app, relevé du 2026-12-19.",
    },
    {
      type: "barres",
      titre: "Avène : un nom, quatre notes",
      sur: 20,
      barres: [
        { libelle: "Cold Cream Nutrition, stick lèvres", valeur: 16.72 },
        { libelle: "Cold Cream, crème mains concentrée", valeur: 16.52 },
        { libelle: "Cold Cream Crème", valeur: 6.83 },
        { libelle: "Cold Cream, lait corporel", valeur: 1.25 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-19. Le lait corporel contient deux silicones classés rouges.",
    },
    {
      type: "appli",
      titre: "Ton cold cream, l'app le lit en dix secondes",
      points: [
        "Scanne le pot : la liste s'affiche, ingrédient par ingrédient.",
        "Le BHT ou l'huile minérale ressortent en couleur, à leur vraie place.",
        "La note de la composition tombe tout de suite.",
      ],
      ecran: {
        produit: "Avène, Cold Cream Crème",
        note: 6.83,
        lignes: [
          { nom: "Paraffinum Liquidum", couleur: "orange" },
          { nom: "Aqua", couleur: "vert" },
          { nom: "Cera Alba", couleur: "vert" },
          { nom: "BHT", couleur: "rouge" },
        ],
      },
    },

    { type: "h2", texte: "Quel cold cream choisir pour le visage ?" },
    {
      type: "p",
      texte:
        "Un cold cream sans BHT ni silicone rouge. Celui de La Roche-Posay n'a que quatre ingrédients, huile minérale comprise. Les mieux notés remplacent l'huile minérale par des huiles végétales ou du squalane.",
    },
    {
      type: "barres",
      titre: "Sept cold creams, sept notes",
      sur: 20,
      barres: [
        { libelle: "Uriage, Cold Cream crème protectrice", valeur: 16.49 },
        { libelle: "Bioderma, ABCDerm Cold Cream visage", valeur: 16.41 },
        { libelle: "Bio Beauté by Nuxe, Cold Cream visage", valeur: 16.25 },
        { libelle: "La Roche-Posay, Cold Cream Naturel", valeur: 11.93 },
        { libelle: "Mixa bébé, crème multi-confort Cold Cream", valeur: 11.65 },
        { libelle: "Weleda, Cold Cream", valeur: 11.51 },
        { libelle: "Avène, Cold Cream Crème", valeur: 6.83 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-19. Une même gamme peut avoir plusieurs formules selon le format et le pays.",
    },

    { type: "h2", texte: "Comment utiliser un cold cream en hiver ?" },
    {
      type: "p",
      texte: "En dernier, sur une peau propre, et seulement là où elle tire. C'est une crème riche : sur une peau grasse, une noisette suffit.",
    },
    {
      type: "etapes",
      titre: "Le cold cream, en 4 gestes",
      etapes: [
        { titre: "Lis la liste", texte: "Cherche Cera Alba, et vérifie qu'il n'y a ni BHT ni silicone rouge.", picto: "loupe" },
        { titre: "Après la douche", texte: "Sur une peau encore un peu humide, dans les cinq minutes.", picto: "goutte" },
        { titre: "Une noisette", texte: "Chauffe-la entre les doigts, puis tapote les joues et le nez.", picto: "main" },
        { titre: "Avant de sortir", texte: "Le film de cire protège du vent et du froid.", picto: "flacon" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "« Cold cream » est une recette, pas un label : la liste dit tout. Pour les lèvres, suis nos gestes contre [les lèvres gercées](/blog/levres-gercees) ; pour le visage, ceux contre [la peau sèche](/blog/peau-seche-visage) ; et pour la douche, lis d'abord [ton huile de douche](/blog/huile-de-douche).",
    },
  ],
  faq: [
    {
      question: "Cold cream c'est quoi ?",
      reponse:
        "C'est une crème riche faite de cire d'abeille, d'huile et d'eau. La cire laisse sur la peau un film qui la protège du froid et du vent. La recette est très ancienne, mais le nom n'est pas réglementé : chaque marque choisit son huile, minérale ou végétale, et ses conservateurs.",
    },
    {
      question: "Cold cream Avène composition ?",
      reponse:
        "Le Cold Cream Crème d'Avène commence par une huile minérale, puis l'eau thermale et la cire d'abeille. On y trouve aussi du BHT et du parfum. Notre base lui donne 6,83 sur 20. La crème mains concentrée de la même gamme, sans huile minérale ni BHT, monte à 16,52.",
    },
    {
      question: "Peut-on mettre du cold cream visage et corps ?",
      reponse:
        "Oui, la plupart des cold creams s'appliquent sur le visage comme sur le corps, surtout les zones qui tirent : joues, mains, coudes. Sur une peau grasse ou qui a des boutons, garde-le pour les zones sèches. Une peau qui craque ou démange malgré tout mérite l'avis d'un dermatologue ou d'un pharmacien.",
    },
  ],
  notes: [
    { produit: "Avène, Cold Cream Crème", ean: "3282779002721", note: 6.83, releveeLe: "2026-12-19" },
    { produit: "Avène, Cold Cream Nutrition Stick Lèvres Nutrition et Protection (2 x 4 g)", ean: "3282770149401", note: 16.72, releveeLe: "2026-12-19" },
    { produit: "Avène, Cold Cream Crème Mains Concentrée (50 ml)", ean: "3282779370028", note: 16.52, releveeLe: "2026-12-19" },
    { produit: "Avène, Cold Cream Lait Corporel Nourrissant (400 ml)", ean: "3282779038096", note: 1.25, releveeLe: "2026-12-19" },
    { produit: "Uriage, Cold Cream Crème Protectrice (100 ml)", ean: "3661434010156", note: 16.49, releveeLe: "2026-12-19" },
    { produit: "Bioderma, ABCDerm Cold Cream Crème Visage", ean: "3401396935711", note: 16.41, releveeLe: "2026-12-19" },
    { produit: "Bio Beauté by Nuxe, Cold cream Crème visage haute nutrition", ean: "3264680004971", note: 16.25, releveeLe: "2026-12-19" },
    { produit: "La Roche-Posay, Cold Cream Naturel", ean: "3433422407886", note: 11.93, releveeLe: "2026-12-19" },
    { produit: "Mixa bébé, Crème Multi-confort Cold Cream", ean: "3600550806038", note: 11.65, releveeLe: "2026-12-19" },
    { produit: "Weleda, Cold Cream Crème Visage (30 ml)", ean: "4001638590129", note: 11.51, releveeLe: "2026-12-19" },
  ],
};

export default article;
