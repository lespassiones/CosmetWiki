import type { Article } from "@/contenu/articles";

/**
 * Publié le 21/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz » (`rouge-g-guerlain` sortait de la
 * fenêtre des dix derniers). Buzz de moins de 72 h : Paris Select Book,
 * 19/12/2026, « Topicrem décroche 100 sur 100 sur Yuka avec son soin
 * anti-imperfections » (le Soin Équilibrant AC Control). Une grande marque
 * de pharmacie dans la requête (leçon des grandes marques).
 *
 * Volumes (Planificateur, « Obtenir le volume de recherche », 21/12/2026,
 * France, toutes les langues) : « topicrem » 10 k à 100 k ; « topicrem
 * avis » et « topicrem ac control » 100 à 1 k ; « topicrem ac » et « yuka
 * 100 100 » 10 à 100.
 * Suggestions Google : « topicrem ac control avis / serum / soin
 * equilibrant / soin matifiant » ; « topicrem est ce une bonne marque » ;
 * « topicrem est pour quel type de peau ».
 * Premiers résultats sur « topicrem avis ac control soin équilibrant » :
 * pharmacies en ligne (Pharma GDD, Pharmao, Easypara), Vidal, Que Choisir.
 * Aucun ne compare la gamme ni n'explique la note Yuka.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives de la marque
 * Topicrem, relevé du 21/12/2026 : 181 fiches, note médiane 11,68 ; 46 à
 * 15 ou plus, 73 sous 9 (dont les solaires et soins SPF, de 7,23 à 8,06).
 * Couleurs (`cosme_check.ingredients`) du Soin Équilibrant (3700281705072) :
 * AQUA, DICAPRYLYL CARBONATE, GLYCERIN, CELLULOSE, PROPANEDIOL, BIXA
 * ORELLANA SEED EXTRACT, TOCOPHEROL vert ; 1,2-HEXANEDIOL, PARFUM jaune ;
 * HYDROXYETHYL ACRYLATE/SODIUM ACRYLOYLDIMETHYL TAURATE COPOLYMER,
 * CHLORPHENESIN, POLYLYSINE orange. Le Sérum Intensif (3700281705065) n'a
 * que la chlorphénésine en orange.
 * Sources : Paris Select Book (19/12/2026), aide Yuka (notation des
 * cosmétiques). 
 */
const article: Article = {
  slug: "topicrem-avis",
  titre: "Noté 100 sur Yuka, 12,18 chez nous : le soin Topicrem AC Control n'est même pas le meilleur de sa gamme",
  titreSeo: "Topicrem avis : AC Control, 100 sur Yuka ?",
  resume:
    "Topicrem avis : le soin AC Control noté 100 sur Yuka a 12,18 chez nous, son sérum 16,15. Pourquoi les deux notes diffèrent, et la gamme notée.",
  chapo:
    "Le Soin Équilibrant AC Control de Topicrem a 100 sur 100 dans Yuka, et ++12,18 sur 20 dans Cosme Check.++ Les deux applis ne lisent pas la liste de la même façon. Et dans sa propre gamme, le sérum fait mieux.",
  publieLe: "2026-12-21",
  modifieLe: "2026-12-21",
  minutes: 3,
  theme: "Topicrem",
  motsCles: [
    "topicrem avis",
    "topicrem ac control avis",
    "topicrem ac control",
    "topicrem ac control serum",
    "topicrem ac control soin equilibrant",
    "topicrem yuka",
    "topicrem est ce une bonne marque",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/topicrem-avis.webp",
    alt: "Une personne en peignoir blanc tient un petit pot de crème ouvert et en applique sur son visage du bout du doigt.",
    largeur: 1200,
    hauteur: 800,
    credit: "Shixart1985, via Wikimedia Commons",
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Woman_applies_skin_cream_at_home_closeup.jpg",
  },
  blocs: [
    { type: "h2", texte: "Topicrem AC Control : pourquoi tout le monde en parle ?" },
    {
      type: "p",
      texte:
        "Le Soin Équilibrant AC Control, un fluide pour peaux à imperfections vendu en pharmacie, vient d'obtenir 100 sur 100 dans Yuka ([Paris Select Book, 19/12/2026](https://www.parisselectbook.com/en/2026/12/19/topicrem-scores-100-out-of-100-on-yuka-with-an-anti-blemish-treatment-priced-under-14-euros/)). On a lu sa liste, et les 181 produits Topicrem de notre base.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 100, libelle: "sa note dans Yuka, sur 100, selon Paris Select Book" },
        { valeur: 12.18, libelle: "sa note dans Cosme Check, sur 20 : « Moyen »", couleur: "orange" },
        { valeur: 181, libelle: "produits Topicrem dans notre base, note médiane 11,68" },
      ],
      legende: "Paris Select Book (19/12/2026) ; base Cosme Check, fiches actives de la marque Topicrem, relevé du 2026-12-21.",
    },

    { type: "h2", texte: "Pourquoi 100 dans Yuka et 12,18 dans Cosme Check ?" },
    {
      type: "p",
      texte:
        "Yuka note un produit d'après ==son ingrédient le plus risqué== : si aucun ne lui pose problème, c'est 100 ([aide Yuka](https://help.yuka.io/l/en/article/2t20ixn5y5-evualuation-cosmetic-products)). Cosme Check, lui, compte chaque ingrédient de la liste INCI, la liste officielle au dos. Ici, trois sont orange, c'est-à-dire à surveiller, sans être dangereux.",
    },
    {
      type: "inci",
      produit: "Topicrem, AC Control Soin Équilibrant",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Dicaprylyl Carbonate", couleur: "vert", position: 2, note: "Un émollient léger, non gras." },
        { nom: "Glycerin", couleur: "vert", position: 3 },
        { nom: "Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer", couleur: "orange", position: 4, note: "Un gélifiant plastique." },
        { nom: "1,2-Hexanediol", couleur: "jaune", position: 8 },
        { nom: "Chlorphenesin", couleur: "orange", position: 12, note: "Un conservateur." },
        { nom: "Parfum", couleur: "jaune", position: 14 },
        { nom: "Polylysine", couleur: "orange", position: 20, note: "Un petit polymère de lysine, un acide aminé.", vedette: true },
      ],
      legende: "Liste de la fiche 3700281705072, base Cosme Check, couleurs de l'app, relevé du 2026-12-21.",
    },
    {
      type: "appli",
      titre: "Ton soin noté 100 ailleurs ? L'app te montre le détail",
      points: [
        "Scanne le tube : la liste s'affiche, ingrédient par ingrédient.",
        "Les ingrédients orange ressortent à leur vraie place dans la liste.",
        "La note tombe en dix secondes, pour comparer deux soins d'une même gamme.",
      ],
      ecran: {
        produit: "Topicrem, AC Control Soin Équilibrant",
        note: 12.18,
        lignes: [
          { nom: "Glycerin", couleur: "vert" },
          { nom: "Chlorphenesin", couleur: "orange" },
          { nom: "Parfum", couleur: "jaune" },
          { nom: "Polylysine", couleur: "orange" },
        ],
      },
    },

    { type: "h2", texte: "Quel soin Topicrem AC Control choisir ?" },
    {
      type: "p",
      texte:
        "Dans la même gamme, le Sérum Intensif garde la glycérine et ajoute de la [niacinamide](/blog/niacinamide), la vitamine B3. Il n'a qu'un ingrédient orange : 16,15.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Soin Équilibrant",
        points: ["Trois ingrédients orange.", "Un gélifiant plastique en 4e place.", "Texture fluide, fini non collant."],
      },
      apres: {
        titre: "Sérum Intensif",
        points: ["Un seul ingrédient orange.", "Niacinamide en 4e place.", "Même conservateur, même parfum."],
      },
      legende: "Base Cosme Check, fiches 3700281705072 et 3700281705065, relevé du 2026-12-21.",
    },
    {
      type: "barres",
      titre: "La gamme AC Control, notée",
      sur: 20,
      barres: [
        { libelle: "Masque Purifiant", valeur: 16.33 },
        { libelle: "Sérum Intensif", valeur: 16.15 },
        { libelle: "Eau Micellaire Purifiante", valeur: 16.03 },
        { libelle: "Fluide Matifiant", valeur: 12.44 },
        { libelle: "Soin Équilibrant (100 dans Yuka)", valeur: 12.18 },
        { libelle: "Gel Nettoyant Purifiant", valeur: 12.1 },
        { libelle: "Soin Matifiant", valeur: 11.93 },
      ],
      legende: "Base Cosme Check, gamme Topicrem AC Control, notes relevées le 2026-12-21.",
    },

    { type: "h2", texte: "Comment lire une note de 100 en magasin ?" },
    {
      type: "etapes",
      titre: "En rayon, en 3 gestes",
      etapes: [
        { titre: "Une note n'est pas une autre", texte: "Chaque appli a sa méthode : 100 ailleurs ne veut pas dire parfait.", picto: "alerte" },
        { titre: "Retourne le tube", texte: "Regarde les cinq premiers ingrédients : ce sont les plus dosés.", picto: "loupe" },
        { titre: "Compare dans la gamme", texte: "Scanne deux soins voisins : la note départage.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le Soin Équilibrant n'a rien de dangereux : il est moyen, pas mauvais. Pour comprendre les deux applis, lis notre [match Yuka ou INCI Beauty](/blog/yuka-ou-inci-beauty), et pour les boutons, notre [sélection anti-imperfections](/blog/meilleurs-produits-anti-imperfections).",
    },
  ],
  faq: [
    {
      question: "Topicrem AC Control avis ?",
      reponse:
        "Le Soin Équilibrant AC Control est noté 100 sur 100 dans Yuka, mais 12,18 sur 20 dans Cosme Check, car trois de ses ingrédients sont classés orange chez nous. Dans la même gamme, le Sérum Intensif à la niacinamide fait mieux, avec 16,15, et le Masque Purifiant atteint 16,33.",
    },
    {
      question: "Topicrem AC Control sérum ou soin équilibrant ?",
      reponse:
        "Le sérum a la meilleure liste : niacinamide en quatrième place et un seul ingrédient orange, pour 16,15 dans notre base. Le soin équilibrant a trois ingrédients orange, dont un gélifiant plastique, pour 12,18. Des boutons qui font mal ou laissent des marques méritent l'avis d'un dermatologue ou d'un pharmacien.",
    },
    {
      question: "Topicrem est ce une bonne marque ?",
      reponse:
        "Ça dépend du produit. Sur 181 fiches Topicrem de notre base, la note médiane est 11,68. 46 produits ont 15 ou plus, comme le stick lèvres Hydra+. Mais 73 sont sous 9, dont les solaires et les crèmes avec un SPF (l'indice de protection solaire). Lis la liste plutôt que la marque.",
    },
    {
      question: "Topicrem est pour quel type de peau ?",
      reponse:
        "La marque a une gamme par besoin. AC vise les peaux mixtes à grasses avec des imperfections, Calm+ les peaux sensibles. Hydra+ vise les peaux déshydratées, UR et Da les peaux très sèches, Mela les taches. Les notes varient beaucoup d'une gamme à l'autre : lis la liste avant le nom.",
    },
  ],
  notes: [
    { produit: "Topicrem, AC Control Soin Équilibrant Anti-imperfection (40 ml)", ean: "3700281705072", note: 12.18, releveeLe: "2026-12-21" },
    { produit: "Topicrem, AC Control Sérum Intensif (34 ml)", ean: "3700281705065", note: 16.15, releveeLe: "2026-12-21" },
    { produit: "Topicrem, AC Masque Purifiant (50 ml)", ean: "3700281704198", note: 16.33, releveeLe: "2026-12-21" },
    { produit: "Topicrem, AC Control Eau Micellaire Purifiante (200 ml)", ean: "3700281704488", note: 16.03, releveeLe: "2026-12-21" },
    { produit: "Topicrem, AC Control Fluide Matifiant (40 ml)", ean: "3700281705669", note: 12.44, releveeLe: "2026-12-21" },
    { produit: "Topicrem, AC Control Gel Nettoyant Purifiant (200 ml)", ean: "3700281702774", note: 12.1, releveeLe: "2026-12-21" },
    { produit: "Topicrem, AC Control Soin Matifiant (40 ml)", ean: "3700281703573", note: 11.93, releveeLe: "2026-12-21" },
  ],
};

export default article;
