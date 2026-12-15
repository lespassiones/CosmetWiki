import type { Article } from "@/contenu/articles";

/**
 * Publié le 14/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients » (`squalane` sortait de la
 * fenêtre des dix derniers, la famille tombait à 2 sur 3). Saison : la peau
 * sèche de l'hiver (Doctissimo, 12/12/2026).
 *
 * Volumes (Planificateur, 06/12/2026, France, French, moins de 60 jours) :
 * « panthénol » 1 k à 10 k (confirme le 22/11) ; « allantoïne » et
 * « céramide » 1 k à 10 k. Suggestions Google du jour : « panthenol est il
 * dangereux », « est il un alcool », « est il naturel », « bienfaits peau »,
 * « b5 », « cream », « provitamine b5 visage / peau / danger ». Premiers
 * résultats sur « panthénol bienfaits » : Aroma-Zone, glossaire Kiko,
 * boutiques K-beauty, COSMILE ; aucun ne lit de listes de produits.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 14/12/2026. 70 686 fiches répondent à « PANTHENOL » dans la liste, 70 413
 * avec PANTHENOL, D-PANTHENOL, DL-PANTHENOL ou DEXPANTHENOL comme ingrédient
 * à part entière. Place : dans les cinq premiers pour 6 062 (8,6 %), place
 * médiane 12 ; après le parfum (PARFUM, FRAGRANCE) pour 18 760 (26,6 %) ;
 * produits pour cheveux 43,6 % (12 296 sur 28 216), soins de la peau 10,6 %
 * (2 576 sur 24 333). Pantene : 2 734 fiches, panthénol après le parfum dans
 * 2 589 (94,7 %), note médiane 7,57. Couleurs (`cosme_check.ingredients`) :
 * PANTHENOL, AQUA, GLYCERIN, PROPANEDIOL, SODIUM CITRATE, CETYL ALCOHOL vert ;
 * PARFUM, PENTYLENE GLYCOL jaune ; SODIUM LAURETH SULFATE orange ;
 * METHYLCHLOROISOTHIAZOLINONE, METHYLISOTHIAZOLINONE rouge.
 */
const article: Article = {
  slug: "panthenol",
  titre: "Ta crème « à la B5 » en contient-elle vraiment ? On a lu 70 413 listes, et 1 sur 4 la range après le parfum",
  titreSeo: "Panthénol (vitamine B5) : bienfaits et piège",
  resume:
    "Le panthénol, ou provitamine B5, retient l'eau dans la peau. Il est dans 70 413 produits de notre base, mais souvent en fin de liste. Voici comment vérifier.",
  chapo:
    "Le panthénol, c'est la provitamine B5 : il attire l'eau et aide la peau à rester souple. On l'a trouvé dans 70 413 produits de notre base. ++Mais dans plus d'un sur quatre, il arrive après le parfum, donc en toute petite dose.++",
  publieLe: "2026-12-14",
  modifieLe: "2026-12-15",
  minutes: 3,
  theme: "Panthénol",
  motsCles: [
    "panthénol",
    "panthenol",
    "provitamine b5",
    "panthenol bienfaits peau",
    "panthenol est il dangereux",
    "panthenol est il un alcool",
    "provitamine b5 visage",
    "dexpanthénol",
    "crème b5",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/panthenol.webp",
    alt: "Une main ouvre un petit pot de crème bleu pendant qu'une autre main y plonge un doigt.",
    largeur: 1200,
    hauteur: 800,
    credit: "Shixart1985, via Wikimedia Commons",
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:People_open_a_jar_of_cream_and_apply_skincare_indoors_during_the_day.jpg",
    position: "50% 68%",
  },
  blocs: [
    { type: "h2", texte: "Le panthénol, c'est quoi ?" },
    {
      type: "p",
      texte:
        "Le panthénol, c'est la provitamine B5 : la peau le transforme en vitamine B5. Il attire l'eau, comme la [glycérine](/blog/glycerine), et il aide la barrière de la peau, sa couche protectrice. C'est ce que résume une [revue d'études publiée en 2017](https://pubmed.ncbi.nlm.nih.gov/28503966/), écrite en partie par le fabricant de Bepanthen.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 70413, libelle: "produits de notre base contiennent du panthénol" },
        { valeur: 8.6, unite: "%", libelle: "le placent dans les cinq premiers ingrédients" },
        { valeur: 26.6, unite: "%", libelle: "le placent après le parfum" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-14.",
    },

    { type: "h2", texte: "Pourquoi sa place dans la liste compte-t-elle ?" },
    {
      type: "p",
      texte:
        "Parce qu'elle trahit la dose. La liste INCI, celle des ingrédients, va du plus dosé au moins dosé. Sous 1 %, l'ordre devient libre ([règlement (CE) 1223/2009](https://eur-lex.europa.eu/eli/reg/2009/1223/oj), article 19). Le parfum est presque toujours dans ce bas de liste : ce qui vient après aussi.",
    },
    {
      type: "inci",
      produit: "Pantene, Shampooing Réparer et Protéger",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Sodium Laureth Sulfate", couleur: "orange", position: 2 },
        { nom: "Cetyl Alcohol", couleur: "vert", position: 9 },
        { nom: "Parfum", couleur: "jaune", position: 10 },
        { nom: "Panthenol", couleur: "vert", position: 19, note: "La B5 de « Pro-V », neuf places après le parfum.", vedette: true },
        { nom: "Methylisothiazolinone", couleur: "rouge", position: 26 },
      ],
      legende: "Liste de la fiche Pantene Shampooing Réparer et Protéger 270 ml, couleurs de la base Cosme Check, relevé du 2026-12-14.",
    },
    {
      type: "p",
      texte:
        "Pantene ne ment pas : la B5 est bien là. Mais sur ses 2 734 produits de la base, ==2 589 la placent après le parfum==. Dans un shampooing qu'on rince, une petite dose suffit à adoucir. Dans une crème « réparatrice », on attend mieux.",
    },
    {
      type: "barres",
      titre: "Six produits à la B5, six notes",
      sur: 20,
      barres: [
        { libelle: "Bepanthen Derma, crème de jour", valeur: 20 },
        { libelle: "La Roche-Posay, Cicaplast B5 Spray", valeur: 16.62 },
        { libelle: "La Roche-Posay, Hyalu B5 Ampoules", valeur: 16.6 },
        { libelle: "CicaBiafine, baume multi-réparateur", valeur: 16.3 },
        { libelle: "Avène, Cicalfate+ Sérum", valeur: 16.17 },
        { libelle: "Pantene, shampooing Réparer et Protéger", valeur: 7.63 },
      ],
      legende: "Base Cosme Check, notes relevées les 2026-12-14 et 2026-12-15.",
    },
    {
      type: "appli",
      titre: "La place de la B5 dans ta crème, l'app te la montre",
      points: [
        "Scanne le code-barres : la liste s'affiche dans l'ordre, ingrédient par ingrédient.",
        "Tu vois tout de suite si le panthénol arrive avant ou après le parfum.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "La Roche-Posay, Cicaplast B5 Spray",
        note: 16.62,
        lignes: [
          { nom: "Aqua", couleur: "vert" },
          { nom: "Glycerin", couleur: "vert" },
          { nom: "Panthenol", couleur: "vert" },
          { nom: "Pentylene Glycol", couleur: "jaune" },
        ],
      },
    },

    { type: "h2", texte: "Comment savoir si ta crème contient assez de panthénol ?" },
    {
      type: "p",
      texte:
        "Regarde sa place, pas l'étiquette. Dans le Cicaplast B5 Spray, il est quatrième. Pour une peau qui tiraille en hiver, c'est ce rang-là qui compte. Le reste de la routine est dans notre article sur la [peau sèche du visage](/blog/peau-seche-visage).",
    },
    {
      type: "etapes",
      titre: "En rayon, en 3 gestes",
      etapes: [
        { titre: "Retourne le tube", texte: "La liste INCI est au dos, en petit.", picto: "flacon" },
        { titre: "Cherche Panthenol", texte: "Dans les cinq premiers : bonne dose. Après « Parfum » : une trace.", picto: "loupe" },
        { titre: "Un doute ? Scanne-le", texte: "La liste et la note s'affichent en quelques secondes.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "La B5 sur l'étiquette ne dit rien de la dose : sa place dans la liste, si. Même réflexe pour l'[acide hyaluronique](/blog/acide-hyaluronique) et la [crème cica](/blog/creme-cica).",
    },
  ],
  faq: [
    {
      question: "Le panthénol est-il dangereux ?",
      reponse:
        "Non pour la plupart des peaux. Le panthénol est autorisé en Europe sans restriction particulière, et Cosme Check le classe en vert. Des allergies existent, mais elles sont rares. Si un produit pique, rougit ou gratte, arrête-le et parles-en à ton pharmacien ou à un dermatologue.",
    },
    {
      question: "Le panthénol est-il un alcool ?",
      reponse:
        "Au sens de la chimie, oui : c'est la forme « alcool » de la vitamine B5. Mais il n'a rien à voir avec l'alcool dénaturé (Alcohol Denat.) qui peut dessécher. Le panthénol fait l'inverse : il attire l'eau et aide la peau à la garder. Ne le confonds pas dans une liste.",
    },
    {
      question: "Quels sont les bienfaits du panthénol sur la peau ?",
      reponse:
        "Il hydrate en attirant l'eau, rend la peau plus souple et aide sa barrière protectrice. C'est pour ça qu'on le trouve dans les baumes, les crèmes pour peau sèche et les soins après-soleil. Un cosmétique au panthénol entretient la peau : il ne remplace pas un traitement prescrit.",
    },
  ],
  notes: [
    { produit: "Bepanthen Derma, Crème de Jour Hydratante (50 ml)", ean: "4057599008210", note: 20, releveeLe: "2026-12-14" },
    { produit: "La Roche-Posay, Cicaplast B5 Spray Concentré Réparateur Apaisant (100 ml)", ean: "3337875735742", note: 16.62, releveeLe: "2026-12-14" },
    { produit: "La Roche-Posay, Hyalu B5 Ampoules Anti-Âge", ean: "3337875729864", note: 16.6, releveeLe: "2026-12-14" },
    { produit: "CicaBiafine, Baume Multi-réparateur Apaisant (50 ml)", ean: "3574661627854", note: 16.3, releveeLe: "2026-12-14" },
    { produit: "Avène, Cicalfate+ Sérum Restaurateur Intense (10 ml)", ean: "3282770393613", note: 16.17, releveeLe: "2026-12-15" },
    { produit: "Pantene, Shampooing Réparer et Protéger (270 ml)", ean: "4084500284838", note: 7.63, releveeLe: "2026-12-14" },
  ],
};

export default article;
