import type { Article } from "@/contenu/articles";

/**
 * Publié le 11/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients » (`lanoline` sortait de la
 * fenêtre des dix derniers, la famille tombait à 2 sur 3).
 *
 * Volumes (Planificateur, 11/12/2026, France, toutes langues) : « beurre de
 * karité » 10 k à 100 k ; « beurre de karité visage » et « beurre de karité
 * bienfaits » 1 k à 10 k ; « beurre de karité comédogène » 100 à 1 k (+900 %
 * sur trois mois, concurrence faible) ; « beurre de karité pur », « crème
 * karité » 100 à 1 k ; « gel douche karité » 10 à 100. Le 06/12 (French) :
 * « beurre de karité » 10 k à 100 k, « visage », « cheveu », « karité » 1 k à
 * 10 k. Suggestions du jour : « beurre de karité est il bon pour le visage /
 * comedogene / bon pour les cheveux / hydratant », « beurre de karité
 * comédogène ou non / indice comédogène / boutons ». Premiers résultats :
 * Aroma-Zone et Compagnie des Sens (pages de vente, indice « 0 » sans
 * source), aucun produit « karité » lu.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 11/12/2026. 67 489 fiches citent Butyrospermum Parkii dans leur liste.
 * 4 578 fiches ont « karité » ou « shea » dans le nom ; 4 355 avec une liste
 * lisible (3 ingrédients et plus). Karité vrai = Butyrospermum, Vitellaria,
 * Shea butter ou oil, hors dérivés (PEG-, PPG-, glycerides, esters…). 1 592
 * le placent dans les cinq premiers (36,6 %), place médiane 7 ; 1 105 après
 * le parfum ; 91 n'ont qu'un dérivé. Derrière le parfum ou dérivé seul, par
 * rubrique : lèvres 12 sur 201 (6 %), crèmes et laits 154 sur 1 179 (13,1 %),
 * mains 64 sur 426 (15 %), soins cheveux 157 sur 621 (25,3 %), shampooings
 * 241 sur 646 (37,3 %), gels douche, savons et bains 469 sur 771 (60,8 %) ;
 * tous 1 196 sur 4 355 (27,5 %). 223 fiches de karité pur (1 ou 2
 * ingrédients), note médiane 20. Couleurs (`cosme_check.ingredients`) :
 * SODIUM LAURETH SULFATE, PEG-75 SHEA BUTTER GLYCERIDES, COCAMIDE MEA
 * orange ; PARFUM jaune ; AQUA, GLYCERIN, BUTYROSPERMUM PARKII BUTTER vert.
 */
const article: Article = {
  slug: "beurre-de-karite",
  titre: "Beurre de karité : pur, il a 20 sur 20. Dans 6 gels douche « karité » sur 10, il passe derrière le parfum",
  titreSeo: "Beurre de karité : visage, bienfaits, pièges",
  resume:
    "Le beurre de karité pur a 20 sur 20. Mais sur 4 355 produits « karité », 6 gels douche sur 10 le mettent derrière le parfum ou n'en ont qu'un dérivé.",
  chapo:
    "Le beurre de karité est une graisse végétale qui nourrit la peau sèche, et pur, il obtient ++20 sur 20++ dans l'app. Le problème, c'est le mot « karité » sur l'étiquette : on a lu 4 355 produits qui l'affichent, et beaucoup en contiennent très peu.",
  publieLe: "2026-12-11",
  modifieLe: "2026-12-11",
  minutes: 3,
  theme: "Beurre de karité",
  motsCles: [
    "beurre de karité",
    "beurre de karité visage",
    "beurre de karité bienfaits",
    "beurre de karité comédogène",
    "beurre de karité pur",
    "crème karité",
    "gel douche karité",
    "butyrospermum parkii",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/beurre-de-karite.webp",
    alt: "Du beurre de karité brut, jaune, servi à la spatule dans un pot, au-dessus d'une grande calebasse.",
    largeur: 1024,
    hauteur: 683,
    credit: "daveynin, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/44124370018@N01/3760127384",
  },
  blocs: [
    { type: "h2", texte: "C'est quoi, le beurre de karité ?" },
    {
      type: "p",
      texte:
        "C'est la graisse tirée de la noix du karité, un arbre d'Afrique de l'Ouest. Dans la liste INCI, la liste des ingrédients au dos, il s'appelle **Butyrospermum Parkii Butter**. Il forme un film doux qui limite la perte d'eau : c'est pour ça qu'on l'aime sur la peau sèche en hiver.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 67489, libelle: "fiches de notre base en contiennent" },
        { valeur: 20, sur: 20, libelle: "le beurre de karité pur de L'Occitane", couleur: "vert" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-11.",
    },

    { type: "h2", texte: "Ton produit « au karité » en contient-il vraiment ?" },
    {
      type: "p",
      texte:
        "Pas toujours. En Europe, les ingrédients dosés à plus de 1 % s'écrivent du plus dosé au moins dosé ([règlement (CE) 1223/2009](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32009R1223), article 19). Le parfum est rarement très dosé : un karité écrit après lui est à petite dose.",
    },
    {
      type: "barres",
      titre: "Karité derrière le parfum, ou simple dérivé",
      unite: "%",
      sur: 100,
      barres: [
        { libelle: "Gels douche, savons, bains", valeur: 60.8 },
        { libelle: "Shampooings", valeur: 37.3 },
        { libelle: "Soins des cheveux", valeur: 25.3 },
        { libelle: "Crèmes pour les mains", valeur: 15 },
        { libelle: "Crèmes et laits", valeur: 13.1 },
        { libelle: "Soins des lèvres", valeur: 6 },
      ],
      legende: "Base Cosme Check : 4 355 produits avec « karité » ou « shea » dans le nom, liste lue, relevé du 2026-12-11.",
    },
    {
      type: "inci",
      produit: "Cadum, Crème Douche Surgras Beurre de Karité",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Sodium Laureth Sulfate", couleur: "orange", position: 2 },
        { nom: "Glycerin", couleur: "vert", position: 3 },
        { nom: "Parfum", couleur: "jaune", position: 6 },
        {
          nom: "PEG-75 Shea Butter Glycerides",
          couleur: "orange",
          position: 13,
          note: "Un dérivé du karité rendu soluble dans l'eau, en 13e place.",
          vedette: true,
        },
      ],
      legende: "Liste de la fiche Cadum Crème Douche Surgras Beurre de Karité (400 ml), couleurs de la base Cosme Check, relevé du 2026-12-11.",
    },
    {
      type: "appli",
      titre: "Le vrai karité ou un dérivé ? L'app te le montre",
      points: [
        "Scanne le code-barres : la liste s'affiche, ingrédient par ingrédient.",
        "Tu vois tout de suite si le karité est avant ou après le parfum.",
        "Chaque ingrédient a sa couleur, et la note tombe en quelques secondes.",
      ],
      ecran: {
        produit: "Cadum, Crème Douche Surgras Beurre de Karité",
        note: 7.04,
        lignes: [
          { nom: "Sodium Laureth Sulfate", couleur: "orange" },
          { nom: "Parfum", couleur: "jaune" },
          { nom: "PEG-75 Shea Butter Glycerides", couleur: "orange" },
        ],
      },
    },

    { type: "h2", texte: "Le karité en tête de liste suffit-il pour une bonne note ?" },
    {
      type: "p",
      texte:
        "Non : la note dépend de tout le reste. La crème mains L'Occitane met 20 % de karité en deuxième place, mais ajoute cinq émulsifiants et conservateurs classés orange. La Nivea n'a le karité qu'en dixième place, et aucun orange.",
    },
    {
      type: "barres",
      titre: "Quatre produits au karité, quatre notes",
      sur: 20,
      barres: [
        { libelle: "L'Occitane, Beurre de Karité pur", valeur: 20 },
        { libelle: "Nivea, Crème Mains Softcare (karité 10e)", valeur: 16 },
        { libelle: "L'Occitane, Crème Mains Karité 20 % (karité 2e)", valeur: 7.56 },
        { libelle: "Cadum, Crème Douche Surgras (dérivé 13e)", valeur: 7.04 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-11.",
    },

    { type: "h2", texte: "Le beurre de karité est-il bon pour le visage ?" },
    {
      type: "p",
      texte:
        "Oui pour une peau sèche, avec modération. Une [revue de 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5796020/) le classe parmi les graisses végétales qui aident la barrière de la peau. Un produit comédogène, c'est un produit qui bouche les pores. Les notes de comédogénicité viennent surtout de vieux tests sur l'oreille de lapin ([on t'explique ici](/blog/comedogene)).",
    },
    {
      type: "etapes",
      titre: "Sur le visage, en 3 gestes",
      etapes: [
        { titre: "Une noisette, pas plus", texte: "Chauffe-la entre tes doigts jusqu'à ce qu'elle fonde.", picto: "main" },
        { titre: "Le soir, sur les zones sèches", texte: "Joues, contour des lèvres, ailes du nez qui pèlent.", picto: "lune" },
        { titre: "Des petits boutons ? Teste d'abord", texte: "Trois soirs sur une petite zone avant tout le visage.", picto: "temps" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Pour vraiment profiter du karité, prends-le pur ou dans une crème qui le met avant le parfum. Pour l'hiver, vois aussi nos [lèvres gercées](/blog/levres-gercees), la [meilleure crème mains](/blog/meilleure-creme-mains), la [lanoline](/blog/lanoline) et l'[huile de ricin](/blog/huile-de-ricin).",
    },
  ],
  faq: [
    {
      question: "Le beurre de karité est-il bon pour le visage ?",
      reponse:
        "Oui, surtout pour une peau sèche ou qui tiraille en hiver : il limite la perte d'eau et assouplit. Une noisette fondue entre les doigts suffit, le soir, sur les zones sèches. Sur une peau grasse ou à boutons, teste-le d'abord quelques soirs sur une petite zone. Pur, il obtient 20 sur 20 dans notre base.",
    },
    {
      question: "Le beurre de karité est-il comédogène ?",
      reponse:
        "Il a la réputation d'être peu comédogène, mais les « indices » qu'on lit en ligne viennent de vieux tests sur l'oreille de lapin, peu fiables pour un visage. Chaque peau réagit à sa façon. Si de petits boutons apparaissent après quelques jours, arrête sur le visage et garde-le pour le corps, les mains et les lèvres.",
    },
    {
      question: "Le beurre de karité est-il bon pour les cheveux ?",
      reponse:
        "Il nourrit les longueurs sèches, en masque avant le shampooing. Dans les produits pour cheveux, regarde la liste : dans notre base, 37 % des shampooings « karité » le mettent derrière le parfum ou n'ont qu'un dérivé. Pour un masque, le karité pur reste le plus simple : un seul ingrédient, rien à décoder.",
    },
  ],
  notes: [
    { produit: "L'Occitane en Provence, Beurre de Karité (150 ml)", ean: "3253581171899", note: 20, releveeLe: "2026-12-11" },
    { produit: "Nivea, Crème Mains Softcare Beurre de Karité (100 ml)", ean: "0000042300335", note: 16, releveeLe: "2026-12-11" },
    { produit: "L'Occitane en Provence, Crème Mains Peaux Sèches Beurre de Karité 20 % (30 ml)", ean: "3253581440537", note: 7.56, releveeLe: "2026-12-11" },
    { produit: "Cadum, Crème Douche Surgras Beurre de Karité (400 ml)", ean: "3600551054339", note: 7.04, releveeLe: "2026-12-11" },
  ],
};

export default article;
