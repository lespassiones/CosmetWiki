import type { Article } from "@/contenu/articles";

/**
 * Publié le 28/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients et compositions »
 * (`vaseline` sortait de la fenêtre des dix derniers).
 *
 * Volumes (Planificateur, France, French, 27/12/2026, moins de 60 jours) :
 * « phénoxyéthanol » 1 k à 10 k, concurrence faible.
 * Suggestions Google du 28/12/2026 : « phénoxyéthanol danger », « … cancer »,
 * « … cheveux », « … perturbateur endocrinien », « … c'est quoi »,
 * « … interdit en france », « … est-il dangereux », « phenoxyethanol est il
 * un alcool ».
 * Premiers résultats : ANSM, Que Choisir, PubMed, Cosmile Europe ; aucun ne
 * compte les produits ni ne se sert de la place de l'ingrédient dans la liste.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 28/12/2026 : 159 910 fiches sur 478 492 contiennent PHENOXYETHANOL
 * (33,4 %) ; crèmes hydratantes 21 628 sur 49 327 (43,8 %) ; lingettes bébé
 * 65 sur 345 (18,8 %), note médiane 11,84 avec contre 11,82 sans. Sur 42 000
 * crèmes hydratantes lues, celles dont le nom dit « aloe » et qui contiennent
 * du phénoxyéthanol placent l'aloe après lui dans 138 cas sur 608 (22,7 %).
 * Couleurs (`cosme_check.ingredients`) : PHENOXYETHANOL, DIMETHICONE jaune ;
 * AQUA, GLYCERIN, CERAMIDE NP, SODIUM HYALURONATE vert ; CETEARETH-20 orange.
 * Sources : SCCS, avis SCCS/1575/16 (2016) ; ANSM, décision du 13/03/2019 ;
 * règlement (CE) 1223/2009, annexe V et article 19.
 */
const article: Article = {
  slug: "phenoxyethanol",
  titre: "Phénoxyéthanol, danger ? Il est dans un cosmétique sur trois, et il trahit ce que contient vraiment ta crème",
  titreSeo: "Phénoxyéthanol danger ? 159 910 produits lus",
  resume:
    "Le phénoxyéthanol est un conservateur autorisé jusqu'à 1 %, présent dans un tiers de notre base. Le seul vrai point de vigilance : le siège des bébés.",
  chapo:
    "Le phénoxyéthanol n'est pas dangereux aux doses permises : c'est un conservateur autorisé jusqu'à 1 %, classé jaune dans Cosme Check. Une seule précaution compte, pour les fesses des tout-petits. ++Et il te dit en secret ce qui est vraiment dosé dans ta crème.++",
  publieLe: "2026-12-28",
  modifieLe: "2026-12-28",
  minutes: 3,
  theme: "Phénoxyéthanol",
  motsCles: [
    "phénoxyéthanol",
    "phenoxyethanol",
    "phénoxyéthanol danger",
    "phénoxyéthanol perturbateur endocrinien",
    "phénoxyéthanol interdit en france",
    "phenoxyethanol bébé",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/phenoxyethanol.webp",
    alt: "Un rayon de supermarché rempli de paquets de lingettes humides de toutes les couleurs.",
    largeur: 1200,
    hauteur: 800,
    credit: "維基小霸王, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Wet_wipes_on_a_shelf.jpg",
  },
  blocs: [
    { type: "h2", texte: "C'est quoi, le phénoxyéthanol ?" },
    {
      type: "p",
      texte:
        "Le phénoxyéthanol, c'est un conservateur : il empêche les bactéries et les moisissures de pousser dans le flacon une fois ouvert. Il remplace souvent les parabènes.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 33, unite: "%", libelle: "des produits de notre base en contiennent" },
        { valeur: 44, unite: "%", libelle: "des crèmes hydratantes" },
        { valeur: 19, unite: "%", libelle: "des lingettes pour bébé" },
      ],
      legende: "Base Cosme Check, fiches actives (159 910 sur 478 492), relevé du 2026-12-28.",
    },

    { type: "h2", texte: "Le phénoxyéthanol est-il dangereux ?" },
    {
      type: "p",
      texte:
        "Non, aux doses permises. Le comité d'experts européen (SCCS) l'a jugé sûr jusqu'à 1 %, enfants compris ([avis de 2016](https://health.ec.europa.eu/publications/phenoxyethanol_en)), et ce plafond est la loi ([règlement (CE) 1223/2009](https://eur-lex.europa.eu/eli/reg/2009/1223/oj), annexe V). Il n'est pas classé perturbateur endocrinien, c'est-à-dire une substance qui dérègle les hormones.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Ce qu'on lit en ligne",
        points: ["« Il est interdit en France. »", "« Il dérègle les hormones. »"],
      },
      apres: {
        titre: "Ce que disent les autorités",
        points: ["Autorisé jusqu'à 1 % en Europe, avec une mise en garde pour le siège des moins de 3 ans.", "Aucun avis officiel ne le classe perturbateur endocrinien."],
      },
      legende: "SCCS, avis de 2016 ; ANSM, décision du 13/03/2019.",
    },

    { type: "h2", texte: "Pourquoi le phénoxyéthanol t'aide à lire la liste des ingrédients ?" },
    {
      type: "p",
      texte:
        "La liste INCI, la liste officielle des ingrédients, les range du plus dosé au moins dosé, mais seulement au-dessus de 1 % ([règlement 1223/2009](https://eur-lex.europa.eu/eli/reg/2009/1223/oj), article 19). Le phénoxyéthanol ne dépasse jamais 1 % : ==tout ce qui est écrit après lui est dosé à 1 % ou moins==.",
    },
    {
      type: "inci",
      produit: "CeraVe, Lotion Hydratante visage et corps (562 ml)",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Glycerin", couleur: "vert", position: 2 },
        { nom: "Dimethicone", couleur: "jaune", position: 6 },
        { nom: "Phenoxyethanol", couleur: "jaune", position: 7, note: "La ligne du 1 %.", vedette: true },
        { nom: "Ceteareth-20", couleur: "orange", position: 9 },
        { nom: "Ceramide NP", couleur: "vert", position: 17 },
        { nom: "Sodium Hyaluronate", couleur: "vert", position: 23 },
      ],
      legende: "Liste de la fiche 3337875837200, base Cosme Check, couleurs de l'app, relevé du 2026-12-28.",
    },
    {
      type: "p",
      texte:
        "Céramides et acide hyaluronique agissent à petite dose : rien d'anormal ici. Mais si l'ingrédient du nom tombe après la ligne, c'est un indice. Dans nos crèmes « à l'aloe vera » qui en contiennent, l'aloe tombe après lui ++plus d'une fois sur cinq++.",
    },
    {
      type: "appli",
      titre: "La ligne du 1 %, l'app te la montre",
      points: [
        "Scanne le code-barres : la liste s'affiche dans l'ordre.",
        "Tu vois où tombe le phénoxyéthanol, et ce qui vient après.",
        "La note de la composition tombe en dix secondes.",
      ],
      ecran: {
        produit: "CeraVe, Lotion Hydratante",
        note: 12.12,
        lignes: [
          { nom: "Glycerin", couleur: "vert" },
          { nom: "Phenoxyethanol", couleur: "jaune" },
          { nom: "Ceteareth-20", couleur: "orange" },
          { nom: "Ceramide NP", couleur: "vert" },
        ],
      },
    },

    { type: "h2", texte: "Phénoxyéthanol et bébé : quelle précaution ?" },
    {
      type: "p",
      texte:
        "Depuis fin 2019, en France, un produit non rincé qui en contient doit écrire qu'il ne s'utilise pas sur le siège des enfants de 3 ans ou moins ([ANSM, 2019](https://ansm.sante.fr/actualites/les-produits-cosmetiques-non-rinces-contenant-du-phenoxyethanol-ne-doivent-pas-etre-utilises-sur-les-fesses-des-enfants-de-3-ans-ou-moins)). Côté note, il ne change presque rien.",
    },
    {
      type: "barres",
      titre: "Huit paquets de lingettes bébé",
      sur: 20,
      barres: [
        { libelle: "Mixa Bébé, Très Pures (sans)", valeur: 16.41 },
        { libelle: "Johnson's, Gentle all over (avec)", valeur: 16.25 },
        { libelle: "Lupilu, Sensitive (avec)", valeur: 16.09 },
        { libelle: "WaterWipes, 99,9 % d'eau (sans)", valeur: 15.93 },
        { libelle: "Aveeno Baby, Daily Care (avec)", valeur: 12.14 },
        { libelle: "Penaten, lingettes bébé (avec)", valeur: 12.05 },
        { libelle: "Pampers, Sensitive (sans)", valeur: 11.76 },
        { libelle: "Uriage Bébé, 1ères Lingettes (sans)", valeur: 7.17 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-28. Avec ou sans phénoxyéthanol dans la liste de la fiche.",
    },
    {
      type: "etapes",
      titre: "Devant le rayon, en 3 gestes",
      etapes: [
        { titre: "Trouve le phénoxyéthanol", texte: "Il marque la ligne du 1 %.", picto: "loupe" },
        { titre: "Regarde ce qui suit", texte: "L'ingrédient du nom est après ? Il est peu dosé.", picto: "liste" },
        { titre: "Pour le change, lis l'étiquette", texte: "La mention « siège » te dit de choisir un autre produit.", picto: "alerte" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Le phénoxyéthanol n'est pas l'ennemi : le BHT fait bien plus chuter les notes, comme dans certains baumes à la [lanoline](/blog/lanoline). Sers-t'en de règle pour [lire ta liste INCI](/blog/liste-inci) et repérer tes [céramides](/blog/ceramides).",
    },
  ],
  faq: [
    {
      question: "Phénoxyéthanol perturbateur endocrinien ?",
      reponse:
        "Non, aucun avis officiel ne le classe comme perturbateur endocrinien, c'est-à-dire une substance qui dérègle les hormones. Le comité d'experts européen (SCCS) l'a jugé sûr jusqu'à 1 % en 2016, enfants compris. Pour les ingrédients qui posent vraiment question, lis notre point sur les [perturbateurs endocriniens](/blog/perturbateurs-endocriniens-cosmetiques-2026).",
    },
    {
      question: "Phénoxyéthanol interdit en France ?",
      reponse:
        "Non, il est autorisé en France comme partout en Europe, jusqu'à 1 %. Depuis décembre 2019, l'ANSM impose seulement une mention sur les produits non rincés qui en contiennent : ne pas les utiliser sur le siège des enfants de 3 ans ou moins. Déodorants, produits coiffants et maquillage ne sont pas concernés.",
    },
    {
      question: "Phenoxyethanol est-il un alcool ?",
      reponse:
        "Chimiquement, oui : c'est un éther de glycol qui porte une fonction alcool. Mais ce n'est pas l'alcool qui dessèche la peau, l'alcool dénaturé (Alcohol Denat.). Dans une crème, il ne sert qu'à conserver, à 1 % au plus. Dans Cosme Check, il est classé jaune, sans effet notable sur la note.",
    },
  ],
  notes: [
    { produit: "CeraVe, Lotion Hydratante visage et corps (562 ml)", ean: "3337875837200", note: 12.12, releveeLe: "2026-12-28" },
    { produit: "Mixa Bébé, Lingettes Très Pures", ean: "3600551033648", note: 16.41, releveeLe: "2026-12-28" },
    { produit: "Johnson's, Gentle all over baby wipes", ean: "3574661282190", note: 16.25, releveeLe: "2026-12-28" },
    { produit: "Lupilu, Sensitive Baby Wipes (x20)", ean: "4056489380139", note: 16.09, releveeLe: "2026-12-28" },
    { produit: "WaterWipes, Lingettes Bébé 99,9 % d'eau (144)", ean: "5099514002162", note: 15.93, releveeLe: "2026-12-28" },
    { produit: "Aveeno Baby, Daily Care Baby Wipes", ean: "3574661264912", note: 12.14, releveeLe: "2026-12-28" },
    { produit: "Penaten, Lingettes bébé (x56)", ean: "3574661269436", note: 12.05, releveeLe: "2026-12-28" },
    { produit: "Pampers, Sensitive Baby Wipes", ean: "4015400636779", note: 11.76, releveeLe: "2026-12-28" },
    { produit: "Uriage Bébé, 1ères Lingettes Nettoyantes (70)", ean: "3661434005664", note: 7.17, releveeLe: "2026-12-28" },
  ],
};

export default article;
