import type { Article } from "@/contenu/articles";

/**
 * Publié le 29/11/2026 par le robot éditorial (`docs/seo/ROBOT.md`). Famille
 * « buzz et produits du moment » (`volufiline` sortait de la fenêtre des dix
 * derniers) : sixième application de la méthode « grande marque de pharmacie,
 * gamme notée » (Nivea, CeraVe ×2, Nivea Q10, Revitalift). Accroche : le
 * nouveau sérum Resveratrol-Lift « alternative au rétinol » aux peptides de
 * pépins de raisin, repris par Paris Select Book le 28/11/2026. Volumes
 * (`VOLUMES.md`, 29/11/2026, France, Belgique, Suisse, Canada, Luxembourg,
 * toutes langues) : « caudalie resveratrol » 1 k à 10 k (+900 % sur trois
 * mois), « caudalie resveratrol lift serum » 1 k à 10 k, « resveratrol » 10 k
 * à 100 k, « crème caudalie » et « sérum caudalie » 1 k à 10 k, « resveratrol
 * lift » 100 à 1 k. Premiers résultats : la marque, Sephora et des magasins,
 * Aroma-Zone ; aucun ne lit la liste.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 29/11/2026. Caudalie : 573 fiches, note médiane 16,08 ; 34 avec du Lilial
 * (médiane 11,82). Nom contenant « resv » chez Caudalie : 49 fiches, médiane
 * 16,25, 30 à 16 ou plus ; RESVERATROL écrit dans 0 liste ; PALMITOYL
 * GRAPEVINE SHOOT EXTRACT dans 48 (la 49e est une fiche incomplète de 11
 * ingrédients), place médiane 11e (de la 3e à la 22e) ; cet ingrédient est
 * dans 145 fiches de toute la base, toutes Caudalie (et une sans marque).
 * BUTYLPHENYL METHYLPROPIONAL (Lilial, rouge) dans 8 des 49 (médiane 12,06,
 * contre 16,25 pour les 41 autres) ; 6 des 8 sont nommées « Resveratrol
 * [lift] ». Parfum dans 39. ACETYL DIPEPTIDE-1 CETYL ESTER dans 44 (place
 * médiane 27e) ; NICOTIANA BENTHAMIANA HEXAPEPTIDE-40 SH-POLYPEPTIDE-47 dans
 * 23, toujours dans les cinq derniers ou presque ; acide hyaluronique dans
 * 48 ; aucun rétinol. Toute la base : RESVERATROL dans 958 fiches, place
 * médiane 20e, 518 en seconde moitié de liste, 24 dans les cinq premiers.
 * La fiche The Ordinary Resveratrol 3 % + Ferulic Acid 3 % n'a que trois
 * ingrédients dans la base (liste incomplète) : non citée. Couleurs :
 * `cosme_check.ingredients.color_rating`. Les notes citées sont déclarées
 * dans `notes`.
 */
const article: Article = {
  slug: "caudalie-resveratrol",
  titre: "Caudalie Resveratrol-Lift : le mot « resvératrol » n'est dans aucune des 49 listes. On a trouvé où il se cache",
  titreSeo: "Caudalie Resveratrol-Lift : avis, composition",
  resume:
    "Caudalie Resveratrol-Lift : 49 listes lues, note médiane 16,25. Où se cache le resvératrol, l'ancienne formule à éviter, et quel soin choisir.",
  chapo:
    "La gamme Resveratrol-Lift de Caudalie est très bien notée : ==note médiane 16,25 sur 49 fiches (notes sur 20)==. Mais ++le mot « resvératrol » n'apparaît dans aucune de ses listes++ : il porte un autre nom. Et huit fiches, celles de l'ancienne formule, contiennent un parfum interdit depuis 2022.",
  publieLe: "2026-11-29",
  modifieLe: "2026-11-29",
  minutes: 7,
  theme: "Caudalie Resveratrol-Lift",
  motsCles: [
    "caudalie resveratrol",
    "caudalie resveratrol lift",
    "caudalie resveratrol lift avis",
    "caudalie resveratrol lift serum",
    "caudalie resveratrol lift sérum avis",
    "caudalie resveratrol lift creme cachemire",
    "caudalie resveratrol lift nuit",
    "caudalie resveratrol lift yeux",
    "resveratrol lift nouvelle gamme",
    "resveratrol c est quoi",
    "resveratrol caudalie pour quel âge",
    "resvératrol bienfaits",
  ],
  categorie: "Marques",
  couverture: {
    src: "/image/blog/caudalie-resveratrol.webp",
    alt: "Une grappe de raisin noir mûr, encore sur la vigne, éclairée par le soleil entre des feuilles vertes et des feuilles d'automne.",
    largeur: 1023,
    hauteur: 682,
    credit: "tribp, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/82088316@N05/8012054260",
  },
  blocs: [
    { type: "h2", texte: "Caudalie Resveratrol-Lift : que vaut la gamme, d'après sa composition ?" },
    {
      type: "p",
      texte:
        "C'est l'une des gammes anti-âge les mieux notées de notre base. On compte 49 fiches Resveratrol-Lift, formats et éditions compris. Leur note médiane est de 16,25 (notes sur 20). La médiane, c'est la valeur du milieu : la moitié des produits est au-dessus, l'autre en dessous.",
    },
    {
      type: "p",
      texte:
        "30 fiches dépassent 16. Toute la marque Caudalie suit, avec une médiane de 16,08 sur 573 fiches. Pour comparer, la gamme Revitalift de L'Oréal tourne autour de 7,66 ([on a lu ses 542 listes](/blog/revitalift)).",
    },
    {
      type: "tableau",
      entetes: ["Produit Resveratrol-Lift (notes sur 20)", "Type", "Note"],
      lignes: [
        ["Crème Cachemire Redensifiante.", "Crème de jour.", "16,39."],
        ["Masque professionnel effet repulpant.", "Masque.", "16,38."],
        ["Fluide Cachemire Redensifiant.", "Crème légère.", "16,32."],
        ["Crème Tisane de Nuit.", "Crème de nuit.", "16,27."],
        ["Sérum Liftant Fermeté.", "Sérum.", "16,25."],
        ["Soin Liftant Regard.", "Contour des yeux.", "12,39."],
        ["Crème Cachemire, ancienne formule « [lift] ».", "Crème de jour.", "12,06."],
        ["Sérum Fermeté, ancienne formule « [lift] ».", "Sérum.", "11,93."],
        ["Fluide Liftant FPS 20, ancienne formule.", "Crème de jour.", "1,4."],
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 29/11/2026.",
    },

    { type: "h2", texte: "Où est le resvératrol dans la liste Resveratrol-Lift ?" },
    {
      type: "p",
      texte:
        "Il s'appelle **Palmitoyl Grapevine Shoot Extract**. Le mot « resveratrol » n'est écrit dans aucune des 49 listes INCI. La liste INCI, c'est la liste officielle des ingrédients, au dos du pot. À la place, on trouve un extrait de sarments de vigne, accroché à un acide gras. C'est un ingrédient propre à Caudalie, présenté comme une source naturelle de resvératrol ([Paula's Choice, dictionnaire des ingrédients](https://www.paulaschoice.fr/fr/palmitoyl-grapevine-shoot-extract/ingredient-palmitoyl-grapevine-shoot-extract.html)).",
    },
    {
      type: "fiche",
      titre: "Resvératrol de vigne",
      inci: "Palmitoyl Grapevine Shoot Extract",
      niveau: "incertain",
      effet:
        "Un extrait de sarments de vigne lié à l'acide palmitique, un acide gras qui l'aide à se mélanger aux huiles de la crème. Il apporte du resvératrol, un antioxydant de la vigne. Les données sur la peau viennent surtout de la marque.",
      statut: "Autorisé dans l'Union européenne, sans limite de dose propre.",
    },
    {
      type: "p",
      texte:
        "Bonne nouvelle : il est bien placé. Il est dans 48 fiches sur 49 (la dernière est une fiche incomplète), ==en 11e place en général==, parfois dès la 3e. Dans toute notre base, on ne le trouve que chez Caudalie : 145 fiches.",
    },
    {
      type: "p",
      texte:
        "Les autres marques écrivent « Resveratrol », tout court. 958 produits de la base en contiennent. Mais ==plus d'un sur deux le place dans la seconde moitié de sa liste==, souvent juste avant le parfum, donc à faible dose.",
    },

    { type: "h2", texte: "Resvératrol : une vraie alternative au rétinol ?" },
    {
      type: "p",
      texte:
        "Pas au sens strict. Le rétinol, c'est une forme de vitamine A, l'actif anti-âge le plus étudié. Le resvératrol, lui, est un antioxydant : une molécule qui aide la peau à se défendre contre les dégâts du soleil et de la pollution. On le trouve dans le raisin et la vigne. Une revue de 2013 décrit ses effets sur les cellules de peau ([Farris et al., *Journal of Drugs in Dermatology*, 2013](https://pubmed.ncbi.nlm.nih.gov/24301240/)), et note qu'il est difficile à faire tenir dans une crème.",
    },
    {
      type: "p",
      texte:
        "Le rétinol a fait ses preuves sur les rides ([notre article sur le rétinol](/blog/retinol)). Caudalie dit son sérum « trois fois plus raffermissant que le rétinol ». Ce chiffre vient d'un test mené par la marque sur de la peau en laboratoire, pas sur des visages ([Caudalie Canada](https://ca-en.caudalie.com/p/570R2)).",
    },
    {
      type: "p",
      texte:
        "L'intérêt est ailleurs : ==aucune des 49 listes ne contient de rétinol==. Si ta peau rougit ou pèle avec lui, Resveratrol-Lift est une option plus douce, comme le [bakuchiol](/blog/bakuchiol). Tu peux aussi l'utiliser le matin, avec une crème solaire par-dessus.",
    },
    {
      type: "cta",
      texte:
        "**Ton pot Resveratrol-Lift, ancienne ou nouvelle formule ?** Scanne son code-barres avec Cosme Check : tu vois en dix secondes sa liste, et si un ingrédient rouge s'y cache.",
    },

    { type: "h2", texte: "Pourquoi la même crème Caudalie a-t-elle deux notes ?" },
    {
      type: "p",
      texte:
        "Parce qu'il existe une ancienne formule. Huit fiches de la gamme contiennent du **Butylphenyl Methylpropional**, le parfum appelé Lilial. Il est interdit dans les cosmétiques européens depuis le 1er mars 2022 ([règlement (UE) 2021/1902](https://eur-lex.europa.eu/eli/reg/2021/1902/oj)), et notre base le classe en rouge.",
    },
    {
      type: "p",
      texte:
        "En partie à cause de lui, ==ces huit fiches ont une note médiane de 12,06, contre 16,25 pour les 41 autres==. La Crème Cachemire passe de 12,06 dans l'ancienne liste à 16,39 dans la nouvelle. Six de ces fiches portent l'ancien nom, écrit avec des crochets : « Resveratrol [lift] ».",
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Tu retrouves un vieux pot « Resveratrol [lift] » au fond d'un tiroir ? Lis la fin de sa liste. Il a sans doute dépassé sa date d'usage : on explique comment trier dans [notre article sur les crèmes périmées](/blog/creme-perimee).",
        "Le Fluide Liftant FPS 20 de l'ancienne gamme obtient 1,4. Ses filtres solaires, dont l'octocrylène en 2e place, sont classés rouge dans l'app.",
      ],
    },

    { type: "h2", texte: "Sérum, Crème Cachemire ou Tisane de Nuit : quel soin choisir ?" },
    {
      type: "p",
      texte:
        "Dans la nouvelle formule, les notes se tiennent en moins d'un point. Choisis donc selon ta peau, pas selon la note. Ton [type de peau](/blog/type-de-peau) compte plus que le nom sur le pot.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "**Peau sèche** : la Crème Cachemire (16,39). Beurre de karité en 7e place, huile de pépins de raisin en 11e.",
        "**Peau mixte ou grasse** : le Fluide Cachemire (16,32), plus léger, avec du squalane, une huile qui ne graisse pas.",
        "**Le soir** : la Crème Tisane de Nuit (16,27), très proche de la crème de jour. Une crème de nuit n'est d'ailleurs pas obligatoire ([on a comparé 251 gammes](/blog/creme-de-nuit)).",
        "**Sous la crème** : le Sérum Liftant Fermeté (16,25). Il contient de l'acide hyaluronique, qui retient l'eau en surface ([notre article](/blog/acide-hyaluronique)).",
        "**Les yeux** : le Soin Liftant Regard (12,39), l'un des rares soins de la gamme sans parfum.",
      ],
    },
    {
      type: "p",
      texte:
        "Un mot sur le parfum : il est dans 39 fiches sur 49, avec la coumarine, le linalol et le limonène. Ce sont des composants de parfum que la loi oblige à écrire, parce qu'ils peuvent gêner les peaux qui réagissent. Si c'est ton cas, regarde la fin de la liste.",
    },
    {
      type: "p",
      texte:
        "Et les peptides ? Ce sont de petites chaînes d'acides aminés, les briques des protéines. On en trouve deux dans la gamme, mais en fin de liste : en 27e place en général, et souvent parmi les cinq derniers. Les « peptides de pépins de raisin » annoncés pour le nouveau sérum n'apparaissent sous ce nom dans aucune de nos listes.",
    },

    { type: "h2", texte: "Et les autres sérums au resvératrol ?" },
    {
      type: "p",
      texte:
        "Ils sont moins bien notés, et deux d'entre eux se ressemblent beaucoup. Le *Resveratrol B E* de SkinCeuticals et le *Slow Âge Nuit* de Vichy, deux marques du groupe L'Oréal, ont presque la même liste. Les deux commencent par de l'eau et un silicone, contiennent de la niacinamide (la vitamine B3), de la caféine et de l'alcool, et mettent le resvératrol en 12e et en 18e place.",
    },
    {
      type: "tableau",
      entetes: ["Produit (notes sur 20)", "Place du resvératrol", "Note"],
      lignes: [
        ["Caudalie, Resveratrol-Lift Crème Cachemire.", "11e (sous son nom de vigne).", "16,39."],
        ["SkinCeuticals, Resveratrol B E.", "12e sur 14.", "11,93."],
        ["Vichy, Slow Âge Nuit.", "18e sur 19.", "11,87."],
        ["Typology, Acide Férulique 3 % + Resvératrol 3 %.", "4e sur 10.", "11,73."],
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 29/11/2026.",
    },
    {
      type: "p",
      texte:
        "Le sérum Typology est le plus dosé (3 %). L'acide férulique y renforce les antioxydants, comme dans les sérums à la vitamine C ([notre comparatif de 858 sérums](/blog/serum-vitamine-c)). Sa note est freinée par des ingrédients de texture classés orange.",
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Chez Caudalie, le resvératrol s'écrit Palmitoyl Grapevine Shoot Extract, et il est bien placé. La nouvelle formule est bien notée, autour de 16. L'ancienne, avec des crochets dans le nom, contient un parfum interdit depuis 2022. Et si ta peau réagit fort, demande conseil à ton pharmacien ou à un dermatologue.",
    },
  ],
  faq: [
    {
      question: "Resveratrol c'est quoi ?",
      reponse:
        "Le resvératrol est un antioxydant naturel, présent dans le raisin, la vigne et quelques autres plantes. En cosmétique, il aide la peau à se défendre contre les dégâts du soleil et de la pollution. Dans une liste INCI, il s'écrit Resveratrol. Chez Caudalie, il vient d'un extrait de vigne écrit Palmitoyl Grapevine Shoot Extract.",
    },
    {
      question: "Resveratrol Caudalie pour quel âge ?",
      reponse:
        "Il n'y a pas d'âge officiel. La marque présente Resveratrol-Lift comme une gamme fermeté, pensée pour les rides déjà installées. Comme il ne contient pas de rétinol, il convient aussi à une peau plus jeune qui veut un antioxydant doux. Ce qui compte, c'est ton type de peau.",
    },
    {
      question: "Caudalie Resveratrol Lift avis : ça vaut le coup ?",
      reponse:
        "Côté composition, oui : la gamme a une note médiane de 16,25 sur 20 dans notre base, et son resvératrol de vigne est bien placé. Côté efficacité, les études viennent surtout de la marque. Évite seulement les anciens pots « Resveratrol [lift] » avec du Lilial, et regarde le parfum si ta peau réagit.",
    },
    {
      question: "Resveratrol Lift nouvelle gamme : qu'est-ce qui change ?",
      reponse:
        "Dans notre base, la nouvelle formule a perdu le Lilial, un parfum interdit depuis 2022, et gagné un peptide en fin de liste. Résultat : la Crème Cachemire passe de 12,06 à 16,39 sur 20. Le nom a aussi changé : « Resveratrol [lift] » avec des crochets est devenu « Resveratrol-Lift ».",
    },
  ],
  notes: [
    { produit: "Caudalie, Resveratrol-Lift Crème Cachemire Redensifiante 50 ml", ean: "3522930028185", note: 16.39, releveeLe: "2026-11-29" },
    { produit: "Caudalie, Resveratrol-Lift Masque professionnel effet repulpant immédiat", ean: "3522930024934", note: 16.38, releveeLe: "2026-11-29" },
    { produit: "Caudalie, Resveratrol-Lift Fluide Cachemire Redensifiant 40 ml", ean: "3522930003007", note: 16.32, releveeLe: "2026-11-29" },
    { produit: "Caudalie, Resveratrol-Lift Crème Tisane de Nuit 50 ml", ean: "3522930002987", note: 16.27, releveeLe: "2026-11-29" },
    { produit: "Caudalie, Resveratrol-Lift Sérum Liftant Fermeté 30 ml", ean: "3522930004240", note: 16.25, releveeLe: "2026-11-29" },
    { produit: "Caudalie, Resveratrol-Lift Soin Liftant Regard 15 ml", ean: "3522930004233", note: 12.39, releveeLe: "2026-11-29" },
    { produit: "Caudalie, Resveratrol [lift] Crème Cachemire Redensifiante (ancienne formule)", ean: "3522931031900", note: 12.06, releveeLe: "2026-11-29" },
    { produit: "Caudalie, Resveratrol [lift] Sérum Fermeté 30 ml (ancienne formule)", ean: "3522930001881", note: 11.93, releveeLe: "2026-11-29" },
    { produit: "Caudalie, Resveratrol [lift] Fluide Liftant Redensifiant FPS 20 40 ml", ean: "3522930001911", note: 1.4, releveeLe: "2026-11-29" },
    { produit: "SkinCeuticals, Resveratrol B E Concentré Antioxydant de nuit 30 ml", ean: "3606000498822", note: 11.93, releveeLe: "2026-11-29" },
    { produit: "Vichy, Slow Âge Nuit 50 ml", ean: "3337875586283", note: 11.87, releveeLe: "2026-11-29" },
    { produit: "Typology, Acide Férulique 3 % + Resvératrol 3 %", ean: "3665467002935", note: 11.73, releveeLe: "2026-11-29" },
  ],
};

export default article;
