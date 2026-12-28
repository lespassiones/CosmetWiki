import type { Article } from "@/contenu/articles";

/**
 * Publié le 30/11/2026 par le robot éditorial (`docs/seo/ROBOT.md`). Famille
 * « ingrédients et compositions » (`creme-cica` sortait de la fenêtre des dix
 * derniers). Volumes (`VOLUMES.md`) : « lanoline » 10 k à 100 k, mesuré trois
 * fois (19/10, 20/10 et 22/10/2026, moins de 60 jours : Planificateur non
 * rouvert) ; « lanoline allaitement » 100 à 1 k, « lanoline visage » 10 à 100.
 * Suggestions Google du 30/11/2026 : « lanoline c'est quoi », « lanoline
 * danger », « lanoline pure », « lanoline allaitement », « lanoline pour les
 * pieds », « lanoline vegan », « lanoline végétale », « lanoline visage ».
 * Premiers résultats : Notino, Healthline, Cosmile, blogs de pharmacie,
 * Aroma-Zone ; aucun ne lit de listes.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 30/11/2026 (478 401 produits actifs). INCI contenant « lanolin » : 6 236
 * fiches (médiane 7,77) ; LANOLIN écrit tel quel dans 3 281 (place médiane 6e,
 * 109 en 1re place, médiane 16,25) ; LANOLIN ALCOHOL dans 1 174 ; LANOLIN OIL
 * 738 ; PEG-75 LANOLIN 477 ; dérivés PEG ou PPG (orange) dans 642, médiane
 * 7,13. Parmi les 3 281 : BHT dans 708 (médiane 7,44, contre 11,93 sans BHT),
 * dont 478 dans le dernier tiers de la liste ; tocophérol sans BHT dans 1 054
 * (médiane 16,14). Produits pour les lèvres avec un ingrédient « lanolin » :
 * 1 564 ; avec LANOLIN : 993 (médiane 12,37), dont 188 avec BHT (7,41).
 * Rubriques : rouge à lèvres 713, baume à lèvres 567, hydratant corps 529,
 * hydratant visage et corps 283, crème visage 239, mains 192, change 168,
 * pieds 138 (médiane 11,63). Soins des mamelons et de l'allaitement : 12
 * fiches, lanoline en 1re place dans 11. Cinq fiches dont le nom dit
 * « végan » listent de la lanoline. Couleurs (`cosme_check.ingredients`) :
 * LANOLIN, LANOLIN ALCOHOL, LANOLIN OIL vert ; PEG-x LANOLIN orange ; BHT
 * rouge ; PARAFFINUM LIQUIDUM, CERA MICROCRISTALLINA orange. Les notes
 * citées sont déclarées dans `notes`.
 */
const article: Article = {
  slug: "lanoline",
  titre: "Lanoline, danger ou pas ? On a lu 6 236 listes, et ce qui fait chuter leur note est juste à côté",
  titreSeo: "Lanoline danger ? Non, sauf dans un cas précis",
  resume:
    "La lanoline n'est pas dangereuse : autorisée et classée verte, elle gêne surtout les peaux allergiques à la laine. Le vrai piège est l'ingrédient d'à côté.",
  chapo:
    "Non, la lanoline n'est pas dangereuse : c'est la graisse naturelle de la laine de mouton, autorisée sans limite en Europe et classée verte dans 6 236 produits de notre base. Son seul vrai défaut, c'est une allergie possible. ++Quand un produit à la lanoline est mal noté, c'est presque toujours à cause d'un autre ingrédient, souvent le BHT.++",
  publieLe: "2026-11-30",
  modifieLe: "2026-12-28",
  minutes: 7,
  theme: "Lanoline",
  motsCles: [
    "lanoline",
    "lanoline c'est quoi",
    "lanoline danger",
    "lanoline pure",
    "lanoline allaitement",
    "lanoline creme",
    "lanoline pour les pieds",
    "lanoline visage",
    "lanoline vegan",
    "lanoline végétale",
    "lanolin alcohol",
    "lanoline composition",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/lanoline.webp",
    alt: "Un mouton à la laine épaisse regarde l'objectif dans un pré vert, d'autres moutons broutent derrière lui devant une clôture.",
    largeur: 1023,
    hauteur: 681,
    credit: "snailsareslimy, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/54286552@N03/5927713168",
  },
  blocs: [
    { type: "h2", texte: "La lanoline, c'est quoi ?" },
    {
      type: "p",
      texte:
        "La lanoline est une cire produite par la peau du mouton pour protéger sa laine de la pluie. On la récupère en lavant la laine après la tonte, puis on la purifie ([Cosmile Europe, base des ingrédients cosmétiques](https://cosmileeurope.eu/fr/inci/ingredient/7960/lanolin/)). Aucun mouton n'est abîmé pour ça.",
    },
    {
      type: "fiche",
      titre: "Lanoline",
      inci: "Lanolin",
      niveau: "prouve",
      effet:
        "Un émollient (il assouplit la peau) et un occlusif : il pose un film qui freine l'évaporation de l'eau. Il aide aussi l'eau et l'huile d'une crème à rester mélangées.",
      statut: "Autorisée dans l'Union européenne, sans limite de dose.",
    },
    {
      type: "p",
      texte:
        "Elle est efficace, mais moins que la vaseline. Une revue de 2017 estime qu'elle réduit la perte d'eau de la peau de 20 à 30 %, contre plus de 98 % pour la vaseline ([Purnamawati et al., *Clinical Medicine & Research*, 2017](https://doi.org/10.3121/cmr.2017.1363)). On compare les deux dans [notre routine peau sèche](/blog/peau-seche-visage).",
    },
    {
      type: "p",
      texte:
        "Sur une liste INCI (la liste officielle des ingrédients, au dos du produit), elle porte plusieurs noms. Les formes transformées, comme **PEG-75 Lanolin**, sont classées orange.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 3281, libelle: "produits l'écrivent Lanolin" },
        { valeur: 1174, libelle: "produits l'écrivent Lanolin Alcohol" },
        { valeur: 738, libelle: "produits l'écrivent Lanolin Oil" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-11-30.",
    },

    { type: "h2", texte: "Dans quels produits trouve-t-on de la lanoline ?" },
    {
      type: "p",
      texte:
        "Surtout là où la peau sèche vite : les lèvres, les mains, les pieds, les fesses des bébés. Elle est souvent bien placée, ==en 6e place en général==.",
    },
    {
      type: "tableau",
      entetes: ["Type de produit", "Produits avec de la lanoline"],
      lignes: [
        ["Rouges à lèvres.", "713."],
        ["Baumes à lèvres.", "567."],
        ["Laits et crèmes pour le corps.", "529."],
        ["Crèmes visage.", "239."],
        ["Crèmes pour les mains.", "192."],
        ["Crèmes pour le change.", "168."],
        ["Crèmes pour les pieds.", "138."],
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 30/11/2026. 6 236 produits en tout.",
    },
    {
      type: "p",
      texte:
        "La plus célèbre est dans un pot bleu. Au début du XXe siècle, le chimiste Isaac Lifschütz tire de la graisse de laine un émulsifiant, un ingrédient qui lie l'eau et l'huile. Il l'appelle l'Eucerit. C'est lui qui donne naissance à la crème Nivea en 1911, puis à la marque Eucerin ([Beiersdorf, histoire d'Eucerin](https://beiersdorf.com/brands/brand-history/eucerin)). Aujourd'hui encore, la [crème Nivea](/blog/creme-nivea-composition) affiche du Lanolin Alcohol en 5e place, parfois suivi du mot « Eucerit » sur l'étiquette.",
    },

    { type: "h2", texte: "La lanoline est-elle dangereuse pour la peau ?" },
    {
      type: "p",
      texte:
        "Non. Elle est autorisée sans limite par le règlement européen des cosmétiques de 2009 ([règlement (CE) 1223/2009](https://eur-lex.europa.eu/eli/reg/2009/1223/oj)), et Cosme Check la classe en vert. Son seul vrai défaut est connu : ++elle peut donner une allergie de contact++. Ce sont surtout ses alcools, le Lanolin Alcohol, qui en sont responsables.",
    },
    {
      type: "p",
      texte:
        "En 2023, la Société américaine de dermatite de contact l'a même nommée « allergène de l'année ». Chez les personnes testées par un dermatologue pour une allergie de peau, 1,2 à 6,9 % réagissent à la lanoline ([MDedge Dermatology, 2023](https://mdedge.com/content/lanolin-2023-american-contact-dermatitis-society-allergen-year)). Le risque est plus élevé sur une peau déjà abîmée.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Ta peau rougit ou démange après un baume ? Arrête-le, et cherche « lanolin » dans sa liste.",
        "Si ça revient, un dermatologue peut faire un test allergique, appelé patch test, pour en avoir le cœur net.",
        "Bonne nouvelle : la laine de tes pulls ne contient plus de lanoline après lavage. Pas besoin de les fuir.",
        "Peau grasse ? La lanoline est un peu comédogène : elle peut boucher les pores chez certains ([notre article sur les ingrédients comédogènes](/blog/comedogene)).",
      ],
    },

    { type: "h2", texte: "Pourquoi deux produits à la lanoline n'ont-ils pas la même note ?" },
    {
      type: "p",
      texte:
        "À cause de ce qui l'accompagne. Comme toute graisse, la lanoline peut rancir à l'air. Les fabricants ajoutent donc un antioxydant, un ingrédient qui la protège. Certains choisissent la vitamine E (Tocopherol), classée verte. D'autres choisissent le **BHT**, un antioxydant de synthèse classé rouge dans Cosme Check.",
    },
    {
      type: "p",
      texte:
        "La différence se voit tout de suite. Sur les 3 281 produits qui listent « Lanolin », ==708 contiennent du BHT : leur note médiane tombe à 7,44, contre 11,93 sans lui==. La médiane, c'est la valeur du milieu : la moitié des produits est au-dessus, l'autre en dessous. Avec de la vitamine E et sans BHT, la médiane monte à 16,14.",
    },
    {
      type: "p",
      texte:
        "Deuxième piège : les formes transformées. Les **PEG** sont fabriqués avec de l'oxyde d'éthylène, pour rendre la lanoline soluble dans l'eau. Notre base les classe en orange, et les 642 produits qui en contiennent ont une note médiane de 7,13.",
    },
    {
      type: "tableau",
      entetes: ["Produit (notes sur 20)", "Ce qui entoure la lanoline", "Note"],
      lignes: [
        ["Isispharma, Cicapro Lips Baume Lèvres (15 ml).", "Huile de lanoline, vitamine E.", "20."],
        ["Burt's Bees, Baume Lèvres Non Parfumé (4,25 g).", "Huiles, cire d'abeille, karité, vitamine E.", "20."],
        ["Nivea, Crème (250 ml).", "Huile minérale et cires minérales, parfum.", "11,32."],
        ["Eucerin, Aquaphor Pommade Réparatrice (80 ml).", "Huile minérale et cires minérales.", "7,23."],
        ["Carmex, Baume Lèvres Fraise.", "Vaseline, deux filtres solaires classés rouges.", "1."],
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 30/11/2026.",
    },
    {
      type: "p",
      texte:
        "Dans la crème Nivea et l'Aquaphor, la lanoline n'y est pour rien : c'est l'huile minérale, classée orange, qui pèse sur la note. On l'avait vu avec le BHT dans [notre comparatif de Yuka et INCI Beauty](/blog/yuka-ou-inci-beauty) : ++un seul ingrédient peut faire tomber une note++, et il est souvent en fin de liste.",
    },
    {
      type: "cta",
      texte:
        "**Ton baume à la lanoline cache-t-il du BHT ?** Scanne son code-barres avec Cosme Check : l'app te montre en dix secondes l'ingrédient qui fait baisser sa note.",
    },

    { type: "h2", texte: "Lanoline et allaitement : que regarder dans la liste ?" },
    {
      type: "p",
      texte:
        "La lanoline est l'ingrédient vedette des baumes pour les mamelons. Dans les 12 que compte notre base, elle est en 1re place dans 11. Mais leurs notes vont de 2,45 à 20.",
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Le *Baume Allaitement Lanoline* de Biolane n'a que deux ingrédients : la lanoline et le BHT. Résultat : 2,45.",
        "La *Crème de soin mamelons* de Suavinex ajoute de l'huile d'olive et du millepertuis, mais garde le BHT : 3,68.",
      ],
    },
    {
      type: "p",
      texte:
        "À l'inverse, le *Baume pour Mamelons* de Weleda (lanoline, huiles de tournesol et d'olive, calendula, cire d'abeille, vitamine E) obtient 20. Le baume allaitement de Nûby obtient 16,62. Pour le choix du soin, ta sage-femme ou ton pharmacien reste le bon conseil. Et une douleur qui dure se montre à un médecin. Nos repères sur [les cosmétiques pendant la grossesse](/blog/cosmetiques-grossesse) valent aussi après.",
    },

    { type: "h2", texte: "Existe-t-il une lanoline végane ?" },
    {
      type: "p",
      texte:
        "Non. La lanoline vient du mouton, elle n'est donc pas végane, même si l'animal n'est pas tué. Pourtant, cinq fiches de notre base affichent « végan » dans leur nom et listent de la lanoline. ++Seule la liste INCI fait foi.++",
    },
    {
      type: "p",
      texte:
        "Ce qu'on appelle « lanoline végétale » est un mélange de cires et d'huiles de plantes qui imite sa texture. Il ne porte pas le mot « lanolin » dans la liste. Pour les lèvres, les meilleurs baumes de notre base s'en passent très bien : on les a classés dans [notre article sur les lèvres gercées](/blog/levres-gercees).",
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "La lanoline est un bon ingrédient pour une peau sèche, classé vert. Si ton produit est mal noté, lis ce qu'il y a autour : le BHT ou une forme PEG pèsent bien plus lourd. Et si ta peau réagit, montre-la à un dermatologue. Pour lire une liste jusqu'au bout, suis [notre méthode en 5 étapes](/blog/analyse-composition-cosmetique).",
    },
  ],
  faq: [
    {
      question: "Lanoline c'est quoi ?",
      reponse:
        "La lanoline est la cire naturelle que produit la peau du mouton pour protéger sa laine. On la récupère en lavant la laine après la tonte, puis on la purifie. En cosmétique, elle assouplit la peau et pose un film qui limite la perte d'eau. Dans une liste INCI, elle s'écrit Lanolin.",
    },
    {
      question: "Lanoline danger : faut-il l'éviter ?",
      reponse:
        "Non, sauf allergie. La lanoline est autorisée sans limite en Europe et classée verte dans Cosme Check. Elle peut en revanche provoquer une allergie de contact chez une minorité de personnes, surtout sur une peau abîmée. Si un produit à la lanoline te fait rougir ou démanger, arrête-le et parles-en à un dermatologue.",
    },
    {
      question: "Lanoline pour les pieds : est-ce une bonne idée ?",
      reponse:
        "Oui, c'est l'un de ses usages classiques. Elle nourrit les talons secs et freine la perte d'eau, surtout appliquée le soir avec des chaussettes. Notre base compte 138 crèmes pour les pieds avec de la lanoline. Vérifie seulement qu'elle n'est pas accompagnée de BHT, qui fait baisser la note.",
    },
    {
      question: "Lanoline visage : peut-on en mettre ?",
      reponse:
        "Oui, sur une peau sèche, en petite quantité ou mélangée à une crème. On la trouve dans 239 crèmes visage de notre base. Sur une peau grasse ou à tendance à boutons, elle peut boucher les pores chez certains : mieux vaut alors une crème plus légère, sans lanoline.",
    },
  ],
  notes: [
    { produit: "Isispharma, Cicapro Lips Baume Lèvres Ultra-réparateur 15 ml", ean: "3760269770263", note: 20, releveeLe: "2026-11-30" },
    { produit: "Burt's Bees, Baume Hydratant pour les Lèvres Non Parfumé 4,25 g", ean: "0792850649187", note: 20, releveeLe: "2026-11-30" },
    { produit: "Nivea, Nivea Crème 250 ml", ean: "4005900946195", note: 11.32, releveeLe: "2026-11-30" },
    { produit: "Eucerin, Aquaphor Pommade Réparatrice 80 ml", ean: "4005800331985", note: 7.23, releveeLe: "2026-11-30" },
    { produit: "Carmex, Strawberry Moisturising Lip Balm", ean: "0083078001902", note: 1, releveeLe: "2026-11-30" },
    { produit: "Biolane, Baume Allaitement Lanoline", ean: "3286010027566", note: 2.45, releveeLe: "2026-11-30" },
    { produit: "Suavinex, Crème de soin mamelons 30 ml", ean: "8426420800617", note: 3.68, releveeLe: "2026-11-30" },
    { produit: "Weleda, Baume pour Mamelons", ean: "3596200075674", note: 20, releveeLe: "2026-11-30" },
    { produit: "Nûby, Baume Allaitement à la Lanoline 30 g", ean: "5414959010761", note: 16.62, releveeLe: "2026-11-30" },
  ],
};

export default article;
