import type { Article } from "@/contenu/articles";

/**
 * Publié le 01/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), premier
 * article au format court et visuel. Famille « Cosme Check pratique »
 * (`yuka-ou-inci-beauty` sortait de la fenêtre des dix derniers).
 *
 * Volumes (Planificateur, 01/12/2026, France, Belgique, Suisse, Canada,
 * Luxembourg, Monaco, Andorre, Nouvelle-Calédonie, Polynésie française ;
 * toutes langues, le bouton de langue est désactivé) : « coffret soin visage »
 * 1 k à 10 k (+900 % sur trois mois), « coffret beauté » 1 k à 10 k,
 * « coffret beauté femme » 1 k à 10 k, « coffret noël beauté » 100 à 1 k
 * (+900 %), « coffret cadeau beauté » 100 à 1 k. Suggestions Google du
 * 01/12/2026 : « coffret beauté ado fille », « coffret beauté fille 10 ans »,
 * « coffret soin visage enfant », « coffret beauté femme enceinte »,
 * « coffret soin visage homme ». Premiers résultats : Sephora, Nocibé,
 * Galeries Lafayette, parapharmacies ; aucun ne lit de composition.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives dont le nom
 * contient « coffret », relevé du 01/12/2026 : 4 948 fiches, médiane 11,10 ;
 * 3 847 avec PARFUM ou FRAGRANCE dans la liste (78 %). Coffrets de parfum
 * (rubriques parfum) : 1 320, médiane 7,18, 7 allergènes parfumants déclarés
 * en médiane (sur 21 recherchés), 965 avec au moins 5. Coffrets de soin
 * (crème hydratante, anti-âge, mains, bain) : 1 564, médiane 11,81,
 * 2 allergènes en médiane. Enfants (enfant, kids, junior, fille, ado, bébé
 * dans le nom) : 108, médiane 7,81, 82 parfumés. Homme : 314, médiane 7,62,
 * 307 parfumés. Rétinol ou ester de rétinol : 84 coffrets. Une fiche de
 * coffret ne porte qu'une liste INCI : Lancôme Hypnôse (mascara, khôl,
 * démaquillant) montre celle du mascara ; Clarins Nutri Lumière 5 pièces
 * montre la crème de jour (homosalate et octocrylène en 2e et 3e places).
 * Couleurs (`cosme_check.ingredients`) : AQUA, NIACINAMIDE vert ; HOMOSALATE,
 * OCTOCRYLENE rouge ; ETHYLHEXYL SALICYLATE, BUTYL METHOXYDIBENZOYLMETHANE
 * orange ; PARFUM, LINALOOL, LIMONENE jaune.
 */
const article: Article = {
  slug: "coffret-beaute",
  titre: "Coffret beauté à offrir : même gamme, 16,39 ou 1,49. Ce que la boîte ne te dit pas",
  titreSeo: "Coffret beauté : que vérifier avant d'offrir ?",
  resume:
    "Un coffret beauté contient plusieurs produits, mais sa fiche ne lit souvent qu'une liste. On a lu 4 948 coffrets : les gestes pour bien choisir.",
  chapo:
    "Un coffret beauté, c'est trois ou quatre produits, donc trois ou quatre listes d'ingrédients. ++Sa note n'en lit souvent qu'une.++ On a passé 4 948 coffrets de notre base au crible : voici quoi vérifier avant de l'emballer.",
  publieLe: "2026-12-01",
  modifieLe: "2026-12-01",
  minutes: 3,
  theme: "Coffret beauté",
  motsCles: [
    "coffret beauté",
    "coffret soin visage",
    "coffret beauté femme",
    "coffret cadeau beauté",
    "coffret noël beauté",
    "coffret beauté ado fille",
    "coffret beauté femme enceinte",
    "coffret soin visage homme",
    "composition coffret beauté",
  ],
  categorie: "Tendances",
  couverture: {
    src: "/image/blog/coffret-beaute.webp",
    alt: "Un paquet cadeau emballé dans du papier kraft, décoré de feuilles colorées découpées et d'un nœud en papier rose, posé sur un tissu vert.",
    largeur: 1023,
    hauteur: 681,
    credit: "erika g., via Flickr",
    licence: "CC BY-SA 2.0",
    source: "https://www.flickr.com/photos/64406396@N00/5348609982",
  },
  blocs: [
    { type: "h2", texte: "Que vaut la note d'un coffret beauté ?" },
    {
      type: "p",
      texte:
        "Elle vaut pour un seul produit. La loi impose une liste INCI (la liste officielle des ingrédients) pour chaque produit du coffret ([règlement (CE) 1223/2009, article 19](https://eur-lex.europa.eu/eli/reg/2009/1223/oj)). Mais la fiche d'un coffret n'en garde souvent qu'une.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 4948, libelle: "coffrets lus dans notre base" },
        { valeur: 78, unite: "%", libelle: "contiennent du parfum", couleur: "jaune" },
        { valeur: 7, libelle: "allergènes parfumants dans un coffret de parfum, en médiane", couleur: "orange" },
      ],
      legende: "Base Cosme Check, fiches actives dont le nom contient « coffret », relevé du 2026-12-01.",
    },

    { type: "h2", texte: "Pourquoi deux coffrets de la même gamme n'ont-ils pas la même note ?" },
    {
      type: "p",
      texte:
        "Parce que la fiche ne lit pas le même produit. Les deux coffrets Nutri Lumière de Clarins en sont l'exemple : l'un est noté sur une crème sans filtre solaire, l'autre sur la crème de jour, qui en contient.",
    },
    {
      type: "barres",
      titre: "Six coffrets, six notes",
      sur: 20,
      barres: [
        { libelle: "Clarins, coffret Nutri-Lumière Collection", valeur: 16.39 },
        { libelle: "Caudalie, coffret Indispensable Hydratation", valeur: 16.37 },
        { libelle: "Lancôme, coffret Hypnôse (liste du mascara)", valeur: 7.48 },
        { libelle: "Lancôme, coffret La Vie Est Belle", valeur: 6.95 },
        { libelle: "Yves Saint Laurent, coffret Libre", valeur: 6.95 },
        { libelle: "Clarins, Nutri Lumière Jour, coffret 5 pièces", valeur: 1.49 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-01.",
    },
    {
      type: "inci",
      produit: "Clarins, Nutri Lumière Jour, coffret 5 pièces",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Homosalate", couleur: "rouge", position: 2, note: "Un filtre solaire classé rouge.", vedette: true },
        { nom: "Octocrylene", couleur: "rouge", position: 3, note: "Un deuxième filtre classé rouge.", vedette: true },
        { nom: "Ethylhexyl Salicylate", couleur: "orange", position: 4 },
        { nom: "Niacinamide", couleur: "vert", position: 7 },
        { nom: "Parfum", couleur: "jaune", position: 19 },
      ],
      legende: "Liste de la fiche du coffret, couleurs de la base Cosme Check, relevé du 2026-12-01.",
    },
    {
      type: "appli",
      titre: "Chaque produit du coffret, l'app le lit pour toi",
      points: [
        "Scanne le code-barres de chaque produit, pas seulement celui de la boîte.",
        "Pas de code-barres sur une miniature ? Prends la liste INCI en photo.",
        "Chaque ingrédient s'affiche dans sa couleur, du vert au rouge, avec la note.",
      ],
      ecran: {
        produit: "Clarins, Nutri Lumière Jour",
        note: 1.49,
        lignes: [
          { nom: "Homosalate", couleur: "rouge" },
          { nom: "Octocrylene", couleur: "rouge" },
          { nom: "Niacinamide", couleur: "vert" },
          { nom: "Parfum", couleur: "jaune" },
        ],
      },
    },

    { type: "h2", texte: "Coffret de parfum ou coffret de soin : lequel choisir ?" },
    {
      type: "p",
      texte:
        "Ça dépend de la peau qui va le recevoir. Un allergène parfumant est une molécule d'odeur que la loi oblige à nommer, parce qu'elle peut irriter une peau sensible ([règlement (UE) 2023/1545](https://eur-lex.europa.eu/eli/reg/2023/1545/oj), qui en allonge la liste en 2023).",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Coffret de parfum",
        points: [
          "Note médiane 7,18 sur 1 320 coffrets.",
          "Alcool en tête, 7 allergènes déclarés en médiane.",
          "À éviter pour une peau qui réagit vite.",
        ],
      },
      apres: {
        titre: "Coffret de soin",
        points: [
          "Note médiane 11,81 sur 1 564 coffrets.",
          "2 allergènes déclarés en médiane.",
          "Plus facile à offrir quand on ne connaît pas la peau.",
        ],
      },
      legende: "Base Cosme Check, relevé du 2026-12-01. Notes médianes sur 20.",
    },

    { type: "h2", texte: "Comment vérifier un coffret avant de l'offrir ?" },
    {
      type: "etapes",
      titre: "Au rayon, en 4 gestes",
      etapes: [
        { titre: "Compte les produits", texte: "Un coffret de trois produits, c'est trois listes à lire.", picto: "liste" },
        { titre: "Cherche les listes", texte: "Au dos de la boîte ou sur chaque produit, la loi l'exige.", picto: "loupe" },
        { titre: "Scanne chaque produit", texte: "Le code-barres de la boîte ne lit souvent qu'un seul produit.", picto: "scan" },
        { titre: "Pense à la peau qui le reçoit", texte: "Peau sensible, enfant, grossesse : parfum et rétinol se regardent en premier.", picto: "coeur" },
      ],
    },
    {
      type: "p",
      texte:
        "Les mêmes réflexes valent pour [un calendrier de l'Avent beauté](/blog/calendrier-avent-beaute). Et pour lire une liste jusqu'au bout, suis [notre méthode en 5 étapes](/blog/analyse-composition-cosmetique).",
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "La note d'un coffret parle d'un seul produit. Lis toutes les listes, et choisis un coffret de soin peu parfumé quand tu ne connais pas la peau de la personne.",
    },
  ],
  faq: [
    {
      question: "Coffret beauté ado fille : que vérifier ?",
      reponse:
        "D'abord le parfum : sur 108 coffrets pour enfants ou ados de notre base, 82 en contiennent, et leur note médiane est de 7,81. À cet âge, une peau a surtout besoin d'un nettoyant doux, d'une crème simple et d'une protection solaire. Évite les coffrets aux acides exfoliants ou au rétinol.",
    },
    {
      question: "Coffret beauté femme enceinte : quels ingrédients éviter ?",
      reponse:
        "Surtout le rétinol et ses dérivés : on en trouve dans 84 coffrets de notre base. Depuis le [règlement (UE) 2024/996](https://eur-lex.europa.eu/eli/reg/2024/996/oj), ces produits portent la mention « Contient de la vitamine A ». Préfère une crème pour le corps peu parfumée, et laisse la personne demander conseil à sa sage-femme. Nos repères sont dans [notre article sur la grossesse](/blog/cosmetiques-grossesse).",
    },
    {
      question: "Coffret soin visage homme : est-ce différent ?",
      reponse:
        "Pas dans la peau, mais dans le parfum. Sur 314 coffrets « homme » de notre base, 307 sont parfumés, et leur note médiane est de 7,62. Le soin lui-même ressemble souvent à celui des autres coffrets : lis la liste de chaque produit, comme pour n'importe quel coffret.",
    },
  ],
  notes: [
    { produit: "Clarins, Coffret Nutri-lumiere Collection", ean: "3666057297427", note: 16.39, releveeLe: "2026-12-01" },
    { produit: "Caudalie, Coffret Cadeau Noël Indispensable Hydratation", ean: "3522930025146", note: 16.37, releveeLe: "2026-12-01" },
    { produit: "Lancôme, Coffret cadeau Hypnôse Mascara, Crayon Khôl, Bi-Facil", ean: "3614273683616", note: 7.48, releveeLe: "2026-12-01" },
    { produit: "Lancôme, La Vie Est Belle Coffret Eau de Parfum", ean: "3614273709927", note: 6.95, releveeLe: "2026-12-01" },
    { produit: "Yves Saint Laurent, Libre Eau de Parfum Coffret", ean: "3614273873802", note: 6.95, releveeLe: "2026-12-01" },
    { produit: "Clarins, Crème de Jour Nutri Lumière, Coffret de 5 Pièces", ean: "3666057465949", note: 1.49, releveeLe: "2026-12-01" },
  ],
};

export default article;
