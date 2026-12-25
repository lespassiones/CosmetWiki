import type { Article } from "@/contenu/articles";

/**
 * Publié le 05/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz » (`revitalift` sortait de la
 * fenêtre des dix derniers).
 *
 * Volumes (Planificateur, 05/12/2026, France seule, toutes langues) :
 * « byoma » 10 k à 100 k, « masque byoma » 1 k à 10 k (+9 900 % sur un an).
 * Suggestions Google du jour : « masque byoma collagene », « masque byoma
 * avis », « masque byoma utilisation », « masque byoma combien de fois par
 * semaine », « byoma avis composition », « byoma avis yuka », « byoma
 * masque peel off ». Buzz : Paris Select Book (masque au collagène en
 * rupture à chaque retour en rayon, TikTok), lancement Marie Claire UK
 * (13/04/2026), vendu chez Sephora France.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 05/12/2026. Masque Bio-Collagen Radiance (5061078390948) : 8,27. Marque
 * Byoma : 44 fiches à 16 ou plus, 78 avec Ceramide NP. Masques dont le nom
 * contient « collag » et « peel » ou « wrapping » : 39 ; 18 avec POLYVINYL
 * ALCOHOL (note médiane 8,39), 21 sans (15,98). Couleurs
 * (`cosme_check.ingredients`) : POLYVINYL ALCOHOL, POLYSORBATE 60, SODIUM
 * POLYSTYRENE SULFONATE, PEG-100 STEARATE orange ; AQUA, SIMMONDSIA
 * CHINENSIS SEED OIL, METHYLPROPANEDIOL, COLLAGEN EXTRACT, CERAMIDE NP vert.
 */
const article: Article = {
  slug: "masque-byoma",
  titre: "Masque BYOMA au collagène : le chouchou de TikTok a 8,27, sa crème 16,63. On a lu pourquoi",
  titreSeo: "BYOMA collagène : masque ou crème ? Avis",
  resume:
    "Chez BYOMA, le collagène est dans le masque, pas dans une crème. Ce masque viral obtient 8,27, la crème hydratante 16,63 : on a lu pourquoi.",
  chapo:
    "Le masque Bio-Collagen de BYOMA obtient 8,27 dans l'app, deux fois moins que la meilleure crème de la marque. ++Ce n'est pas le collagène qui coince, c'est le film qui se pèle.++ On a lu sa liste, et 39 masques du même genre.",
  publieLe: "2026-12-05",
  modifieLe: "2026-12-25",
  minutes: 3,
  theme: "Masque BYOMA",
  motsCles: [
    "masque byoma",
    "masque byoma collagene",
    "byoma creme collagene",
    "byoma masque",
    "masque byoma avis",
    "byoma avis composition",
    "byoma masque peel off",
    "masque byoma combien de fois par semaine",
    "byoma",
  ],
  categorie: "Tendances",
  couverture: {
    src: "/image/blog/masque-byoma.webp",
    alt: "Une femme souriante retire de son visage un masque transparent qui se décolle comme un film.",
    largeur: 1023,
    hauteur: 681,
    credit: "viralbus, via Flickr",
    licence: "CC BY-SA 2.0",
    source: "https://www.flickr.com/photos/19414697@N00/3075848636",
    position: "50% 30%",
  },
  blocs: [
    { type: "h2", texte: "Le masque BYOMA, c'est quoi ?" },
    {
      type: "p",
      texte:
        "C'est un masque « peel-off » : tu l'étales, il sèche en un film transparent, puis tu le retires d'un geste. Lancé au printemps ([Marie Claire, 13 avril 2026](https://www.marieclaire.co.uk/beauty/skincare/byoma-bio-collagen-radiance-mask)), il part en rupture à chaque retour en rayon, porté par TikTok ([Paris Select Book](https://www.parisselectbook.com/?p=227218)).",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 8.27, sur: 20, libelle: "pour le masque Bio-Collagen", couleur: "orange" },
        { valeur: 44, libelle: "produits BYOMA notés 16 ou plus" },
        { valeur: 32, libelle: "ingrédients, et le collagène en 16e place" },
      ],
      legende: "Base Cosme Check, fiches actives de la marque Byoma, relevé du 2026-12-05.",
    },

    { type: "h2", texte: "Pourquoi le masque BYOMA a-t-il une note si basse ?" },
    {
      type: "p",
      texte:
        "À cause de quatre ingrédients classés orange, c'est-à-dire pénalisés. Le premier est l'alcool polyvinylique (Polyvinyl Alcohol), en 4e place : un polymère, une longue molécule qui forme le film à peler. Les trois autres sont des émulsifiants, qui mélangent l'eau et l'huile.",
    },
    {
      type: "inci",
      produit: "BYOMA, Bio-Collagen Radiance Facial Mask",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Simmondsia Chinensis Seed Oil", couleur: "vert", position: 2, note: "L'huile de jojoba." },
        { nom: "Polyvinyl Alcohol", couleur: "orange", position: 4, note: "Le film qui se pèle.", vedette: true },
        { nom: "Polysorbate 60", couleur: "orange", position: 8 },
        { nom: "Sodium Polystyrene Sulfonate", couleur: "orange", position: 12 },
        { nom: "PEG-100 Stearate", couleur: "orange", position: 15 },
        { nom: "Collagen Extract", couleur: "vert", position: 16, note: "Le collagène de l'étiquette." },
      ],
      legende: "Liste de la fiche BYOMA Bio-Collagen Radiance Facial Mask, couleurs de la base Cosme Check, relevé du 2026-12-05.",
    },
    {
      type: "barres",
      titre: "Six produits BYOMA, six notes",
      sur: 20,
      barres: [
        { libelle: "Moisturizing Gel-Cream", valeur: 16.63 },
        { libelle: "Brightening Serum", valeur: 16.59 },
        { libelle: "Clarifying Serum", valeur: 16.35 },
        { libelle: "Crème Hydratante Riche", valeur: 12.43 },
        { libelle: "Creamy Jelly Cleanser", valeur: 12.13 },
        { libelle: "Masque Bio-Collagen", valeur: 8.27 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-05.",
    },
    {
      type: "appli",
      titre: "Ton masque à peler, l'app lit son film pour toi",
      points: [
        "Scanne le pot : la liste s'affiche, ingrédient par ingrédient.",
        "Le collagène en vert, le film et les émulsifiants en orange.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "BYOMA, Bio-Collagen Radiance Facial Mask",
        note: 8.27,
        lignes: [
          { nom: "Polyvinyl Alcohol", couleur: "orange" },
          { nom: "Polysorbate 60", couleur: "orange" },
          { nom: "Collagen Extract", couleur: "vert" },
          { nom: "Ceramide NP", couleur: "vert" },
        ],
      },
    },

    { type: "h2", texte: "Tous les masques collagène à peler sont-ils pareils ?" },
    {
      type: "p",
      texte:
        "Non : tout dépend de ce qui fait le film. Dans notre base, les masques collagène à peler ou à laisser la nuit se coupent en deux familles, et l'alcool polyvinylique fait toute la différence.",
    },
    {
      type: "comparaison",
      avant: { titre: "Avec alcool polyvinylique", points: ["18 masques.", "Note médiane 8,39."] },
      apres: { titre: "Sans alcool polyvinylique", points: ["21 masques.", "Note médiane 15,98."] },
      legende: "Base Cosme Check, 39 masques au collagène « peel-off » ou « wrapping », relevé du 2026-12-05.",
    },
    {
      type: "p",
      texte:
        "Et le collagène ? Sa molécule est bien trop grosse pour entrer dans la peau ([Bos et Meinardi, 2000](https://pubmed.ncbi.nlm.nih.gov/10839713/)) : il hydrate la surface, c'est tout. On l'a expliqué dans notre article sur la [crème au collagène](/blog/creme-collagene).",
    },

    { type: "h2", texte: "Comment choisir un masque collagène ?" },
    {
      type: "etapes",
      titre: "En rayon, en 3 gestes",
      etapes: [
        { titre: "Retourne le pot", texte: "La liste INCI, celle des ingrédients, est au dos.", picto: "flacon" },
        { titre: "Cherche Polyvinyl Alcohol", texte: "Dans les cinq premiers, c'est un masque à film.", picto: "loupe" },
        { titre: "Un doute ? Scanne-le", texte: "La note et les couleurs s'affichent en dix secondes.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le reste de la gamme BYOMA est souvent bien noté. Le masque perd des points pour son film, pas pour son collagène. Même piège chez [Biodance](/blog/masque-biodance) : lis la liste avec notre [méthode en 5 étapes](/blog/analyse-composition-cosmetique).",
    },
  ],
  faq: [
    {
      question: "Byoma crème collagène ?",
      reponse:
        "Dans notre base, BYOMA ne vend pas de crème au collagène : le produit au collagène de la marque est le masque Bio-Collagen, noté 8,27. Sa crème la mieux notée, la Moisturizing Gel-Cream, est notée 16,63 et mise sur les céramides. Si tu cherches la texture d'une crème avec du collagène, regarde la liste avant d'acheter.",
    },
    {
      question: "Masque BYOMA collagène : combien de fois par semaine ?",
      reponse:
        "Suis la notice de la boîte. La plupart des masques à peler se posent une ou deux fois par semaine, pas tous les jours : le film tire un peu sur la peau en partant. Étale une couche épaisse, attends qu'elle devienne un film transparent, en général 20 à 30 minutes, puis retire-la doucement.",
    },
    {
      question: "Byoma : avis sur la composition ?",
      reponse:
        "Plutôt bon : 44 produits BYOMA dépassent 16 dans notre base, et la plupart misent sur des céramides, des lipides proches de ceux de ta peau. Les notes basses viennent de produits précis : le masque Bio-Collagen à 8,27, à cause de son film, et les crèmes solaires, à cause de leurs filtres.",
    },
    {
      question: "Masque BYOMA : avis ?",
      reponse:
        "Il laisse la peau douce et lisse après la pose, c'est ce que montrent les vidéos. Mais sa note est de 8,27 : quatre ingrédients orange, dont le film à peler. Si tu veux un masque collagène mieux noté, cherche une liste sans Polyvinyl Alcohol : sans lui, la note médiane monte à 15,98 dans notre base.",
    },
  ],
  notes: [
    { produit: "BYOMA, Bio-Collagen Radiance Facial Mask", ean: "5061078390948", note: 8.27, releveeLe: "2026-12-05" },
    { produit: "BYOMA, Moisturizing Gel-Cream (20 ml)", ean: "5060489794949", note: 16.63, releveeLe: "2026-12-05" },
    { produit: "BYOMA, Brightening Serum (30 ml)", ean: "5060489793430", note: 16.59, releveeLe: "2026-12-05" },
    { produit: "BYOMA, Clarifying Serum (30 ml)", ean: "5060489793218", note: 16.35, releveeLe: "2026-12-05" },
    { produit: "BYOMA, Crème Hydratante Riche", ean: "5060489792358", note: 12.43, releveeLe: "2026-12-05" },
    { produit: "BYOMA, Creamy Jelly Cleanser", ean: "5060489793072", note: 12.13, releveeLe: "2026-12-05" },
  ],
};

export default article;
