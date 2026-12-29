import type { Article } from "@/contenu/articles";

/**
 * Publié le 29/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « routines et types de peau »
 * (`huile-de-douche` sortait de la fenêtre des dix derniers), en pleine
 * semaine de vacances de neige.
 *
 * Volumes (Planificateur, France, toutes les langues : bouton de langue
 * grisé, 29/12/2026) : « crème solaire ski » 100 à 1 k, +900 % sur trois
 * mois ; « crème solaire montagne » 100 à 1 k. Suggestions Google du
 * 29/12/2026 : « crème solaire ski pharmacie », « … enfant », « creme solaire
 * montagne quoi prendre », « … stick », « meilleur stick solaire ski ».
 * Premiers résultats : Decathlon, Aroma-Zone, Glisshop, Slate, Matmut ; des
 * conseils d'usage, aucune composition lue, aucune note.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, rubrique
 * `produit-solaire`, relevé du 29/12/2026 : 14 956 crèmes solaires notées ;
 * 21 dont le nom dit montagne, mountain, ski, altitude, glacier, cimes ou
 * snow ; note médiane 6,83 contre 7,2 pour toutes ; 16 sur 21 (76 %) ont au
 * moins un ingrédient rouge, contre 6 112 sur 14 956 (41 %) ; octocrylène
 * dans 14 sur 21 (67 %), contre 5 204 sur 14 956 (34,8 %).
 * Couleurs (`cosme_check.ingredients`) : AQUA, C12-15 ALKYL BENZOATE,
 * GLYCERIN, LEONTOPODIUM ALPINUM EXTRACT vert ; OCTOCRYLENE rouge ;
 * ETHYLHEXYL SALICYLATE, BUTYL METHOXYDIBENZOYLMETHANE orange ; DIMETHICONE
 * jaune.
 * Sources : OMS, Global Solar UV Index (2002) ; recommandation 2006/647/CE ;
 * SCCS, avis sur l'octocrylène (SCCS/1627/21, 2021) ; règlement (UE)
 * 2022/1176 ; Downs et al., Chemical Research in Toxicology (2021).
 */
const article: Article = {
  slug: "creme-solaire-ski",
  titre: "Crème solaire au ski : la neige te renvoie jusqu'à 80 % des UV, et la mention « montagne » ne garantit rien",
  titreSeo: "Crème solaire ski : 21 crèmes montagne lues",
  resume:
    "Au ski, un SPF 50+ suffit, à condition d'en remettre. Les 21 crèmes « montagne » de notre base ne sont pas mieux notées que les autres.",
  chapo:
    "Au ski, une crème solaire classique suffit si elle est SPF 50+ (le SPF, c'est l'indice contre les coups de soleil), à condition d'en mettre assez et d'en remettre souvent. La mention « montagne » n'est pas définie par la loi. ++Et dans notre base, ces crèmes sont plutôt moins bien notées que les autres.++",
  publieLe: "2026-12-29",
  modifieLe: "2026-12-29",
  minutes: 3,
  theme: "Crème solaire au ski",
  motsCles: [
    "crème solaire ski",
    "crème solaire montagne",
    "stick solaire ski",
    "crème solaire ski enfant",
    "crème solaire montagne hiver",
  ],
  categorie: "Routines",
  couverture: {
    src: "/image/blog/creme-solaire-ski.webp",
    alt: "Une montagne enneigée sous le soleil, avec des pistes de ski qui descendent entre les crêtes.",
    largeur: 1200,
    hauteur: 798,
    credit: "DimiTalen, via Wikimedia Commons",
    licence: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Sunny_slope_below_Pointe_de_Roche_Noire,_Saint-Sorlin-d%27Arves,_2023.jpg",
  },
  blocs: [
    { type: "h2", texte: "Faut-il de la crème solaire au ski ?" },
    {
      type: "p",
      texte:
        "Oui, même en hiver et même quand il fait froid. Les UV, les rayons du soleil qui brûlent et marquent la peau, montent avec l'altitude, et la neige fraîche les renvoie vers ton visage ([OMS, 2002](https://www.who.int/publications/i/item/9241590076)).",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 80, unite: "%", libelle: "des UV renvoyés par la neige fraîche, au plus" },
        { valeur: 10, unite: "%", libelle: "d'UV en plus tous les 1 000 mètres d'altitude, environ" },
      ],
      legende: "OMS, guide de l'indice UV solaire (2002).",
    },

    { type: "h2", texte: "Une crème solaire « montagne » protège-t-elle mieux ?" },
    {
      type: "p",
      texte:
        "Non. Ce qui est encadré, c'est le SPF et le logo UVA dans un rond, pas le mot « montagne » ([recommandation européenne de 2006](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32006H0647)). Côté composition, nos 21 crèmes « montagne » ont une note médiane de 6,83, contre 7,2 pour l'ensemble des crèmes solaires.",
    },
    {
      type: "barres",
      titre: "Sept crèmes « montagne », sept notes",
      sur: 20,
      barres: [
        { libelle: "Biosolis, Mountain SPF 30", valeur: 16.41 },
        { libelle: "Paediprotect, Crème solaire montagne SPF 50", valeur: 8.19 },
        { libelle: "Drs Leenarts, Suncare Ski SPF 50", valeur: 8.11 },
        { libelle: "Ultrasun, Alpine SPF 50+", valeur: 7.78 },
        { libelle: "Garnier Ambre Solaire, UV Ski SPF 50+", valeur: 6.85 },
        { libelle: "Piz Buin, Mountain SPF 50+", valeur: 2.57 },
        { libelle: "Bioderma, Photoderm Haute Altitude SPF 50+", valeur: 0.88 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-29. La note juge la composition, pas l'indice de protection.",
    },
    {
      type: "p",
      texte:
        "Toutes protègent selon leur SPF. Ce qui fait chuter la plupart, c'est l'octocrylène, un filtre UV autorisé jusqu'à 10 % ([règlement (UE) 2022/1176](https://eur-lex.europa.eu/eli/reg/2022/1176/oj)) et classé rouge dans Cosme Check. Une étude de 2021 a montré qu'il peut former de la benzophénone en vieillissant dans le tube ([Downs et al., 2021](https://pubs.acs.org/doi/10.1021/acs.chemrestox.0c00461)).",
    },
    {
      type: "inci",
      produit: "Piz Buin, Mountain Sun Cream SPF 50+ (50 ml)",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Octocrylene", couleur: "rouge", position: 2, note: "Dans 14 crèmes « montagne » sur 21.", vedette: true },
        { nom: "C12-15 Alkyl Benzoate", couleur: "vert", position: 3 },
        { nom: "Ethylhexyl Salicylate", couleur: "orange", position: 4 },
        { nom: "Butyl Methoxydibenzoylmethane", couleur: "orange", position: 14 },
        { nom: "Leontopodium Alpinum Extract", couleur: "vert", position: 20, note: "L'edelweiss, la fleur du nom." },
      ],
      legende: "Liste de la fiche 3574661117652, base Cosme Check, couleurs de l'app, relevé du 2026-12-29.",
    },
    {
      type: "appli",
      titre: "L'octocrylène dans ta crème solaire, l'app le repère pour toi",
      points: [
        "Scanne le tube : la liste s'affiche, ingrédient par ingrédient.",
        "Chaque filtre a sa couleur, du vert au rouge.",
        "La note de la composition tombe en dix secondes.",
      ],
      ecran: {
        produit: "Piz Buin, Mountain SPF 50+",
        note: 2.57,
        lignes: [
          { nom: "Octocrylene", couleur: "rouge" },
          { nom: "Ethylhexyl Salicylate", couleur: "orange" },
          { nom: "Glycerin", couleur: "vert" },
          { nom: "Leontopodium Alpinum Extract", couleur: "vert" },
        ],
      },
    },

    { type: "h2", texte: "Comment protéger son visage sur les pistes ?" },
    {
      type: "p",
      texte:
        "La crème de l'été fait l'affaire si elle est SPF 50+. Pour le nez, les pommettes et les oreilles, un stick se glisse dans la poche : SVR Sun Secure Stick Minéral (16,64), Avène Ultra Stick SPF 50 (12,28) ou Uriage Bariésun Stick Minéral (12,06). Et pour les lèvres, lis notre point sur les [lèvres gercées](/blog/levres-gercees).",
    },
    {
      type: "etapes",
      titre: "Sur les pistes, en 4 gestes",
      etapes: [
        { titre: "Un SPF 50+ avec le logo UVA", texte: "Le petit rond « UVA » prouve la protection contre les rayons qui marquent.", picto: "soleil" },
        { titre: "Deux longueurs de doigt", texte: "C'est la dose du visage, avant de partir.", picto: "main" },
        { titre: "Le stick dans la poche", texte: "Nez, pommettes, oreilles : là où la neige renvoie le plus.", picto: "flacon" },
        { titre: "Toutes les deux heures", texte: "Et après une chute, un effort ou un coup d'écharpe.", picto: "temps" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Au ski, le SPF et la dose comptent plus que le mot « montagne ». Évite les [7 erreurs du SPF 50](/blog/spf-50-visage-7-erreurs), et le soir, une [cold cream](/blog/cold-cream) aide la peau tirée par le froid.",
    },
  ],
  faq: [
    {
      question: "Crème solaire montagne : quoi prendre ?",
      reponse:
        "Une crème solaire SPF 50+ avec le logo UVA dans un rond, et un stick SPF 50 pour le nez, les oreilles et les lèvres. La mention « montagne » n'est pas obligatoire : dans notre base, ces crèmes ont une note médiane de 6,83 contre 7,2 pour l'ensemble. Remets-en toutes les deux heures.",
    },
    {
      question: "Crème solaire ski enfant ?",
      reponse:
        "Un SPF 50+ adapté aux enfants, appliqué avant de sortir et remis toutes les deux heures, avec lunettes, bonnet et cache-cou. Les filtres minéraux, l'oxyde de zinc et le dioxyde de titane, sont souvent mieux tolérés. Pour un bébé de moins d'un an, demande conseil à ton pharmacien avant toute sortie au soleil.",
    },
    {
      question: "Meilleur stick solaire ski ?",
      reponse:
        "Dans notre base, parmi les sticks SPF 50 de pharmacie, le SVR Sun Secure Stick Minéral est le mieux noté (16,64), devant l'Avène Ultra Stick SPF 50 (12,28) et l'Uriage Bariésun Stick Minéral (12,06). Scanne le tien pour voir sa note. Un stick sert aux zones exposées, pas à tout le visage.",
    },
  ],
  notes: [
    { produit: "Biosolis, Mountain Crème Solaire Haute Protection SPF 30", ean: "5425001840861", note: 16.41, releveeLe: "2026-12-29" },
    { produit: "Paediprotect, Crème solaire montagne SPF 50", ean: "4260401410495", note: 8.19, releveeLe: "2026-12-29" },
    { produit: "Drs Leenarts, Suncare Ski SPF 50", ean: "8718801812808", note: 8.11, releveeLe: "2026-12-29" },
    { produit: "Ultrasun, Alpine Protection Solaire Visage SPF 50+ (30 ml)", ean: "0756848487960", note: 7.78, releveeLe: "2026-12-29" },
    { produit: "Garnier Ambre Solaire, UV Ski Combi 2in1 SPF 50+", ean: "3600541987418", note: 6.85, releveeLe: "2026-12-29" },
    { produit: "Piz Buin, Mountain Sun Cream SPF 50+ (50 ml)", ean: "3574661117652", note: 2.57, releveeLe: "2026-12-29" },
    { produit: "Bioderma, Photoderm Duo Crème + Stick Haute Altitude SPF 50+", ean: "3401353689282", note: 0.88, releveeLe: "2026-12-29" },
    { produit: "SVR, Sun Secure Stick Mineral SPF 50", ean: "3662361001286", note: 16.64, releveeLe: "2026-12-29" },
    { produit: "Avène, Ultra Stick SPF 50 (45 g)", ean: "3282771000916", note: 12.28, releveeLe: "2026-12-29" },
    { produit: "Uriage, Bariésun Stick Minéral SPF 50+ (18 g)", ean: "3661434014116", note: 12.06, releveeLe: "2026-12-29" },
  ],
};

export default article;
