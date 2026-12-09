import type { Article } from "@/contenu/articles";

/**
 * Publié le 09/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « comparatifs » (`serum-vitamine-c`
 * sortait de la fenêtre des dix derniers, qui n'avait plus de comparatif).
 *
 * Volumes (Planificateur, 09/12/2026, France, toutes langues) : « crème
 * mains », « crème pour les mains », « crème mains neutrogena » 1 k à 10 k ;
 * « meilleure crème mains » 1 k à 10 k (+900 % sur trois mois) ; « crème
 * mains très sèches » et « crème mains pharmacie » 100 à 1 k (+900 %) ;
 * « crème mains l'occitane » 100 à 1 k. Suggestions Google du jour :
 * « crème mains yves rocher / l'occitane / neutrogena / pharmacie / la roche
 * posay / nuxe rêve de miel » ; « meilleure crème mains très sèches / et
 * ongles / que choisir / abîmées / crevasses » ; « creme mains neutrogena
 * avis / sans parfum ». Premiers résultats : Meilleurtest, Info.fr,
 * Test-Achats, Bonsplansmania (sélections et tests), aucune liste lue en
 * nombre.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, rubrique
 * « crème pour les mains », relevé du 09/12/2026. 8 685 fiches, note médiane
 * 11,95. PARFUM ou FRAGRANCE dans 7 736 (89,1 %) : médiane 11,93 avec, 16,05
 * sans (949). GLYCERIN dans 8 212 (94,6 %), dans les trois premiers
 * ingrédients pour 4 935 (56,8 %). 3 057 fiches à 16 ou plus (35,2 %).
 * Couleurs (`cosme_check.ingredients`) : AQUA, BUTYROSPERMUM PARKII BUTTER,
 * GLYCERIN, CETEARYL ALCOHOL vert ; PARFUM, LIMONENE, LINALOOL jaune ;
 * PEG-100 STEARATE, CETEARETH-33, POLYSORBATE 60 orange. Fiche L'Occitane
 * retenue : la plus récente de la gamme karité (code 3253581784815), sans
 * les allergènes interdits depuis 2021 et 2022 qu'on lit sur des fiches plus
 * anciennes.
 */
const article: Article = {
  slug: "meilleure-creme-mains",
  titre: "Arrête de choisir ta crème mains à l'odeur : on a lu 8 685 listes, voici le classement",
  titreSeo: "Meilleure crème mains : 8 685 listes lues",
  resume:
    "Meilleure crème mains : 8 crèmes connues notées, de 16,55 à 7,5. Ce qui fait la différence dans la liste, et les 3 gestes pour des mains qui ne tiraillent plus.",
  chapo:
    "La meilleure crème mains a une liste courte, de la glycérine ou un beurre en haut, et peu ou pas de parfum. Or ++neuf crèmes mains sur dix++ en contiennent. On a lu 8 685 listes pour trier.",
  publieLe: "2026-12-09",
  modifieLe: "2026-12-09",
  minutes: 3,
  theme: "Crème mains",
  motsCles: [
    "meilleure crème mains",
    "crème mains",
    "crème pour les mains",
    "crème mains très sèches",
    "crème mains neutrogena",
    "crème mains pharmacie",
    "crème mains l'occitane",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/meilleure-creme-mains.webp",
    alt: "Un tube de crème en métal, entamé et roulé, posé sur une table en bois à côté de son bouchon noir.",
    largeur: 1024,
    hauteur: 680,
    credit: "sk8geek, via Flickr",
    licence: "CC BY-SA 2.0",
    source: "https://www.flickr.com/photos/26170836@N05/5479087072",
  },
  blocs: [
    { type: "h2", texte: "C'est quoi, une bonne crème mains ?" },
    {
      type: "p",
      texte:
        "C'est une crème qui retient l'eau dans la peau et la protège du froid et des lavages. Le reste change surtout l'odeur et la texture. On a compté dans notre base.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 8685, libelle: "crèmes mains lues dans notre base" },
        { valeur: 94.6, unite: "%", libelle: "contiennent de la glycérine" },
        { valeur: 89.1, unite: "%", libelle: "contiennent du parfum" },
      ],
      legende: "Base Cosme Check, rubrique crème pour les mains, fiches actives, relevé du 2026-12-09.",
    },
    {
      type: "p",
      texte:
        "La [glycérine](/blog/glycerine) attire l'eau et la garde dans la peau : c'est un **humectant**. La différence se joue ailleurs.",
    },

    { type: "h2", texte: "Pourquoi deux crèmes mains n'ont-elles pas la même note ?" },
    {
      type: "p",
      texte:
        "À cause de ce qui entoure la glycérine. Note médiane dans notre base : 16,05 sans parfum, 11,93 avec. Les **émulsifiants** (ce qui mélange l'eau et le gras) de type PEG pèsent aussi.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Ce qui fait baisser la note",
        points: [
          "Le parfum et ses allergènes, ces molécules qui peuvent irriter.",
          "Les émulsifiants PEG, ceteareth et polysorbate, classés orange.",
          "Une liste de plus de trente ingrédients.",
        ],
      },
      apres: {
        titre: "Ce qui la garde haute",
        points: [
          "La glycérine dans les trois premiers ingrédients.",
          "Un beurre ou une huile végétale bien placés.",
          "Une liste courte, sans parfum.",
        ],
      },
      legende: "Base Cosme Check, couleurs des ingrédients, relevé du 2026-12-09.",
    },
    {
      type: "p",
      texte:
        "Exemple : 20 % de karité en deuxième place, une vraie qualité, mais une fin de liste qui coûte des points.",
    },
    {
      type: "inci",
      produit: "L'Occitane, Crème Mains Beurre de Karité 20 %",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Butyrospermum Parkii Butter", couleur: "vert", position: 2, note: "Le karité, une vraie dose.", vedette: true },
        { nom: "Glycerin", couleur: "vert", position: 3 },
        { nom: "PEG-100 Stearate", couleur: "orange", position: 6 },
        { nom: "Ceteareth-33", couleur: "orange", position: 12 },
        { nom: "Polysorbate 60", couleur: "orange", position: 18 },
        { nom: "Parfum", couleur: "jaune", position: 20, note: "Suivi de 12 noms de parfum." },
      ],
      legende: "Liste de la fiche L'Occitane Crème Mains Beurre de Karité 20 % (30 ml), couleurs de la base Cosme Check, relevé du 2026-12-09.",
    },
    {
      type: "appli",
      titre: "Ta crème mains, l'app la lit pour toi",
      points: [
        "Scanne le tube : la liste s'affiche, ingrédient par ingrédient.",
        "Chaque ingrédient a sa couleur, du vert au rouge.",
        "Le parfum à éviter ? L'app te prévient.",
      ],
      ecran: {
        produit: "Neutrogena, Crème Mains Concentrée Formule Norvégienne",
        note: 16.12,
        lignes: [
          { nom: "Glycerin", couleur: "vert" },
          { nom: "Cetearyl Alcohol", couleur: "vert" },
          { nom: "Parfum", couleur: "jaune" },
        ],
      },
    },

    { type: "h2", texte: "Quelle est la meilleure crème mains ?" },
    {
      type: "p",
      texte:
        "Six crèmes très connues dépassent 15,9, en pharmacie comme au supermarché. L'Eucerin ajoute de l'[urée](/blog/creme-uree), utile aux peaux très sèches.",
    },
    {
      type: "barres",
      titre: "Huit crèmes mains, huit notes",
      sur: 20,
      barres: [
        { libelle: "Weleda, Crème Mains Confort Amande", valeur: 16.55 },
        { libelle: "Eucerin, UreaRepair Plus 5 % Urée", valeur: 16.54 },
        { libelle: "Nuxe, Rêve de Miel Mains et Ongles", valeur: 16.25 },
        { libelle: "Neutrogena, Concentrée Formule Norvégienne", valeur: 16.12 },
        { libelle: "Nivea, Crème Mains Intensive Care", valeur: 16.01 },
        { libelle: "Cien (Lidl), Olive Pure", valeur: 15.93 },
        { libelle: "CeraVe, Crème Mains Réparatrice", valeur: 12.09 },
        { libelle: "L'Occitane, Beurre de Karité 20 %", valeur: 7.5 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-09.",
    },
    {
      type: "p",
      texte:
        "Attention, un même nom cache parfois plusieurs formules. Chez Neutrogena, les fiches « Formule Norvégienne » de notre base vont de 1,18 à 16,58 selon la version. Scanne-le pour voir la note du tien.",
    },

    { type: "h2", texte: "Comment garder des mains douces tout l'hiver ?" },
    {
      type: "p",
      texte:
        "La crème compte moins que le moment où tu la mets. L'[Académie américaine de dermatologie](https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin) conseille d'en remettre après chaque lavage.",
    },
    {
      type: "etapes",
      titre: "Des mains qui ne tiraillent plus, en 3 gestes",
      etapes: [
        { titre: "Après chaque lavage", texte: "Une noisette sur les mains encore un peu humides.", picto: "goutte" },
        { titre: "Des gants pour l'eau et le froid", texte: "Vaisselle, ménage, vélo : la peau sèche moins vite.", picto: "main" },
        { titre: "Lis le dos du tube", texte: "Glycérine ou beurre en haut, parfum absent : bon signe.", picto: "loupe" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "La vaseline et l'huile minérale protègent bien les mains très sèches, même si notre base les classe orange. Voir aussi les [lèvres gercées](/blog/levres-gercees) et la [crème peau sensible](/blog/creme-peau-sensible). Des crevasses qui saignent : demande conseil à ton pharmacien.",
    },
  ],
  faq: [
    {
      question: "Quelle est la meilleure crème mains très sèches ?",
      reponse:
        "Cherche une crème riche avec de la glycérine dans les trois premiers ingrédients et un beurre, une huile végétale ou de l'urée. Dans notre base, l'Eucerin UreaRepair Plus à 5 % d'urée a 16,54 et la Weleda Confort Amande 16,55. Mets-la après chaque lavage, et porte des gants pour l'eau et le froid.",
    },
    {
      question: "Crème mains Neutrogena : quel avis sur sa composition ?",
      reponse:
        "Ça dépend de la version. La crème mains concentrée Formule Norvégienne tient en dix ingrédients, avec la glycérine juste après l'eau : 16,12 dans notre base. D'autres fiches au même nom ajoutent silicones, huile minérale et des conservateurs classés rouge, et descendent bien plus bas. Retourne le tube ou scanne-le pour savoir laquelle tu as.",
    },
    {
      question: "Crème mains pharmacie : laquelle choisir ?",
      reponse:
        "Le rayon ne fait pas la note. En pharmacie, l'Eucerin UreaRepair Plus (16,54) et la Nuxe Rêve de Miel (16,25) sont en haut ; la CeraVe réparatrice, avec céramides et vaseline, a 12,09. Au supermarché, la Nivea Intensive Care (16,01) et la Cien Olive Pure (15,93) font aussi bien. Lis la liste avant le prix.",
    },
  ],
  notes: [
    { produit: "Weleda, Crème Mains Confort Amande Peaux Sensibles", ean: "3596206129852", note: 16.55, releveeLe: "2026-12-09" },
    { produit: "Eucerin, UreaRepair PLUS Crème Mains 5 % Urea (75 ml)", ean: "4005800164187", note: 16.54, releveeLe: "2026-12-09" },
    { produit: "Nuxe, Rêve de Miel Crème Mains et Ongles (75 ml)", ean: "3264680004032", note: 16.25, releveeLe: "2026-12-09" },
    { produit: "Neutrogena, Crème Mains Hydratante Concentrée Formule Norvégienne (50 ml)", ean: "3574660607109", note: 16.12, releveeLe: "2026-12-09" },
    { produit: "Nivea, Crème Mains Intensive Care (100 ml)", ean: "0000042315803", note: 16.01, releveeLe: "2026-12-09" },
    { produit: "Cien, Olive Pure Crème pour les mains", ean: "4056489024781", note: 15.93, releveeLe: "2026-12-09" },
    { produit: "CeraVe, Crème Mains Réparatrice (50 ml)", ean: "3433425349701", note: 12.09, releveeLe: "2026-12-09" },
    { produit: "L'Occitane, Crème Mains Beurre de Karité 20 % (30 ml)", ean: "3253581784815", note: 7.5, releveeLe: "2026-12-09" },
    { produit: "Neutrogena, Formule Norvégienne Crème mains et ongles", ean: "3574660342253", note: 1.18, releveeLe: "2026-12-09" },
    { produit: "Neutrogena, Crème Mains Concentrée sans Parfum Formule Norvégienne (50 ml)", ean: "3574660602999", note: 16.58, releveeLe: "2026-12-09" },
  ],
};

export default article;
