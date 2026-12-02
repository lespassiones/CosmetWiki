import type { Article } from "@/contenu/articles";

/**
 * Publié le 02/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « buzz » (`nivea-q10` sortait de la
 * fenêtre des dix derniers) : la crème pour le change mise sur le visage,
 * tendance des réseaux reprise par ELLE (01/12/2026, avis du Dr Carlos
 * Morales Raya donné à ¡Hola!) et Femme Actuelle (30/11/2026, avis de la
 * dermatologue Marie Jourdan sur Instagram). Buzz de moins de 72 h : la tête
 * « crème de change visage » n'est pas encore vue par le Planificateur.
 *
 * Volumes (Planificateur, 02/12/2026, France, Belgique, Suisse, Luxembourg,
 * Monaco, Andorre, Canada, Nouvelle-Calédonie, Polynésie française,
 * Saint-Pierre-et-Miquelon ; toutes langues, bouton de langue désactivé) :
 * « mitosyl » et « sudocrem » 10 k à 100 k, « crème au zinc » et « oxyde de
 * zinc » 1 k à 10 k, « crème change » et « bepanthen visage » 100 à 1 k,
 * « crème au zinc visage » 10 à 100 (en hausse). Suggestions Google du jour :
 * « crème bébé visage adulte », « creme zinc visage bienfaits »,
 * « bepanthen visage avis », « mitosyl visage ».
 *
 * Chiffres : `cosme_check.catalog`, fiches actives de la rubrique
 * `soin-et-hygiene-bebe/soin-bebe/creme-pour-le-change` dont le nom désigne
 * une crème, une pâte, une pommade, un baume ou un onguent (liniments,
 * poudres, laits et sprays exclus), relevé du 02/12/2026 : 519 fiches,
 * médiane 16,37. ZINC OXIDE dans 420 (81 %). PARFUM ou FRAGRANCE dans 185
 * (36 %), médiane 12,49 contre 16,46 sans. Vaseline, paraffine ou huile
 * minérale dans 143 (28 %), médiane 11,32 contre 16,48 sans. Au moins un
 * ingrédient rouge dans 37, médiane 7,96. Weleda Calendula : mêmes dix
 * premiers ingrédients, 16,70 sans parfum, 11,83 avec dix molécules d'odeur
 * en plus. Couleurs (`cosme_check.ingredients`) : AQUA, LANOLIN vert ; ZINC
 * OXIDE, BENZYL BENZOATE, LAVANDULA ANGUSTIFOLIA OIL jaune ; PARAFFINUM
 * LIQUIDUM, PARAFFIN, CERA MICROCRISTALLINA orange ; BHA rouge.
 */
const article: Article = {
  slug: "creme-de-change-visage",
  titre: "Crème pour bébé sur le visage : la tendance des réseaux, et les 519 listes qu'on a lues avant toi",
  titreSeo: "Crème de change sur le visage : bonne idée ?",
  resume:
    "La crème pour le change sur le visage dépanne une peau qui tiraille, pas plus. On a lu 519 crèmes : Mustela 16,51, Sudocrem 7,07, et pourquoi.",
  chapo:
    "Mettre de la crème pour le change sur son visage peut calmer une peau qui tiraille, de temps en temps. ++Pas tous les soirs, et pas n'importe laquelle.++ On a lu les listes de 519 crèmes pour bébé avant que tu fouilles le placard.",
  publieLe: "2026-12-02",
  modifieLe: "2026-12-02",
  minutes: 3,
  theme: "Crème de change",
  motsCles: [
    "crème de change visage",
    "crème bébé visage adulte",
    "crème au zinc visage",
    "oxyde de zinc",
    "mitosyl visage",
    "sudocrem visage",
    "bepanthen visage",
    "pâte à l'eau visage",
  ],
  categorie: "Tendances",
  couverture: {
    src: "/image/blog/creme-de-change-visage.webp",
    alt: "Une noisette de pommade blanche à l'oxyde de zinc étalée sur une coupelle en verre, posée sur un fond bleu.",
    largeur: 1200,
    hauteur: 900,
    credit: "Benff, via Wikimedia Commons",
    licence: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Zinc_oxide_ointment.jpg",
  },
  blocs: [
    { type: "h2", texte: "Pourquoi la crème pour le change finit-elle sur le visage ?" },
    {
      type: "p",
      texte:
        "Parce qu'elle forme un film épais qui retient l'eau de la peau : au réveil, le teint paraît lisse. La tendance est partie des réseaux, et deux dermatologues l'ont commentée cette semaine ([ELLE, 1er décembre 2026](https://www.elle.fr/Beaute/Soins/Questions/Appliquer-de-la-creme-pour-bebe-sur-son-visage-est-ce-vraiment-une-bonne-idee-5046416) ; [Femme Actuelle, 30 novembre 2026](https://www.femmeactuelle.fr/beaute/la-creme-au-zinc-le-secret-dune-peau-parfaite-le-decryptage-dune-dermato-2213683)).",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 519, libelle: "crèmes pour le change lues dans notre base" },
        { valeur: 81, unite: "%", libelle: "contiennent de l'oxyde de zinc", couleur: "jaune" },
        { valeur: 28, unite: "%", libelle: "reposent aussi sur la vaseline ou la paraffine", couleur: "orange" },
      ],
      legende: "Base Cosme Check, crèmes, pâtes et pommades pour le change, fiches actives, relevé du 2026-12-02.",
    },

    { type: "h2", texte: "Toutes les crèmes pour le change se valent-elles ?" },
    {
      type: "p",
      texte:
        "Non. L'oxyde de zinc, la poudre blanche qui protège, est partout. Ce qui fait chuter la note est autour : la paraffine et la vaseline (des huiles tirées du pétrole), le parfum, et parfois un conservateur classé rouge.",
    },
    {
      type: "barres",
      titre: "Sept crèmes de pharmacie, sept notes",
      sur: 20,
      barres: [
        { libelle: "Mustela, Crème Change 1 2 3", valeur: 16.51 },
        { libelle: "Bioderma, ABCDerm Change Intensif", valeur: 16.17 },
        { libelle: "Avène, Pédiatril Crème pour le Change", valeur: 16.09 },
        { libelle: "Bepanthen, Baby Onguent", valeur: 11.93 },
        { libelle: "Mitosyl, Change Pommade Protectrice", valeur: 11.29 },
        { libelle: "Klorane, Pommade Change Eryteal", valeur: 7.83 },
        { libelle: "Sudocrem", valeur: 7.07 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-02.",
    },
    {
      type: "inci",
      produit: "Sudocrem",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Paraffinum Liquidum", couleur: "orange", position: 2, note: "Huile minérale, tirée du pétrole." },
        { nom: "Zinc Oxide", couleur: "jaune", position: 3, note: "L'actif qui protège." },
        { nom: "Paraffin", couleur: "orange", position: 4 },
        { nom: "Lanolin", couleur: "vert", position: 5 },
        { nom: "Cera Microcristallina", couleur: "orange", position: 6 },
        { nom: "Lavandula Angustifolia Oil", couleur: "jaune", position: 14 },
        { nom: "BHA", couleur: "rouge", position: 16, note: "Un antioxydant classé rouge.", vedette: true },
      ],
      legende: "Liste de la fiche Sudocrem, couleurs de la base Cosme Check, relevé du 2026-12-02.",
    },
    {
      type: "appli",
      titre: "La crème du placard, l'app la lit pour toi",
      points: [
        "Scanne le tube : la liste s'affiche, ingrédient par ingrédient.",
        "Paraffine en orange, parfum en jaune, ingrédient à éviter en rouge.",
        "La note tombe avant que la crème touche ton visage.",
      ],
      ecran: {
        produit: "Sudocrem",
        note: 7.07,
        lignes: [
          { nom: "Paraffinum Liquidum", couleur: "orange" },
          { nom: "Zinc Oxide", couleur: "jaune" },
          { nom: "Lanolin", couleur: "vert" },
          { nom: "BHA", couleur: "rouge" },
        ],
      },
    },

    { type: "h2", texte: "Le parfum change-t-il vraiment la note ?" },
    {
      type: "p",
      texte:
        "Oui, et Weleda le montre mieux que tout. Sa crème au calendula existe en deux versions : les dix premiers ingrédients sont les mêmes, dans le même ordre. Une seule ajoute du parfum et ses allergènes, ces molécules d'odeur que la loi oblige à nommer ([règlement (UE) 2023/1545](https://eur-lex.europa.eu/eli/reg/2023/1545/oj)).",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Avec parfum : 11,83",
        points: ["Les mêmes dix ingrédients.", "Puis le parfum et neuf molécules d'odeur.", "Sur 519 crèmes, le parfum fait tomber la note médiane à 12,49."],
      },
      apres: {
        titre: "Sans parfum : 16,70",
        points: ["Eau, huiles d'amande et de sésame, zinc, cire, calendula.", "Note médiane 16,46 sans parfum."],
      },
      legende: "Base Cosme Check, Weleda Crème pour le Change Calendula (75 ml), deux fiches, relevé du 2026-12-02.",
    },

    { type: "h2", texte: "Comment l'essayer sur le visage sans abîmer sa peau ?" },
    {
      type: "p",
      texte:
        "Selon le Dr Morales Raya (ELLE), une couche de temps en temps va bien. Chaque soir, une crème aussi épaisse peut boucher les pores. Et jamais de brosse à dents pour frotter.",
    },
    {
      type: "etapes",
      titre: "Sur le visage, en 4 gestes",
      etapes: [
        { titre: "Lis la liste", texte: "Sans parfum, sans ingrédient rouge : un scan suffit.", picto: "scan" },
        { titre: "Teste dans le cou", texte: "Une noisette, deux soirs de suite, avant le visage.", picto: "main" },
        { titre: "Une fine couche, le soir", texte: "Sur la zone qui tiraille, sans frotter.", picto: "lune" },
        { titre: "Pas tous les jours", texte: "C'est un dépannage, pas ta crème de nuit.", picto: "temps" },
      ],
    },
    {
      type: "p",
      texte:
        "Peau qui marque vite ? Lis [ce que veut dire « comédogène »](/blog/comedogene). La [lanoline](/blog/lanoline) ne convient pas à tout le monde. Pour hydrater chaque jour, [une crème réparatrice pour le visage](/blog/cremes-hydratantes-reparatrices) fait mieux.",
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "La crème pour le change dépanne une peau qui tiraille, de temps en temps. Choisis-la sans parfum ni paraffine, et si les rougeurs ne partent pas, parles-en à un dermatologue.",
    },
  ],
  faq: [
    {
      question: "Crème bébé visage adulte : est-ce une bonne idée ?",
      reponse:
        "Une crème visage pour bébé, oui : elle est souvent simple et peu parfumée. Une crème pour le change, seulement en dépannage : elle est très épaisse et peut boucher les pores si tu en mets tous les soirs. Lis la liste avant, et choisis-la sans parfum ni ingrédient rouge.",
    },
    {
      question: "Crème zinc visage : quels bienfaits ?",
      reponse:
        "L'oxyde de zinc forme une barrière sur la peau et limite la perte d'eau : le visage paraît plus doux au réveil. La dermatologue Marie Jourdan rappelle qu'il ne remplace pas un soin hydratant au quotidien. Pour hydrater, les céramides, la glycérine ou l'urée font mieux, sans film épais.",
    },
    {
      question: "Bepanthen visage : quel avis ?",
      reponse:
        "L'onguent Bepanthen Baby de notre base est noté 11,93 : il n'a pas d'oxyde de zinc, mais de la lanoline, de la paraffine et de la vaseline, très occlusives. Ça peut dépanner une zone qui tiraille, pas servir de crème de jour. La pommade Bepanthen de pharmacie peut être un médicament : demande à ton pharmacien.",
    },
  ],
  notes: [
    { produit: "Mustela, Crème Change avec Oxyde de Zinc 1 2 3 (50 ml)", ean: "3504105025816", note: 16.51, releveeLe: "2026-12-02" },
    { produit: "Bioderma, Abcderm Change Intensif Pâte à l'Eau (75 g)", ean: "3701129802168", note: 16.17, releveeLe: "2026-12-02" },
    { produit: "Avène, Pédiatril Crème pour le Change (50 ml)", ean: "3282779050616", note: 16.09, releveeLe: "2026-12-02" },
    { produit: "Bepanthen, Baby Onguent Petites Fesses Rouges (50 g)", ean: "4057599005189", note: 11.93, releveeLe: "2026-12-02" },
    { produit: "Mitosyl, Change Pommade Protectrice (65 g)", ean: "3664798029222", note: 11.29, releveeLe: "2026-12-02" },
    { produit: "Klorane, Pommade Change Eryteal 3 en 1 (75 g)", ean: "3282770200034", note: 7.83, releveeLe: "2026-12-02" },
    { produit: "Sudocrem", ean: "5000167009682", note: 7.07, releveeLe: "2026-12-02" },
    { produit: "Weleda, Crème pour le Change Calendula (75 ml)", ean: "3596200057403", note: 16.7, releveeLe: "2026-12-02" },
    { produit: "Weleda, Crème Protectrice pour le Change au Calendula (75 ml)", ean: "4001638523165", note: 11.83, releveeLe: "2026-12-02" },
  ],
};

export default article;
