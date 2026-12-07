import type { Article } from "@/contenu/articles";

/**
 * Publié le 07/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « routines » (`routine-peau-grasse`
 * sortait de la fenêtre des dix derniers, qui n'en gardait qu'une).
 *
 * Volumes (Planificateur, 07/12/2026, France, toutes langues) : « crème
 * visage homme », « soin visage homme », « l'oréal men expert », « nivea
 * men » 1 k à 10 k ; « routine visage homme » 100 à 1 k (+900 % sur trois
 * mois) ; « hydra energetic » 100 à 1 k. Suggestions Google du jour :
 * « routine visage homme débutant », « 30 ans », « 40 ans » ; « soin visage
 * homme pharmacie », « coffret » ; « crème visage homme peau sèche », « peau
 * grasse », « l'oréal ». Premiers résultats : Charlotte Tilbury, Sephora,
 * Aroma-Zone, Pharma GDD, Holy Skin (marques et magasins), aucune liste lue.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 07/12/2026. Soins visage pour homme (rubriques anti-âge, hydratant visage
 * et anti-imperfections homme, nettoyants, gommages et masques retirés par
 * le nom) : 920 fiches ; ALCOHOL DENAT. dans 209 (22,7 %, place médiane 4e),
 * contre 1 112 des 13 220 crèmes visage de tous les jours (8,4 %) ; un filtre
 * UV dans la liste pour 131 (789 sans, 85,8 %) ; 70 annoncent un SPF dans le
 * nom. Médiane avec alcool 11,73, sans 12,03. Couleurs
 * (`cosme_check.ingredients`) : ALCOHOL DENAT., PARFUM, MENTHOL jaune ;
 * GLYCERIN, CAFFEINE vert ; HYDROXYETHYLPIPERAZINE ETHANE SULFONIC ACID,
 * BIS-PEG-18 METHYL ETHER DIMETHYL SILANE, PEG-7 GLYCERYL COCOATE, CI 16035,
 * PEG-60 HYDROGENATED CASTOR OIL, SODIUM POLYACRYLATE orange.
 */
const article: Article = {
  slug: "soin-visage-homme",
  titre: "Ta crème visage pour homme : même gamme, même alcool, et pourtant 15,96 contre 7,2. On a lu 920 listes",
  titreSeo: "Soin visage homme : la routine en 3 gestes",
  resume:
    "Soin visage homme : une crème sur quatre contient de l'alcool, 86 % n'ont aucun filtre solaire. La routine en 3 gestes et 7 crèmes notées.",
  chapo:
    "Une routine visage pour homme tient en trois gestes : nettoyer, hydrater, protéger du soleil. On a lu 920 soins visage vendus « pour homme » : ++près d'un sur quatre contient de l'alcool, et 86 % n'ont aucun filtre solaire++.",
  publieLe: "2026-12-07",
  modifieLe: "2026-12-07",
  minutes: 3,
  theme: "Soin visage homme",
  motsCles: [
    "soin visage homme",
    "routine visage homme",
    "crème visage homme",
    "l'oréal men expert",
    "hydra energetic",
    "nivea men",
    "alcohol denat",
  ],
  categorie: "Routines",
  couverture: {
    src: "/image/blog/soin-visage-homme.webp",
    alt: "Gros plan sur les poils bruns et blancs d'un blaireau de rasage, éclairés de côté.",
    largeur: 1024,
    hauteur: 682,
    credit: "Marco Arment, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/7171548@N04/1962321260",
  },
  blocs: [
    { type: "h2", texte: "Une crème pour homme, c'est différent ?" },
    {
      type: "p",
      texte:
        "Pas vraiment pour la peau, beaucoup pour la liste. La peau d'un homme fabrique en général plus de sébum, le gras naturel qui fait briller. Mais les soins « pour homme » ont surtout une signature : la fraîcheur.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 920, libelle: "soins visage pour homme lus dans notre base" },
        { valeur: 22.7, unite: "%", libelle: "contiennent de l'alcool dénaturé" },
        { valeur: 85.8, unite: "%", libelle: "n'ont aucun filtre solaire" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-07.",
    },
    {
      type: "p",
      texte:
        "L'alcool dénaturé (*Alcohol Denat.*), c'est de l'alcool rendu imbuvable. Il donne l'effet frais et sèche vite. On le trouve dans 8,4 % des crèmes visage de tous les jours : ==presque trois fois moins==.",
    },

    { type: "h2", texte: "Est-ce l'alcool qui fait chuter la note ?" },
    {
      type: "p",
      texte:
        "Non. L'app le classe jaune, à surveiller, et les soins pour homme avec ou sans alcool ont presque la même note médiane (11,73 et 12,03). La preuve avec deux crèmes de la même gamme, qui en contiennent toutes les deux.",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Hydra Energetic, le fluide",
        points: ["Alcool en 2e place.", "Six ingrédients orange.", "Note 7,2."],
      },
      apres: {
        titre: "Hydra Energetic, la crème",
        points: ["Alcool en 3e place.", "Aucun ingrédient orange.", "Note 15,96."],
      },
      legende: "Listes des fiches L'Oréal Men Expert, couleurs et notes de la base Cosme Check, relevé du 2026-12-07.",
    },
    {
      type: "inci",
      produit: "L'Oréal Men Expert, Hydra Energetic Fluide Hydratant",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Alcohol Denat.", couleur: "jaune", position: 2, note: "L'effet frais.", vedette: true },
        { nom: "Glycerin", couleur: "vert", position: 3 },
        { nom: "Hydroxyethylpiperazine Ethane Sulfonic Acid", couleur: "orange", position: 4 },
        { nom: "Bis-PEG-18 Methyl Ether Dimethyl Silane", couleur: "orange", position: 5 },
        { nom: "PEG-7 Glyceryl Cocoate", couleur: "orange", position: 7 },
        { nom: "CI 16035", couleur: "orange", position: 12, note: "Un colorant." },
        { nom: "Sodium Polyacrylate", couleur: "orange", position: 20 },
      ],
      legende: "Liste de la fiche L'Oréal Men Expert Hydra Energetic Fluide Hydratant, couleurs de la base Cosme Check, relevé du 2026-12-07.",
    },
    {
      type: "appli",
      titre: "Ta crème pour homme, l'app la lit pour toi",
      points: [
        "Scanne le code-barres : la liste s'affiche, ingrédient par ingrédient.",
        "L'alcool en jaune, ce qui fait chuter la note en orange.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "L'Oréal Men Expert, Hydra Energetic Fluide",
        note: 7.2,
        lignes: [
          { nom: "Alcohol Denat.", couleur: "jaune" },
          { nom: "Glycerin", couleur: "vert" },
          { nom: "PEG-7 Glyceryl Cocoate", couleur: "orange" },
          { nom: "Sodium Polyacrylate", couleur: "orange" },
        ],
      },
    },
    {
      type: "barres",
      titre: "Sept crèmes pour homme, sept notes",
      sur: 20,
      barres: [
        { libelle: "L'Oréal Men Expert, Hydra Energetic crème", valeur: 15.96 },
        { libelle: "Clinique For Men, Hydratant maximum", valeur: 12.08 },
        { libelle: "Nuxe Men, Nuxellence fluide", valeur: 12.06 },
        { libelle: "Nivea Men, Hyaluron", valeur: 12 },
        { libelle: "Vichy Homme, Hydra Mag C+", valeur: 11.44 },
        { libelle: "L'Oréal Men Expert, Vita Lift 5", valeur: 7.51 },
        { libelle: "L'Oréal Men Expert, Hydra Energetic fluide", valeur: 7.2 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-07.",
    },

    { type: "h2", texte: "Quelle routine visage pour un homme ?" },
    {
      type: "p",
      texte:
        "Trois gestes suffisent, ceux que conseille l'[Académie américaine de dermatologie](https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-for-men) (AAD). Le plus oublié est le dernier : une crème hydratante sans filtre ne protège pas du soleil, même en hiver. Le SPF, c'est l'indice de protection solaire écrit sur le tube.",
    },
    {
      type: "etapes",
      titre: "Le matin, en 3 gestes",
      etapes: [
        { titre: "Nettoie avec un gel visage", texte: "Pas le gel douche : il est fait pour le corps et tire souvent.", picto: "goutte" },
        { titre: "Hydrate sur peau encore humide", texte: "Juste après le rasage ou la douche, une noisette suffit.", picto: "flacon" },
        { titre: "Protège avec un SPF 30 ou plus", texte: "Une crème qui affiche un SPF, ou un solaire par-dessus.", picto: "soleil" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Choisis ta crème selon ton [type de peau](/blog/type-de-peau), pas selon le rayon. Une crème « femme » à la [glycérine](/blog/glycerine) va très bien sur une barbe. Et pour le soleil, évite les [7 erreurs du SPF](/blog/spf-50-visage-7-erreurs).",
    },
  ],
  faq: [
    {
      question: "Routine visage homme débutant : par quoi commencer ?",
      reponse:
        "Commence par deux produits : un gel nettoyant pour le visage, le soir, et une crème hydratante avec un SPF 30, le matin. Garde-les deux semaines avant d'ajouter quoi que ce soit. Si ta peau brille vite, prends une texture fluide ; si elle tire après le rasage, une crème plus riche.",
    },
    {
      question: "Crème visage homme peau sèche : laquelle choisir ?",
      reponse:
        "Cherche de la glycérine ou de l'acide hyaluronique dans les premières places de la liste, et évite l'alcool dénaturé en tête de liste, qui assèche sur le moment. Une texture crème plutôt que gel. Une crème vendue pour femme convient aussi : la peau ne lit pas le rayon, seulement la liste.",
    },
    {
      question: "Soin visage homme pharmacie : que regarder ?",
      reponse:
        "Retourne le tube et lis les cinq premiers ingrédients : ce sont les plus dosés. Repère l'alcool dénaturé, le parfum et la présence d'un filtre solaire. Pour le nettoyant, notre comparatif [eau micellaire ou huile démaquillante](/blog/eau-micellaire-ou-huile-demaquillante) aide à choisir. En rayon, le scan donne la note en quelques secondes.",
    },
  ],
  notes: [
    { produit: "L'Oréal Men Expert, Hydra Energetic Crème Visage Hydratante Maxi-désaltérant (50 ml)", ean: "3600522333920", note: 15.96, releveeLe: "2026-12-07" },
    { produit: "Clinique For Men, Hydratant maximum", ean: "0020714236298", note: 12.08, releveeLe: "2026-12-07" },
    { produit: "Nuxe Men, Nuxellence Men Fluide Anti-âge (50 ml)", ean: "3264680008719", note: 12.06, releveeLe: "2026-12-07" },
    { produit: "Nivea Men, Crème Hydratante Anti-âge Hyaluron SPF 15 (50 ml)", ean: "4005900822512", note: 12, releveeLe: "2026-12-07" },
    { produit: "Vichy Homme, Hydra Mag C+ (50 ml)", ean: "3337871322571", note: 11.44, releveeLe: "2026-12-07" },
    { produit: "L'Oréal Men Expert, Vita Lift 5 Hydratant Quotidien (50 ml)", ean: "3600522022336", note: 7.51, releveeLe: "2026-12-07" },
    { produit: "L'Oréal Men Expert, Hydra Energetic Fluide Hydratant (50 ml)", ean: "3600522089919", note: 7.2, releveeLe: "2026-12-07" },
  ],
};

export default article;
