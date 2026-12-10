import type { Article } from "@/contenu/articles";

/**
 * Publié le 10/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz » (`caudalie-resveratrol` sortait
 * de la fenêtre des dix derniers) : le rouge à lèvres de luxe qu'on offre à
 * Noël, dont les écrins de fête (« bleu astral », « double miroir ») sont
 * dans les suggestions Google du jour.
 *
 * Volumes (Planificateur, 10/12/2026, France, toutes langues) : « guerlain
 * rouge g » et « rouge à lèvres guerlain » 1 k à 10 k ; « rouge à lèvres »
 * 1 k à 10 k ; « rouge à lèvres composition » 10 à 100 ; « rouge g de
 * guerlain avis » 0 à 10. Le 05/12 : « guerlain rouge g » +900 % sur trois
 * mois. Suggestions du jour : « rouge g guerlain recharge / écrin / satin /
 * teintes », « guerlain rouge g satin / velvet / bleu astral / l'écrin
 * double miroir / édition limitée ». Premiers résultats : Guerlain, Sephora,
 * Galeries Lafayette (fiches de vente), aucune liste lue.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, rubrique
 * « rouge-a-levres », relevé du 10/12/2026. 11 487 rouges à lèvres, note
 * médiane 7,66 ; 1 482 à 16 ou plus (12,9 %) ; BHT dans 2 402 (20,9 %).
 * Rouge G de Guerlain : 100 fiches de rouge à lèvres. 50 avec BHT (médiane
 * 7,61 ; cires synthétiques, ancienne génération), 18 velours à base de
 * silicones (Dimethicone, Hydrogenated Polydecene ; médiane 11,72), 32
 * satinés à cires naturelles, squalane et lys (médiane 16,33). Médianes des
 * autres gammes : Rouge Dior 7,63 (135), Chanel Rouge Allure 7,58 (217),
 * YSL Rouge Pur Couture 7,57 (124), Lancôme L'Absolu Rouge 7,35 (147),
 * Clarins Joli Rouge 7,9 (143). Couleurs (`cosme_check.ingredients`) : BHT
 * rouge ; SYNTHETIC WAX, HYDROGENATED MICROCRYSTALLINE WAX, HYDROGENATED
 * STYRENE/METHYLSTYRENE/INDENE COPOLYMER, HYDROGENATED POLYDECENE orange ;
 * PARFUM, DIMETHICONE jaune ; POLYGLYCERYL-2 TRIISOSTEARATE, SQUALANE,
 * HELIANTHUS ANNUUS SEED CERA, CERA ALBA, LILIUM CANDIDUM FLOWER EXTRACT,
 * DIISOSTEARYL MALATE vert. Sephora France (fiche recharge) : « Rouge G
 * nouvelle génération », cires « exclusivement d'origine naturelle », écrins
 * et recharges des deux générations non compatibles.
 */
const article: Article = {
  slug: "rouge-g-guerlain",
  titre: "Avant d'offrir un Rouge G de Guerlain, regarde la recharge : 7,58 ou 16,43 selon la formule",
  titreSeo: "Guerlain Rouge G : avis sur sa composition",
  resume:
    "Rouge G de Guerlain : 100 fiches lues. L'ancienne formule a 7,58, le nouveau satin 16,43, le velours 11,71. Comment reconnaître la bonne recharge.",
  chapo:
    "Le Rouge G de Guerlain n'a pas une note, il en a trois : ++7,58 pour l'ancienne formule, 11,71 pour le velours, 16,43 pour le nouveau satin++. L'écrin ne change rien, la recharge change tout. On a lu ses 100 listes.",
  publieLe: "2026-12-10",
  modifieLe: "2026-12-10",
  minutes: 3,
  theme: "Rouge G de Guerlain",
  motsCles: [
    "guerlain rouge g",
    "rouge g guerlain",
    "rouge à lèvres guerlain",
    "rouge g guerlain recharge",
    "guerlain rouge g satin",
    "guerlain rouge g velvet",
    "rouge g guerlain écrin",
    "rouge à lèvres composition",
  ],
  categorie: "Tendances",
  couverture: {
    src: "/image/blog/rouge-g-guerlain.webp",
    alt: "Un rouge à lèvres rouge vif sorti de son tube, en gros plan, sur un fond clair.",
    largeur: 768,
    hauteur: 1024,
    credit: "Debs (ò‿ó)♪, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/30223382@N06/4236291994",
    position: "50% 25%",
  },
  blocs: [
    { type: "h2", texte: "C'est quoi, le Rouge G de Guerlain ?" },
    {
      type: "p",
      texte:
        "C'est un rouge à lèvres en deux pièces : un écrin, le boîtier qu'on garde et qu'on collectionne, et une recharge, le bâton de couleur. Chaque Noël, Guerlain sort des écrins de fête. Mais la note se joue dans la recharge.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 7.58, sur: 20, libelle: "l'ancienne formule, teinte 22 Bright Red", couleur: "orange" },
        { valeur: 11.71, sur: 20, libelle: "le Rouge G Velvet, mat" },
        { valeur: 16.43, sur: 20, libelle: "le nouveau Rouge G satin", couleur: "vert" },
      ],
      legende: "Base Cosme Check, fiches Rouge G de Guerlain, notes relevées le 2026-12-10.",
    },

    { type: "h2", texte: "Pourquoi l'ancien Rouge G a-t-il une note si basse ?" },
    {
      type: "p",
      texte:
        "À cause du **BHT**, un conservateur antioxydant qui empêche les huiles de rancir, classé rouge dans l'app. S'y ajoutent trois cires et polymères de synthèse, classés orange. Le [SCCS](https://health.ec.europa.eu/publications/butylated-hydroxytoluene-bht_en), comité d'experts européen, a jugé le BHT sûr jusqu'à 0,8 % en 2021.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Ancienne formule, 7,58",
        points: [
          "Du BHT, classé rouge.",
          "Des cires de synthèse, classées orange.",
          "Du parfum, classé jaune.",
        ],
      },
      apres: {
        titre: "Nouveau satin, 16,43",
        points: [
          "Plus de BHT.",
          "Des cires de tournesol, d'abeille et de riz.",
          "Du squalane et un extrait de lys.",
        ],
      },
      legende: "Listes des fiches Rouge G 22 Bright Red et Rouge G Éclat Satin, couleurs de la base Cosme Check, relevé du 2026-12-10.",
    },
    {
      type: "inci",
      produit: "Guerlain, Rouge G la Teinte Éclat Satin",
      ingredients: [
        { nom: "Polyglyceryl-2 Triisostearate", couleur: "vert", position: 1 },
        { nom: "Squalane", couleur: "vert", position: 2, note: "Une huile qui assouplit, en deuxième place.", vedette: true },
        { nom: "Helianthus Annuus Seed Cera", couleur: "vert", position: 4 },
        { nom: "Cera Alba", couleur: "vert", position: 10 },
        { nom: "Parfum", couleur: "jaune", position: 18 },
        { nom: "Lilium Candidum Flower Extract", couleur: "vert", position: 28 },
      ],
      legende: "Liste de la fiche Rouge G la Teinte Éclat Satin (3,5 g), couleurs de la base Cosme Check, relevé du 2026-12-10.",
    },
    {
      type: "appli",
      titre: "Ancienne ou nouvelle recharge ? L'app te le dit",
      points: [
        "Scanne le code-barres de la recharge : sa liste s'affiche.",
        "Le BHT ressort en rouge, impossible de le rater.",
        "La note tombe en quelques secondes, avant de passer en caisse.",
      ],
      ecran: {
        produit: "Guerlain, Rouge G la Teinte Éclat Satin",
        note: 16.43,
        lignes: [
          { nom: "Squalane", couleur: "vert" },
          { nom: "Cera Alba", couleur: "vert" },
          { nom: "Parfum", couleur: "jaune" },
        ],
      },
    },

    { type: "h2", texte: "Le Rouge G fait-il mieux que les autres rouges à lèvres de luxe ?" },
    {
      type: "p",
      texte:
        "Oui, dans sa nouvelle version satinée. La note médiane des 11 487 rouges à lèvres de notre base est 7,66, et les grandes gammes de luxe tournent autour.",
    },
    {
      type: "barres",
      titre: "Sept rouges à lèvres, sept notes",
      sur: 20,
      barres: [
        { libelle: "Guerlain, Rouge G Éclat Satin", valeur: 16.43 },
        { libelle: "Guerlain, Rouge G Velvet", valeur: 11.71 },
        { libelle: "Clarins, Joli Rouge Velvet", valeur: 7.9 },
        { libelle: "Dior, Rouge Dior 999", valeur: 7.63 },
        { libelle: "Chanel, Rouge Allure Velvet Extrême", valeur: 7.58 },
        { libelle: "Guerlain, ancien Rouge G 22", valeur: 7.58 },
        { libelle: "Yves Saint Laurent, Rouge Pur Couture", valeur: 7.57 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-10.",
    },

    { type: "h2", texte: "Comment reconnaître la bonne recharge ?" },
    {
      type: "p",
      texte:
        "Sephora le précise : les nouveaux écrins ne marchent qu'avec les recharges [nouvelle génération](https://www.sephora.fr/p/rouge-g---la-recharge---le-rouge-a-levres-soin-personnalisable-P10065128.html), et l'inverse.",
    },
    {
      type: "etapes",
      titre: "Avant de l'offrir, en 3 gestes",
      etapes: [
        { titre: "Retourne la boîte", texte: "La liste INCI, celle des ingrédients, est au dos.", picto: "flacon" },
        { titre: "Cherche le BHT", texte: "Présent : ancienne formule. Absent avec du squalane en tête : la nouvelle.", picto: "loupe" },
        { titre: "Un doute ? Scanne-la", texte: "La note s'affiche en quelques secondes.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Un écrin de fête ne dit rien de la formule. Pour des lèvres qui tiraillent en hiver, vois aussi les [lèvres gercées](/blog/levres-gercees), le [squalane](/blog/squalane), les formules [Rhode de Hailey Bieber](/blog/rhode-hailey-bieber-composition) et nos idées de [coffret beauté](/blog/coffret-beaute).",
    },
  ],
  faq: [
    {
      question: "Rouge G Guerlain recharge : laquelle choisir ?",
      reponse:
        "Choisis une recharge de la nouvelle génération, celle qui va dans les écrins actuels. Dans notre base, ses versions satinées ont une note médiane de 16,33 (sur 20), sans BHT, avec des cires d'origine naturelle. Les anciennes recharges ont du BHT et descendent à 7,6. Retourne la boîte ou scanne-la.",
    },
    {
      question: "Guerlain Rouge G satin ou velvet : quelle différence ?",
      reponse:
        "Le satin brille un peu et repose sur des huiles et des cires végétales : 16,43 dans notre base pour l'Éclat Satin. Le velvet est mat et repose sur des silicones et une huile de synthèse classée orange : 11,71 pour la Teinte Matité Velours. Les deux sont sans BHT. Le satin a donc la meilleure note de la gamme.",
    },
    {
      question: "Rouge G Guerlain écrin : est-il compatible avec toutes les recharges ?",
      reponse:
        "Non. Selon Sephora, les nouveaux écrins Rouge G ne fonctionnent qu'avec les recharges nouvelle génération, et les anciens écrins qu'avec les anciennes recharges. Si tu offres un écrin de fête, prends la recharge qui va avec : c'est aussi la formule la mieux notée.",
    },
  ],
  notes: [
    { produit: "Guerlain, Rouge G la Teinte de Rouge à Lèvres Éclat Satin (3,5 g)", ean: "3346470441101", note: 16.43, releveeLe: "2026-12-10" },
    { produit: "Guerlain, Rouge G Velvet la Teinte de Rouge à Lèvres Matité Velours (3,5 g)", ean: "3346470439405", note: 11.71, releveeLe: "2026-12-10" },
    { produit: "Guerlain, Rouge G 22 Bright Red, la teinte de rouge à lèvres", ean: "3346470426689", note: 7.58, releveeLe: "2026-12-10" },
    { produit: "Clarins, Joli Rouge Velvet 732V Grenadine", ean: "3380810191387", note: 7.9, releveeLe: "2026-12-10" },
    { produit: "Dior, Rouge Dior 999 (3,5 g)", ean: "3348901526586", note: 7.63, releveeLe: "2026-12-10" },
    { produit: "Chanel, Rouge Allure Velvet Extrême 110 Impressive (3,5 g)", ean: "3145891621105", note: 7.58, releveeLe: "2026-12-10" },
    { produit: "Yves Saint Laurent, Rouge Pur Couture 66 Bois de Rose", ean: "3365440269910", note: 7.57, releveeLe: "2026-12-10" },
  ],
};

export default article;
