import type { Article } from "@/contenu/articles";

/**
 * Publié le 06/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients » (`creme-collagene`
 * sortait de la fenêtre des dix derniers).
 *
 * Volumes (Planificateur, « Trouver de nouveaux mots clés », 06/12/2026,
 * France, French) : « huile de ricin » et « beurre de karité » 10 k à
 * 100 k ; « huile de ricin cils », « huile de ricin cheveux », « huile de
 * ricin bienfaits », « huile de ricin pharmacie », « huile de ricin bio »
 * 1 k à 10 k. Suggestions Google du jour : « huile de ricin cils », « cils
 * résultat au bout de combien de temps », « cils combien de fois par
 * semaine », « danger peau », « c'est bon pour le visage ». Premiers
 * résultats : Aroma-Zone, Compagnie des Sens (vendeurs d'huile), aucune
 * composition lue ni notée.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 06/12/2026. RICINUS COMMUNIS SEED OIL dans 20 677 fiches (note médiane
 * 12,25) dont 7 805 pour les lèvres (baumes 2 821, rouges 2 748, gloss 980,
 * baumes teintés 975, crayons 281). PEG-40 HYDROGENATED CASTOR OIL dans
 * 27 481 fiches (médiane 7,47). Soins des cils et sourcils : 92 avec huile
 * de ricin (médiane 16,49), 327 sans (12,25) ; 36 avec un analogue de
 * prostaglandine (bimatoprost, norbimatoprost, dechloro dihydroxy difluoro
 * ethylcloprostenolamide, isopropyl cloprostenate). Couleurs
 * (`cosme_check.ingredients`) : RICINUS COMMUNIS SEED OIL, HYDROGENATED
 * CASTOR OIL vert ; PEG-40 HYDROGENATED CASTOR OIL, POLYSORBATE 21 orange ;
 * METHYLPARABEN rouge ; ALCOHOL DENAT. jaune.
 */
const article: Article = {
  slug: "huile-de-ricin",
  titre: "Huile de ricin pour les cils : aucune étude ne prouve qu'elle les fait pousser. Voici ce que disent 20 677 listes",
  titreSeo: "Huile de ricin : cils, danger et composition",
  resume:
    "L'huile de ricin est classée verte et les flacons purs ont 20. Mais son dérivé PEG-40 est orange, et rien ne prouve qu'elle allonge les cils.",
  chapo:
    "L'huile de ricin est un ingrédient sûr, classé vert dans l'app. ++Mais aucune étude publiée ne montre qu'elle fait pousser les cils.++ On a lu 20 677 listes qui en contiennent : la surprise est ailleurs.",
  publieLe: "2026-12-06",
  modifieLe: "2026-12-20",
  minutes: 3,
  theme: "Huile de ricin",
  motsCles: [
    "huile de ricin",
    "huile de ricin cils",
    "huile de ricin danger",
    "huile de ricin bienfaits",
    "huile de ricin pharmacie",
    "ricinus communis seed oil",
    "peg-40 hydrogenated castor oil",
    "sérum cils",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/huile-de-ricin.webp",
    alt: "Des fruits verts et épineux de ricin sur leurs tiges rouges, avec quelques capsules brunes ouvertes.",
    largeur: 1200,
    hauteur: 674,
    credit: "Mutebi Ivan Junior, via wordpress",
    licence: "CC0",
    source: "https://wordpress.org/photos/photo/3526af58fe/",
  },
  blocs: [
    { type: "h2", texte: "C'est quoi, l'huile de ricin ?" },
    {
      type: "p",
      texte:
        "C'est l'huile des graines du ricin, une plante tropicale. Sur une étiquette, elle s'appelle *Ricinus Communis Seed Oil*. La graine contient un poison, la ricine, mais il ne passe pas dans l'huile vendue en cosmétique ([Cosmetic Ingredient Review, 2007](https://pubmed.ncbi.nlm.nih.gov/18080873/)).",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 20677, libelle: "produits de notre base en contiennent" },
        { valeur: 7805, libelle: "sont des produits pour les lèvres" },
        { valeur: 92, libelle: "sont des soins pour les cils" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-06.",
    },

    { type: "h2", texte: "Pourquoi un produit « au ricin » peut-il avoir une note basse ?" },
    {
      type: "p",
      texte:
        "Parce que le ricin a un cousin transformé, le *PEG-40 Hydrogenated Castor Oil*. C'est la même huile, modifiée pour devenir un émulsifiant, qui mélange l'eau et l'huile.",
    },
    {
      type: "comparaison",
      avant: { titre: "PEG-40 Hydrogenated Castor Oil", points: ["Classé orange.", "Dans 27 481 produits.", "Note médiane 7,47."] },
      apres: { titre: "Ricinus Communis Seed Oil", points: ["Classée verte.", "Dans 20 677 produits.", "Note médiane 12,25."] },
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-06.",
    },
    {
      type: "p",
      texte:
        "Dans ce sérum cils de grande marque, le ricin n'arrive qu'en 12e place. Avant lui, le PEG-40 et le méthylparabène, un conservateur autorisé jusqu'à 0,4 % ([règlement (CE) 1223/2009](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32009R1223), annexe V) mais classé rouge par l'app.",
    },
    {
      type: "inci",
      produit: "L'Oréal Paris, Clinically Proven Lash Serum",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Alcohol Denat.", couleur: "jaune", position: 2 },
        { nom: "PEG-40 Hydrogenated Castor Oil", couleur: "orange", position: 6, note: "Le cousin transformé." },
        { nom: "Polysorbate 21", couleur: "orange", position: 9 },
        { nom: "Methylparaben", couleur: "rouge", position: 11 },
        { nom: "Ricinus Communis Seed Oil", couleur: "vert", position: 12, note: "L'huile de ricin.", vedette: true },
      ],
      legende: "Liste de la fiche L'Oréal Paris Clinically Proven Lash Serum, couleurs de la base Cosme Check, relevé du 2026-12-06.",
    },
    {
      type: "appli",
      titre: "Le ricin et son cousin orange, l'app les distingue pour toi",
      points: [
        "Scanne le code-barres : la liste s'affiche, ingrédient par ingrédient.",
        "L'huile de ricin en vert, le PEG-40 en orange.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "L'Oréal Paris, Clinically Proven Lash Serum",
        note: 8.01,
        lignes: [
          { nom: "PEG-40 Hydrogenated Castor Oil", couleur: "orange" },
          { nom: "Methylparaben", couleur: "rouge" },
          { nom: "Ricinus Communis Seed Oil", couleur: "vert" },
        ],
      },
    },

    { type: "h2", texte: "L'huile de ricin fait-elle pousser les cils ?" },
    {
      type: "p",
      texte:
        "Rien ne le prouve : nous n'avons trouvé aucun essai clinique publié. Elle gaine les cils et les fait briller, ce qui les rend plus visibles.",
    },
    {
      type: "barres",
      titre: "Cinq soins cils, cinq notes",
      sur: 20,
      barres: [
        { libelle: "Melvita, huile de ricin", valeur: 20 },
        { libelle: "Matis, Boost-Eyes", valeur: 16.15 },
        { libelle: "Catrice, Caffeine Kick", valeur: 16.06 },
        { libelle: "Anastasia Beverly Hills, Brow Genius", valeur: 12.08 },
        { libelle: "L'Oréal Paris, Lash Serum", valeur: 8.01 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-06.",
    },
    {
      type: "p",
      texte:
        "Les sérums qui allongent vraiment misent souvent sur un analogue de prostaglandine, cousin de collyres pour le glaucome. L'Anses a reçu en 2025 le cas d'un changement de couleur des yeux ([Anses, 2025](https://www.anses.fr/en/content/eyelash-growth-serums-may-change-your-eye-colour)).",
    },

    { type: "h2", texte: "Huile de ricin sur le visage : rides, taches, cernes ?" },
    {
      type: "p",
      texte:
        "Elle nourrit les zones sèches, mais aucune étude publiée ne montre qu'elle efface rides, taches ou cernes. Contre les taches, mise sur [la crème solaire](/blog/spf-50-visage-7-erreurs).",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Ce qu'on lit en ligne",
        points: ["Elle efface les rides.", "Elle éclaircit les taches brunes.", "Elle dégonfle poches et cernes."],
      },
      apres: {
        titre: "Ce qu'elle fait vraiment",
        points: ["Elle nourrit et adoucit la peau sèche.", "Son film brillant lisse l'aspect, pas la ride.", "Aucune étude sur les taches ou les cernes."],
      },
    },

    { type: "h2", texte: "Comment utiliser l'huile de ricin sur les cils ?" },
    {
      type: "etapes",
      titre: "Le soir, en 3 gestes",
      etapes: [
        { titre: "Prends un flacon pur", texte: "La liste ne doit dire que Ricinus Communis Seed Oil.", picto: "flacon" },
        { titre: "Une goutte sur une brosse propre", texte: "Sur les cils démaquillés, sans toucher l'œil.", picto: "goutte" },
        { titre: "Un doute sur un sérum ? Scanne-le", texte: "La note et les couleurs s'affichent en dix secondes.", picto: "scan" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le ricin pur est sûr, mais il ne fait pas de miracle. Si l'œil pique ou rougit, arrête et demande à ton pharmacien. Pour lire n'importe quelle liste, suis notre [méthode en 5 étapes](/blog/analyse-composition-cosmetique).",
    },
  ],
  faq: [
    {
      question: "Huile de ricin cils : résultat au bout de combien de temps ?",
      reponse:
        "Les cils paraissent plus brillants et plus fournis dès la première pose, parce que l'huile les gaine. Pour la longueur, aucune étude ne montre d'effet. Un cil vit plusieurs semaines avant de tomber : si tu testes, compte au moins un à deux mois, une fois par jour le soir, et juge sur photo.",
    },
    {
      question: "Huile de ricin : danger pour la peau ?",
      reponse:
        "Non, pour la plupart des gens. Les experts américains du Cosmetic Ingredient Review l'ont jugée sûre en cosmétique en 2007, et l'app la classe verte. Elle peut rarement provoquer une allergie : fais un essai sur l'avant-bras, et évite le contact direct avec l'œil. Une réaction qui dure, c'est le pharmacien.",
    },
    {
      question: "L'huile de ricin, c'est bon pour le visage ?",
      reponse:
        "Elle nourrit bien les zones sèches, mais elle est très épaisse et collante. Sur le visage, on la trouve plutôt en petite dose dans un mélange. Si ta peau marque vite, teste-la sur une petite zone avant : notre article sur les [produits comédogènes](/blog/comedogene) explique comment repérer ce qui bouche les pores.",
    },
  ],
  notes: [
    { produit: "Melvita, Huile de Ricin (50 ml)", ean: "3284410026141", note: 20, releveeLe: "2026-12-06" },
    { produit: "Matis Paris, Réponse Regard Boost-Eyes", ean: "3579209000298", note: 16.15, releveeLe: "2026-12-06" },
    { produit: "Catrice, Sérum Cils et Sourcils Caffeine Kick (9 ml)", ean: "4059729087904", note: 16.06, releveeLe: "2026-12-06" },
    { produit: "Anastasia Beverly Hills, Brow Genius (2 ml)", ean: "0689304188579", note: 12.08, releveeLe: "2026-12-06" },
    { produit: "L'Oréal Paris, Clinically Proven Lash Serum (1,9 ml)", ean: "3600523717118", note: 8.01, releveeLe: "2026-12-06" },
  ],
};

export default article;
