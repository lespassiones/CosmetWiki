import type { Article } from "@/contenu/articles";

/**
 * Publié le 08/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « routines » (`levres-gercees` sortait de
 * la fenêtre des dix derniers, qui ne gardait qu'une routine).
 *
 * Volumes (Planificateur, 08/12/2026, France, toutes langues) : « toleriane »
 * 1 k à 10 k ; « crème peau sensible », « crème visage peau sensible »,
 * « crème hydratante peau sensible », « peau sensible », « peau réactive »,
 * « crème sans parfum », « sensibio » 100 à 1 k. Suggestions Google du jour :
 * « crème peau sensible pharmacie », « … la roche posay », « … avene »,
 * « … bioderma » ; « crème visage peau sensible sans parfum », « … mixa » ;
 * « peau sensible c'est quoi ». Premiers résultats : Meilleurtest, Notino,
 * Sephora, Aroma-Zone, Pharmashopi (sélections et magasins), aucune liste
 * lue en nombre.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, rubrique « crème
 * hydratante » (visage et corps), relevé du 08/12/2026. 547 fiches dont le
 * nom dit « sensible » : PARFUM ou FRAGRANCE dans 311 (56,9 %), au moins un
 * allergène du parfum de l'annexe III écrit dans 196 (35,8 %) ; note médiane
 * 16,13 sans parfum, 12,15 avec. Toute la rubrique : 49 319 fiches, parfum
 * dans 72,1 %. Visage seul (« visage » dans le nom) : 92 fiches, parfum dans
 * 48. Couleurs (`cosme_check.ingredients`) : AQUA, GLYCERIN, CETYL ALCOHOL,
 * PRUNUS AMYGDALUS DULCIS OIL, TOCOPHEROL vert ; DIMETHICONE,
 * CHLORHEXIDINE DIGLUCONATE, PARFUM jaune ; PEG-40 STEARATE orange.
 */
const article: Article = {
  slug: "creme-peau-sensible",
  titre: "Ta crème « peau sensible » sent bon ? Normal : une sur deux contient du parfum. On a lu 547 listes",
  titreSeo: "Crème peau sensible : 1 sur 2 a du parfum",
  resume:
    "Crème peau sensible : 57 % de celles qu'on a lues contiennent du parfum. Comment la choisir, la routine en 3 gestes et 7 crèmes notées.",
  chapo:
    "Une crème « peau sensible » n'est pas forcément sans parfum. Sur 547 crèmes hydratantes qui portent ce mot dans leur nom, ++311 en contiennent++. Bonne nouvelle : ça se repère en dix secondes au dos du tube.",
  publieLe: "2026-12-08",
  modifieLe: "2026-12-23",
  minutes: 3,
  theme: "Crème peau sensible",
  motsCles: [
    "crème peau sensible",
    "crème visage peau sensible",
    "crème hydratante peau sensible",
    "peau sensible",
    "peau réactive",
    "crème sans parfum",
    "toleriane",
    "sensibio",
  ],
  categorie: "Routines",
  couverture: {
    src: "/image/blog/creme-peau-sensible.webp",
    alt: "Fleurs blanches à cœur jaune, de la famille de la camomille, sur un fond vert flou.",
    largeur: 1200,
    hauteur: 938,
    credit: "chaithanya krishnan, via Unsplash et Wikimedia Commons",
    licence: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Fragrant_chamomile_(Unsplash).jpg",
  },
  blocs: [
    { type: "h2", texte: "Une crème « peau sensible », c'est sans parfum ?" },
    {
      type: "p",
      texte:
        "Pas toujours, loin de là. Le mot sur l'étiquette promet de la douceur, mais aucune règle ne dit ce que la crème doit contenir. On a ouvert les listes de notre base pour compter.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 547, libelle: "crèmes « peau sensible » lues dans notre base" },
        { valeur: 56.9, unite: "%", libelle: "contiennent du parfum" },
        { valeur: 35.8, unite: "%", libelle: "affichent un allergène du parfum" },
      ],
      legende: "Base Cosme Check, rubrique crème hydratante, fiches actives, relevé du 2026-12-08.",
    },
    {
      type: "p",
      texte:
        "Une peau sensible, c'est une peau qui pique, chauffe ou tiraille facilement, souvent sans rien de visible ([définition des experts, *Acta Dermato-Venereologica*, 2017](https://doi.org/10.2340/00015555-2523)). C'est une sensation, pas un type de peau : on peut l'avoir grasse ou sèche.",
    },

    { type: "h2", texte: "Pourquoi le parfum compte autant ?" },
    {
      type: "p",
      texte:
        "Le parfum est une cause connue d'allergie de contact aux cosmétiques. C'est pour ça que l'Europe oblige à écrire ses allergènes dans la liste, et le [règlement (UE) 2023/1545](https://eur-lex.europa.eu/eli/reg/2023/1545/oj) en ajoute 56 pour les produits mis en vente depuis le 31 juillet 2026. Exemple avec une crème visage vendue pour peau sensible.",
    },
    {
      type: "inci",
      produit: "Mixa, La Crème Visage des Peaux Sensibles",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Glycerin", couleur: "vert", position: 2, note: "Elle retient l'eau." },
        { nom: "Cetyl Alcohol", couleur: "vert", position: 3, note: "Un alcool gras, doux." },
        { nom: "Prunus Amygdalus Dulcis Oil", couleur: "vert", position: 4 },
        { nom: "Dimethicone", couleur: "jaune", position: 6 },
        { nom: "PEG-40 Stearate", couleur: "orange", position: 9 },
        { nom: "Chlorhexidine Digluconate", couleur: "jaune", position: 11 },
        { nom: "Parfum", couleur: "jaune", position: 15, note: "Dernier de la liste, mais bien là.", vedette: true },
      ],
      legende: "Liste de la fiche Mixa La Crème Visage des Peaux Sensibles, couleurs de la base Cosme Check, relevé du 2026-12-08.",
    },
    {
      type: "appli",
      titre: "Le parfum caché dans ta crème, l'app le repère pour toi",
      points: [
        "Scanne le code-barres : la liste s'affiche, ingrédient par ingrédient.",
        "Ajoute le parfum à tes ingrédients à éviter : l'app te prévient.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "Mixa, La Crème Visage des Peaux Sensibles",
        note: 12.12,
        lignes: [
          { nom: "Glycerin", couleur: "vert" },
          { nom: "PEG-40 Stearate", couleur: "orange" },
          { nom: "Parfum", couleur: "jaune" },
        ],
      },
    },
    {
      type: "p",
      texte:
        "Le parfum ne fait pas toute la note. Dans notre base, la note médiane des crèmes « peau sensible » sans parfum est de 16,13, contre 12,15 avec. Mais la plus basse ci-dessous n'en contient pas : ce sont ses filtres solaires qui pèsent.",
    },
    {
      type: "barres",
      titre: "Sept crèmes peau sensible, sept notes",
      sur: 20,
      barres: [
        { libelle: "Nivea, Soin de Nuit Apaisant (sans parfum)", valeur: 16.58 },
        { libelle: "Eucerin, pH5 Crème Peaux Sensibles (parfum)", valeur: 16.47 },
        { libelle: "La Roche-Posay, Toleriane Sensitive (sans parfum)", valeur: 12.36 },
        { libelle: "Mixa, Crème Visage Peaux Sensibles (parfum)", valeur: 12.12 },
        { libelle: "Bioderma, Sensibio Rich (sans parfum)", valeur: 11.75 },
        { libelle: "Nivea, Soin de Jour Apaisant SPF 15 (sans parfum)", valeur: 7.89 },
        { libelle: "La Roche-Posay, Hydreane Riche (parfum)", valeur: 7.38 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-08.",
    },

    { type: "h2", texte: "Quelle routine pour une peau sensible ?" },
    {
      type: "p",
      texte:
        "Moins de produits, des listes courtes, et un essai avant d'adopter. L'[Académie américaine de dermatologie](https://www.aad.org/public/everyday-care/skin-care-basics/care/test-skin-care-products) conseille de tester un nouveau soin sur une petite zone pendant une semaine.",
    },
    {
      type: "etapes",
      titre: "Ta routine peau sensible en 3 gestes",
      etapes: [
        { titre: "Nettoie en douceur", texte: "Un nettoyant sans parfum, de l'eau tiède, et tu tamponnes sans frotter.", picto: "goutte" },
        { titre: "Hydrate avec une liste courte", texte: "Sans parfum, et si possible avec des [céramides](/blog/ceramides) : seules 30 crèmes « sensible » sur 600 en ont.", picto: "loupe" },
        { titre: "Teste avant d'adopter", texte: "Une noisette au creux du coude, matin et soir, sept à dix jours.", picto: "temps" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Lis la liste, pas l'étiquette. Même la [crème Nivea](/blog/creme-nivea-composition) affiche sept allergènes du parfum. Commence par connaître ton [type de peau](/blog/type-de-peau), puis lis la liste comme dans notre [méthode en 5 étapes](/blog/analyse-composition-cosmetique). Une rougeur qui dure : parles-en à un dermatologue.",
    },
  ],
  faq: [
    {
      question: "Peau sensible, c'est quoi ?",
      reponse:
        "C'est une peau qui réagit plus vite que la moyenne : elle pique, chauffe ou tiraille après un produit, le froid, le vent ou l'eau calcaire, souvent sans rougeur visible. Ce n'est pas un type de peau comme grasse ou sèche : une peau mixte peut aussi être sensible. Si les réactions sont fortes ou durent, demande l'avis d'un dermatologue.",
    },
    {
      question: "Crème peau sensible pharmacie : laquelle choisir ?",
      reponse:
        "Le rayon ne garantit rien : en pharmacie comme au supermarché, on trouve des crèmes « peau sensible » avec et sans parfum. Retourne le tube, vérifie que « parfum » ou « fragrance » n'apparaît pas, et préfère une liste courte. Toleriane Sensitive et Sensibio Rich, par exemple, n'en contiennent pas. Scanne-le pour voir sa note.",
    },
    {
      question: "Quelle crème hydratante pour peau sensible ?",
      reponse:
        "Une crème sans parfum, à la liste courte, qui garde l'eau dans la peau : glycérine en haut de liste, et si possible des céramides, les lipides qui tiennent la peau. Dans notre base, le soin de nuit apaisant Nivea (16,58) coche ces cases, sans parfum. Teste-la une semaine au creux du coude.",
    },
    {
      question: "Crème visage peau sensible sans parfum : comment la reconnaître ?",
      reponse:
        "Lis la fin de la liste INCI, la liste des ingrédients au dos : le parfum s'y écrit « parfum » ou « fragrance », souvent suivi de noms comme limonene ou linalool, des allergènes du parfum. S'il n'y a aucun de ces mots, la crème est sans parfum ajouté. Attention, « sans parfum » sur l'étiquette se vérifie aussi dans la liste.",
    },
  ],
  notes: [
    { produit: "Nivea, Soin de Nuit Apaisant Peaux Sensibles", ean: "4005900738912", note: 16.58, releveeLe: "2026-12-08" },
    { produit: "Eucerin, Crème Peaux Sensibles pH5 (75 ml)", ean: "4005800037665", note: 16.47, releveeLe: "2026-12-08" },
    { produit: "La Roche-Posay, Toleriane Sensitive Crème (40 ml)", ean: "3337875578486", note: 12.36, releveeLe: "2026-12-08" },
    { produit: "Mixa, La Crème Visage des Peaux Sensibles", ean: "3600551187891", note: 12.12, releveeLe: "2026-12-08" },
    { produit: "Bioderma, Sensibio Rich Crème Apaisante Peaux Sensibles Intolérantes (40 ml)", ean: "3401346673274", note: 11.75, releveeLe: "2026-12-08" },
    { produit: "Nivea, Soin de Jour Apaisant Peaux Sensibles SPF 15", ean: "4005900738820", note: 7.89, releveeLe: "2026-12-08" },
    { produit: "La Roche-Posay, Hydreane Riche Crème d'Eau Thermale Hydratant Peaux Sensibles (40 ml)", ean: "3337872410772", note: 7.38, releveeLe: "2026-12-08" },
  ],
};

export default article;
