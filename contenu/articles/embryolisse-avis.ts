import type { Article } from "@/contenu/articles";

/**
 * Publié le 20/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « comparatifs » (`meilleure-creme-mains`
 * sortait de la fenêtre des dix derniers, qui n'avait plus de comparatif).
 * Une grande marque de pharmacie dans la requête (leçon des grandes
 * marques, leçon des articles génériques).
 *
 * Volumes (Planificateur, « Trouver de nouveaux mots clés », 20/12/2026,
 * France, French) : « embryolisse avis », « avis embryolisse », « avis sur
 * embryolisse » 1 k à 10 k ; « embryolisse » 10 k à 100 k (15/12/2026) ;
 * « embryolisse dupe » non rendu (trop petit).
 * Suggestions Google : « embryolisse avis composition / dermatologue / peau
 * grasse / creme » ; « embryolisse c'est quoi » ; « cerave ou embryolisse »,
 * « embryolisse ou erborian / typology / svr » ; « embryolisse lait crème
 * concentré 75ml / avis / multi fonctions ».
 * Premiers résultats sur « embryolisse lait-crème concentré avis
 * composition » : Vidal, Pharma GDD, INCIDecoder, Que Choisir, Notino.
 * Aucun ne compare la gamme Embryolisse ni d'autres crèmes cultes.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives de la marque
 * Embryolisse, relevé du 20/12/2026 : 151 fiches, note médiane 11,71 ;
 * PARAFFINUM LIQUIDUM dans 36 (médiane 7,46), absente des 115 autres
 * (médiane 12,02) ; 14 fiches « Lait-crème Concentré », de 7,29 à 7,46.
 * Couleurs (`cosme_check.ingredients`) : AQUA, STEARIC ACID, CERA ALBA,
 * CETYL PALMITATE, BUTYROSPERMUM PARKII BUTTER, ALOE, HYDROLYZED SOY
 * PROTEIN, CAPRYLIC/CAPRIC TRIGLYCERIDE, GLYCERIN vert ; PARFUM, PROPYLENE
 * GLYCOL, POLYACRYLAMIDE jaune ; PARAFFINUM LIQUIDUM, TRIETHANOLAMINE,
 * STEARETH-10, C13-14 ISOPARAFFIN, LAURETH-7 orange.
 * Sources lues ce jour : page « About Embryolisse » de la marque (1950,
 * hôpital Saint-Louis), Que Choisir (fiche du Lait-Crème Concentré).
 */
const article: Article = {
  slug: "embryolisse-avis",
  titre: "Désolé, mais la crème culte d'Embryolisse n'est pas la meilleure de sa propre marque : 7,46 contre 16,62",
  titreSeo: "Embryolisse avis : la crème culte notée 7,46",
  resume:
    "Embryolisse avis : le Lait-Crème Concentré a 7,46, son petit frère Sensitive 16,62. Ce qui change dans la liste, et six crèmes cultes notées à côté.",
  chapo:
    "Le Lait-Crème Concentré d'Embryolisse est une bonne crème riche, mais pas la mieux notée de sa marque : ++7,46 contre 16,62 pour le Lait-crème Sensitive.++ La différence tient en cinq ingrédients. On a lu les 151 fiches de la marque.",
  publieLe: "2026-12-20",
  modifieLe: "2026-12-20",
  minutes: 3,
  theme: "Embryolisse",
  motsCles: [
    "embryolisse avis",
    "avis embryolisse",
    "embryolisse lait crème concentré",
    "embryolisse avis composition",
    "embryolisse c'est quoi",
    "cerave ou embryolisse",
    "embryolisse peau grasse",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/embryolisse-avis.webp",
    alt: "Une personne en peignoir blanc prend une noisette de crème blanche dans un petit pot ouvert.",
    largeur: 1200,
    hauteur: 800,
    credit: "Shixart1985, via Wikimedia Commons",
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Person_applies_cream_for_skin_from_a_jar_closeup.jpg",
  },
  blocs: [
    { type: "h2", texte: "Embryolisse, c'est quoi ?" },
    {
      type: "p",
      texte:
        "Embryolisse est une marque française de pharmacie, née en 1950 autour d'une seule crème : le Lait-Crème Concentré ([histoire racontée par la marque](https://us.embryolisse.com/pages/about-embryolisse)). Les maquilleurs l'adorent comme base de teint. Mais une marque, ce n'est pas une formule : ses produits ne se ressemblent pas.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 151, libelle: "produits Embryolisse dans notre base" },
        { valeur: 36, libelle: "contiennent de l'huile minérale, note médiane 7,46", couleur: "orange" },
        { valeur: 115, libelle: "n'en ont pas, note médiane 12,02" },
      ],
      legende: "Base Cosme Check, fiches actives de la marque Embryolisse, relevé du 2026-12-20.",
    },

    { type: "h2", texte: "Pourquoi le Lait-Crème Concentré n'a-t-il que 7,46 ?" },
    {
      type: "p",
      texte:
        "Pas à cause d'un ingrédient rouge : il n'en a aucun. La note baisse parce que cinq ingrédients sont orange. Il y a une **huile minérale**, issue du pétrole, comme la [vaseline](/blog/vaseline). Il y a aussi deux **émulsifiants éthoxylés**, des liants fabriqués avec un gaz, l'oxyde d'éthylène.",
    },
    {
      type: "inci",
      produit: "Embryolisse, Lait-crème Concentré",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Paraffinum Liquidum", couleur: "orange", position: 2, note: "L'huile minérale, juste après l'eau.", vedette: true },
        { nom: "Triethanolamine", couleur: "orange", position: 6, note: "Règle le pH de la crème." },
        { nom: "Cera Alba", couleur: "vert", position: 7, note: "La cire d'abeille." },
        { nom: "Butyrospermum Parkii Butter", couleur: "vert", position: 10, note: "Le beurre de karité." },
        { nom: "Steareth-10", couleur: "orange", position: 13 },
        { nom: "C13-14 Isoparaffin", couleur: "orange", position: 15 },
        { nom: "Parfum", couleur: "jaune", position: 16 },
        { nom: "Laureth-7", couleur: "orange", position: 17 },
      ],
      legende: "Liste de la fiche 3350900005917, base Cosme Check, couleurs de l'app, relevé du 2026-12-20.",
    },
    {
      type: "appli",
      titre: "Ta crème Embryolisse, l'app te dit laquelle c'est",
      points: [
        "Scanne le tube : la liste s'affiche, ingrédient par ingrédient.",
        "L'huile minérale et les émulsifiants orange ressortent à leur vraie place.",
        "La note tombe en dix secondes, même pour deux tubes qui se ressemblent.",
      ],
      ecran: {
        produit: "Embryolisse, Lait-crème Concentré",
        note: 7.46,
        lignes: [
          { nom: "Aqua", couleur: "vert" },
          { nom: "Paraffinum Liquidum", couleur: "orange" },
          { nom: "Cera Alba", couleur: "vert" },
          { nom: "Laureth-7", couleur: "orange" },
        ],
      },
    },

    { type: "h2", texte: "Embryolisse ou une autre crème : laquelle choisir ?" },
    {
      type: "p",
      texte:
        "Dans la même marque, le Lait-crème Sensitive garde la cire et le karité, mais remplace l'huile minérale par des huiles végétales. Résultat : aucun orange, et plus du double de points.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Lait-crème Concentré",
        points: ["Huile minérale en 2e place.", "Cinq ingrédients orange, du parfum.", "Texture riche, base de teint culte."],
      },
      apres: {
        titre: "Lait-crème Sensitive",
        points: ["Huiles végétales et glycérine.", "Aucun ingrédient orange, sans parfum.", "Même cire d'abeille, même karité."],
      },
      legende: "Base Cosme Check, fiches 3350900005917 et 3350900001681, relevé du 2026-12-20.",
    },
    {
      type: "barres",
      titre: "Sept crèmes cultes, sept notes",
      sur: 20,
      barres: [
        { libelle: "Embryolisse, Lait-crème Sensitive", valeur: 16.62 },
        { libelle: "Embryolisse, Lait-crème Fluide+", valeur: 16.49 },
        { libelle: "Weleda, Skin Food", valeur: 16.14 },
        { libelle: "CeraVe, Baume hydratant", valeur: 12.09 },
        { libelle: "La Roche-Posay, Cicaplast Baume B5", valeur: 11.54 },
        { libelle: "Nivea, Crème (boîte bleue)", valeur: 11.32 },
        { libelle: "Embryolisse, Lait-crème Concentré", valeur: 7.46 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-20. Une même crème peut avoir plusieurs fiches selon le format.",
    },

    { type: "h2", texte: "Comment choisir sa crème Embryolisse en magasin ?" },
    {
      type: "etapes",
      titre: "En rayon, en 3 gestes",
      etapes: [
        { titre: "Retourne le tube", texte: "La liste des ingrédients, la liste INCI, est au dos.", picto: "flacon" },
        { titre: "Regarde la 2e ligne", texte: "Paraffinum Liquidum juste après l'eau ? C'est la formule à l'huile minérale.", picto: "loupe" },
        { titre: "Un doute ? Scanne-le", texte: "Les tubes se ressemblent, les notes non.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le Lait-Crème Concentré n'a rien de dangereux : il est juste moins bien formulé que ses voisins. Compare-le à [la crème Nivea](/blog/creme-nivea-composition) ou à [la crème CeraVe](/blog/cerave-creme-hydratante), et lis notre [classement des crèmes hydratantes](/blog/meilleures-cremes-hydratantes-visage).",
    },
  ],
  faq: [
    {
      question: "Embryolisse c'est quoi ?",
      reponse:
        "C'est une marque française de soins vendue en pharmacie, née en 1950 autour du Lait-Crème Concentré, une crème riche à la cire d'abeille et au karité. La marque compte aujourd'hui 151 produits dans notre base, des crèmes au maquillage, et leurs formules sont très différentes les unes des autres.",
    },
    {
      question: "Embryolisse avis composition ?",
      reponse:
        "Le Lait-Crème Concentré n'a aucun ingrédient rouge, mais cinq ingrédients orange, dont une huile minérale en deuxième place et deux émulsifiants éthoxylés. Notre base lui donne 7,46 sur 20. Le Lait-crème Sensitive, de la même marque, garde la cire et le karité sans huile minérale : 16,62.",
    },
    {
      question: "Embryolisse avis peau grasse ?",
      reponse:
        "Le Lait-Crème Concentré est riche : sur une peau grasse, il peut sembler lourd. La marque a un Soin Hydratant Matifiant, noté 16,12 dans notre base, plus adapté. Une peau grasse qui a beaucoup de boutons ou des marques mérite l'avis d'un dermatologue ou d'un pharmacien.",
    },
    {
      question: "CeraVe ou Embryolisse ?",
      reponse:
        "Ça dépend de la crème. Le Baume hydratant CeraVe a 12,09 dans notre base, au-dessus du Lait-Crème Concentré (7,46) mais sous le Lait-crème Sensitive d'Embryolisse (16,62). CeraVe mise sur les céramides, Embryolisse sur la cire et le karité : lis la liste plutôt que le nom.",
    },
  ],
  notes: [
    { produit: "Embryolisse, Lait-crème Concentré Multi-fonctions", ean: "3350900005917", note: 7.46, releveeLe: "2026-12-20" },
    { produit: "Embryolisse, Lait-crème Sensitive Multi-fonctions (100 ml)", ean: "3350900001681", note: 16.62, releveeLe: "2026-12-20" },
    { produit: "Embryolisse, Lait-crème Fluide+ Multi-fonctions (75 ml)", ean: "3350900002596", note: 16.49, releveeLe: "2026-12-20" },
    { produit: "Embryolisse, Soin Hydratant Matifiant (50 ml)", ean: "3350900002626", note: 16.12, releveeLe: "2026-12-20" },
    { produit: "Weleda, Skin Food Soin Réparateur", ean: "3596200077531", note: 16.14, releveeLe: "2026-12-20" },
    { produit: "CeraVe, Baume Hydratant Peaux Sèches à Très Sèches (454 g)", ean: "3337875597388", note: 12.09, releveeLe: "2026-12-20" },
    { produit: "La Roche-Posay, Cicaplast Baume B5 (40 ml)", ean: "3337872412998", note: 11.54, releveeLe: "2026-12-20" },
    { produit: "Nivea, Crème Hydratante Visage, Corps et Mains (150 ml)", ean: "4005808166190", note: 11.32, releveeLe: "2026-12-20" },
  ],
};

export default article;
