import type { Article } from "@/contenu/articles";

/**
 * Publié le 25/12/2026 à la demande de Brian, hors du passage quotidien du
 * robot éditorial (qui a publié `charlotte-tilbury-magic-cream` le même jour).
 * Famille « routines ». Aucun article du site ne parlait de ce que coûte une
 * routine.
 *
 * Volumes par mois (DataForSEO, France, relevé du 25/12/2026) :
 * « skinimalism » 70 (difficulté 0), « skinimalisme » 50 (0), « skincare pas
 * cher » 390 (24), « crème visage pas cher » 90 (0), « routine skincare pas
 * cher » 20 (0).
 *
 * Les durées sont calculées : contenance (1 ml compté pour 1 g) divisée par la
 * quantité par jour que le SCCS retient pour ses calculs de sécurité
 * (SCCS/1647/22, tableaux 3A et 3B ; 90e centile des études Hall et al. 2007
 * et 2011). Gel douche 18,67 g : 250 / 18,67 = 13 jours. Lait corps 7,82 g :
 * 200 / 7,82 = 25. Crème visage 1,54 g : 50 / 1,54 = 32. Démaquillant 5 g :
 * 200 / 5 = 40. SPF : deux longueurs de doigt, environ une demi-cuillère à
 * café, soit 2,5 ml (la dose déjà donnée par `spf-50-visage-7-erreurs`) :
 * 50 / 2,5 = 20. Les 251 gammes jour et nuit viennent de `creme-de-nuit`.
 *
 * ⚠️ Aucun prix : ils changent selon le magasin. On compte en jours, et la
 * personne qui lit met son propre prix dans la formule.
 */
const article: Article = {
  slug: "skinimalisme",
  titre: "Skinimalisme : on a compté combien de jours dure chaque flacon, et où couper",
  titreSeo: "Skinimalisme : une routine skincare pas chère",
  resume:
    "Skinimalisme : combien de jours dure chaque flacon à la bonne dose, comment calculer ta routine par mois, et quoi couper sans rien perdre.",
  chapo:
    "Le skinimalisme, c'est garder peu de produits et finir ceux que tu as. ==Un pot de crème de 50 ml peut partir en un mois, un SPF en vingt jours.== Pour savoir ce que coûte ta routine, compte donc en mois, pas en flacons.",
  publieLe: "2026-12-25",
  modifieLe: "2026-12-25",
  minutes: 3,
  theme: "skinimalisme",
  motsCles: [
    "skinimalisme",
    "skinimalism",
    "skincare pas cher",
    "routine skincare pas cher",
    "crème visage pas cher",
    "budget beauté",
  ],
  categorie: "Routines",
  couverture: {
    src: "/image/blog/skinimalisme.webp",
    alt: "Deux savons empilés, une brosse et une éponge posés sur un linge blanc.",
    largeur: 960,
    hauteur: 640,
    credit: "Healthy Living, via StockSnap",
    licence: "CC0",
    source: "https://stocksnap.io/photo/bath-soap-BAP2TUBT3D",
  },
  blocs: [
    { type: "h2", texte: "Le skinimalisme, c'est quoi ?" },
    {
      type: "p",
      texte:
        "Le mot mélange « skincare » et « minimalisme » : moins de flacons, choisis pour ce qu'ils font. Les dermatologues américains conseillent la même chose. Trois gestes suffisent, et un soin n'a pas besoin d'être cher pour être efficace ([AAD, 2026](https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget)).",
    },
    {
      type: "etapes",
      titre: "Les trois gestes à garder",
      etapes: [
        { titre: "Nettoyer", texte: "Un nettoyant doux, le soir.", picto: "goutte" },
        { titre: "Hydrater", texte: "Une crème adaptée à ta peau.", picto: "flacon" },
        { titre: "Protéger", texte: "Un SPF 30 ou plus, le matin.", picto: "soleil" },
      ],
    },

    { type: "h2", texte: "Combien de temps dure un pot de crème ?" },
    {
      type: "p",
      texte:
        "Le SCCS, le comité d'experts qui conseille l'Europe sur les cosmétiques, a mesuré ce qu'on en met chaque jour : 1,54 g de crème visage, par exemple ([SCCS, 2023](https://health.ec.europa.eu/system/files/2023-12/sccs_o_273_final.pdf)). C'est une dose généreuse : neuf personnes sur dix en mettent moins.",
    },
    {
      type: "barres",
      titre: "Combien de jours dure ton flacon, à cette dose",
      unite: "jours",
      barres: [
        { libelle: "Démaquillant, 200 ml", valeur: 40 },
        { libelle: "Crème visage, 50 ml", valeur: 32 },
        { libelle: "Lait corps, 200 ml", valeur: 25 },
        { libelle: "SPF visage, 50 ml", valeur: 20 },
        { libelle: "Gel douche, 250 ml", valeur: 13 },
      ],
      legende:
        "Notre calcul : contenance divisée par la dose par jour du SCCS. Pour le SPF, une demi-cuillère à café chaque matin.",
    },
    {
      type: "p",
      texte:
        "Le SPF surprend toujours. À la bonne dose, [deux doigts de crème](/blog/spf-50-visage-7-erreurs), un tube de 50 ml tient vingt jours. ++S'il te dure tout l'été, tu n'en mets pas assez.++ Ce n'est donc pas là qu'il faut économiser.",
    },

    { type: "h2", texte: "Combien coûte ta routine par mois ?" },
    {
      type: "etapes",
      titre: "Le vrai prix, en 4 gestes",
      etapes: [
        { titre: "Note la date", texte: "Au feutre, le jour où tu ouvres.", picto: "liste" },
        { titre: "Compte les jours", texte: "Jusqu'au flacon vide.", picto: "temps" },
        { titre: "Calcule", texte: "Prix × 30, divisé par ces jours.", picto: "loupe" },
        { titre: "Compare", texte: "Par mois, jamais par flacon.", picto: "coche" },
      ],
    },
    {
      type: "p",
      texte:
        "Additionne le tout : voilà ta routine par mois. Sur Finanzed, un autre de nos sites, la [règle 50-30-20](https://finanzed.com/fr/budget-50-30-20) te dit combien garder pour tes envies selon ton revenu. Le [tableau de budget](https://finanzed.com/fr/tableau-budget-mensuel) compare ta ligne « soins et beauté » à la moyenne de l'Insee.",
    },

    { type: "h2", texte: "Où couper sans rien perdre ?" },
    {
      type: "p",
      texte:
        "Commence par les jumeaux. On a comparé 251 gammes vendues en version jour et en version nuit : ==54 partagent plus de 80 % de leurs ingrédients==, et 12 ont exactement la même liste ([notre relevé](/blog/creme-de-nuit)).",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Tu peux couper",
        points: [
          "La crème de nuit jumelle de ta crème de jour.",
          "Le deuxième sérum avec le même actif.",
          "Le flacon neuf quand trois sont ouverts.",
        ],
      },
      apres: {
        titre: "Garde toujours",
        points: ["Un nettoyant doux.", "Une crème qui convient à ta peau.", "Ton SPF, à la bonne dose."],
      },
    },
    {
      type: "appli",
      titre: "Deux crèmes jumelles ? Scanne-les",
      points: [
        "Scanne les deux pots : leurs listes s'affichent.",
        "Compare les premiers ingrédients, les plus dosés.",
        "La note de chaque composition tombe en dix secondes.",
      ],
    },
    {
      type: "p",
      texte:
        "Et avant de racheter, finis. C'est tout le principe du [project pan](/blog/project-pan) : vider ses pots un par un. Vérifie seulement qu'ils ne sont pas [périmés](/blog/creme-perimee).",
    },
  ],
  faq: [
    {
      question: "C'est quoi, le skinimalisme ?",
      reponse:
        "C'est une routine courte : peu de produits, choisis pour ce qu'ils font, et finis avant d'être rachetés. Le mot mélange « skincare » et « minimalisme ». Pour beaucoup de peaux, trois gestes suffisent au quotidien : nettoyer en douceur, hydrater, et se protéger du soleil le matin.",
    },
    {
      question: "Quelle routine skincare pas chère choisir ?",
      reponse:
        "Un nettoyant doux, une crème hydratante et un SPF 30 ou plus. Un soin n'a pas besoin d'être cher pour être efficace, rappellent les dermatologues américains. Regarde la liste des ingrédients avant le pot, et compare le coût par mois plutôt que le prix affiché en rayon.",
    },
    {
      question: "Combien de temps dure une crème visage de 50 ml ?",
      reponse:
        "Environ un mois si tu en mets généreusement, matin et soir. C'est ce que donne la dose retenue par le comité d'experts européen, 1,54 g par jour. Neuf personnes sur dix en mettent moins : ton pot durera sans doute plus longtemps. Écris la date d'ouverture dessus pour le savoir.",
    },
  ],
};

export default article;
