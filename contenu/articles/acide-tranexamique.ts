import type { Article } from "@/contenu/articles";

/**
 * Publié le 27/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients et compositions » (la famille
 * était tombée à 2 sur 10 après `huile-prodigieuse-nuxe`).
 *
 * Volumes (Planificateur, France, French, 27/12/2026) : « acide tranexamique »
 * 10 k à 100 k, +900 % sur un an (une part de la demande vise le médicament,
 * Exacyl) ; « tranexamic acid » 1 k à 10 k ; « serum acide tranexamique » et
 * « acide tranexamique the ordinary » 100 à 1 k ; « … sérum », « … visage »,
 * « … la roche posay », « … danger » 10 à 100.
 * Suggestions Google du 27/12/2026 : « acide tranexamique peau », « … serum »,
 * « … creme », « … peau pharmacie », « … peau danger », « … et niacinamide »,
 * « … et vitamine c », « … ou acide azelaique ».
 * Premiers résultats : Aroma-Zone, Notino, blogs de marques coréennes,
 * Cosmetis, revendeurs ; aucun ne regarde la place de l'actif dans la liste.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives dont la liste
 * contient TRANEXAMIC ACID, relevé du 27/12/2026 : 700 fiches, place médiane
 * 11e, 334 dans les dix premiers (366 après, 52 %), 448 avec niacinamide
 * (64 %), note médiane 12,13.
 * Couleurs (`cosme_check.ingredients`) : TRANEXAMIC ACID, AQUA, NIACINAMIDE
 * vert ; GLYCERETH-26, AMMONIUM ACRYLOYLDIMETHYLTAURATE/VP COPOLYMER,
 * POLYACRYLATE-13, HYDROXYETHYLPIPERAZINE ETHANE SULFONIC ACID, HYDROXYETHYL
 * UREA orange ; BUTYLENE GLYCOL jaune.
 * Source : Alsharif et al., Clinical, Cosmetic and Investigational
 * Dermatology, 2022 (revue systématique, 9 études, 196 patients).
 */
const article: Article = {
  slug: "acide-tranexamique",
  titre: "Acide tranexamique : l'anti-taches qui explose, et dans un soin sur deux il arrive après la 10e place",
  titreSeo: "Acide tranexamique peau : 700 soins lus",
  resume:
    "L'acide tranexamique est un actif anti-taches bien noté. Mais dans 52 % des 700 soins de notre base, il arrive après la 10e place de la liste.",
  chapo:
    "L'acide tranexamique vise les taches brunes, et il est classé vert dans Cosme Check. Pourtant, les soins qui en contiennent vont de 16,67 à 8,22. ++Ce n'est pas l'actif qui fait la note, c'est tout le reste.++",
  publieLe: "2026-12-27",
  modifieLe: "2026-12-27",
  minutes: 3,
  theme: "Acide tranexamique",
  motsCles: [
    "acide tranexamique",
    "acide tranexamique peau",
    "serum acide tranexamique",
    "tranexamic acid",
    "acide tranexamique et niacinamide",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/acide-tranexamique.webp",
    alt: "Une main gantée sort la pipette d'un petit flacon de sérum transparent.",
    largeur: 1200,
    hauteur: 800,
    credit: "Jahra Tasfia Reza, via Wikimedia Commons",
    licence: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:A_dropper_sucking_serum.jpg",
  },
  blocs: [
    { type: "h2", texte: "C'est quoi, l'acide tranexamique ?" },
    {
      type: "p",
      texte:
        "L'acide tranexamique, c'est une petite molécule de synthèse, proche d'un acide aminé. En comprimés, c'est un médicament : on parle ici seulement de la version qu'on met sur la peau. Dans les soins, il vise les ==taches brunes==, ces zones où la peau fabrique trop de mélanine, le pigment qui la colore.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 700, libelle: "soins de notre base en contiennent" },
        { valeur: 52, unite: "%", libelle: "le placent après la 10e place de la liste" },
        { valeur: 64, unite: "%", libelle: "l'associent à la niacinamide" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-27.",
    },

    { type: "h2", texte: "Pourquoi deux soins à l'acide tranexamique n'ont-ils pas la même note ?" },
    {
      type: "p",
      texte:
        "La liste INCI, c'est la liste des ingrédients, du plus dosé au moins dosé. Dans la crème Medicube ci-dessous, l'acide tranexamique arrive en 33e place sur 63, après trois ingrédients classés orange. L'actif est là, mais en petite quantité, et la note tombe à cause des autres.",
    },
    {
      type: "inci",
      produit: "Medicube, TXA Niacinamide Capsule Cream (55 g)",
      ingredients: [
        { nom: "Aqua", couleur: "vert", position: 1 },
        { nom: "Niacinamide", couleur: "vert", position: 3 },
        { nom: "Glycereth-26", couleur: "orange", position: 10 },
        { nom: "Ammonium Acryloyldimethyltaurate/VP Copolymer", couleur: "orange", position: 19 },
        { nom: "Polyacrylate-13", couleur: "orange", position: 25 },
        { nom: "Tranexamic Acid", couleur: "vert", position: 33, note: "L'actif du nom, sur 63 ingrédients.", vedette: true },
      ],
      legende: "Liste de la fiche 8800289461088, base Cosme Check, couleurs de l'app, relevé du 2026-12-27.",
    },
    {
      type: "appli",
      titre: "Ton sérum anti-taches, l'app le lit pour toi",
      points: [
        "Scanne le code-barres : la liste s'affiche dans l'ordre.",
        "Tu vois à quelle place arrive l'acide tranexamique.",
        "Les ingrédients orange ressortent, et la note tombe en dix secondes.",
      ],
      ecran: {
        produit: "Anua, Niacinamide 10% + TXA 4% Serum",
        note: 16.67,
        lignes: [
          { nom: "Niacinamide", couleur: "vert" },
          { nom: "Tranexamic Acid", couleur: "vert" },
          { nom: "Butylene Glycol", couleur: "jaune" },
          { nom: "Sodium Hyaluronate", couleur: "vert" },
        ],
      },
    },

    { type: "h2", texte: "Quel sérum à l'acide tranexamique est le mieux noté ?" },
    {
      type: "p",
      texte:
        "En tête, des sérums où l'actif est dans les cinq premiers et presque tout le reste est vert. Plus bas, SkinCeuticals et Vichy partagent deux ingrédients orange : un régulateur d'acidité et un hydratant de synthèse.",
    },
    {
      type: "barres",
      titre: "Huit soins, huit notes",
      sur: 20,
      barres: [
        { libelle: "Anua, Niacinamide 10% + TXA 4%", valeur: 16.67 },
        { libelle: "Paula's Choice, Discoloration Repair", valeur: 16.56 },
        { libelle: "Typology, Acide tranexamique 5 %", valeur: 16.41 },
        { libelle: "Medicube, sérum TXA Niacinamide", valeur: 12.3 },
        { libelle: "Vichy, Liftactiv B3", valeur: 12.01 },
        { libelle: "The Inkey List, Tranexamic Acid", valeur: 11.88 },
        { libelle: "SkinCeuticals, Discoloration Defense", valeur: 11.37 },
        { libelle: "Medicube, crème TXA Capsule", valeur: 8.22 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-27.",
    },

    { type: "h2", texte: "Comment bien choisir et utiliser un soin à l'acide tranexamique ?" },
    {
      type: "p",
      texte:
        "Une [revue de 2022](https://pubmed.ncbi.nlm.nih.gov/36597522/) a réuni 9 études et 196 personnes : sur la peau, l'actif est bien toléré. Les études restent petites, et les résultats se comptent en semaines.",
    },
    {
      type: "etapes",
      titre: "Ton soin anti-taches, en 4 gestes",
      etapes: [
        { titre: "Lis la liste", texte: "L'acide tranexamique dans les dix premiers, c'est bon signe.", picto: "loupe" },
        { titre: "Un doute ? Scanne-le", texte: "Les ingrédients orange et la note s'affichent tout de suite.", picto: "scan" },
        { titre: "Applique sur peau propre", texte: "Matin ou soir, quelques gouttes, avant ta crème.", picto: "goutte" },
        { titre: "SPF chaque matin", texte: "Sans protection, le soleil refait foncer les taches.", picto: "soleil" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Regarde la place de l'actif, pas le nom sur le flacon. Il se marie bien avec la [niacinamide](/blog/niacinamide), il ne sert à rien sans [crème solaire](/blog/spf-50-visage-7-erreurs), et une tache qui change ou grossit se montre à un dermatologue. Pour aller plus loin, apprends à [lire une liste INCI](/blog/liste-inci).",
    },
  ],
  faq: [
    {
      question: "Acide tranexamique et niacinamide ?",
      reponse:
        "Oui, les deux vont bien ensemble : dans notre base, 64 % des soins à l'acide tranexamique contiennent aussi de la niacinamide. Les deux visent les taches par des chemins différents. Le sérum Anua qui les associe est noté 16,67 dans Cosme Check. Commence par une application par jour pour voir comment ta peau réagit.",
    },
    {
      question: "Acide tranexamique et vitamine C ?",
      reponse:
        "Ils peuvent se suivre dans la même routine, et certains sérums les mélangent déjà, comme celui de The Inkey List avec un dérivé de vitamine C. Pour limiter les picotements, mets la [vitamine C](/blog/serum-vitamine-c) le matin et l'acide tranexamique le soir. Le matin, la crème solaire reste le geste qui compte le plus.",
    },
    {
      question: "Acide tranexamique peau danger ?",
      reponse:
        "Sur la peau, l'acide tranexamique est bien toléré dans les études : quelques rougeurs ou picotements, rarement. Il est classé vert dans Cosme Check. Les comprimés, eux, sont un médicament, à prendre seulement sur avis médical. Enceinte ou en cas de doute, demande conseil à ton pharmacien ou à ton médecin avant de commencer.",
    },
  ],
  notes: [
    { produit: "Anua, Niacinamide 10% + TXA 4% Serum (30 ml)", ean: "8809640735820", note: 16.67, releveeLe: "2026-12-27" },
    { produit: "Paula's Choice, Discoloration Repair Serum with Tranexamic Acid + Bakuchiol", ean: "0655439007986", note: 16.56, releveeLe: "2026-12-27" },
    { produit: "Typology, Acide Tranexamique 5% + Tétrapeptide", ean: "3665467007510", note: 16.41, releveeLe: "2026-12-27" },
    { produit: "Medicube, Sérum TXA Niacinamide 15 (30 ml)", ean: "8800256119134", note: 12.3, releveeLe: "2026-12-27" },
    { produit: "Vichy, Liftactiv Specialist Sérum B3 Taches Brunes et Rides", ean: "3337875734905", note: 12.01, releveeLe: "2026-12-27" },
    { produit: "The Inkey List, Tranexamic Acid Serum (30 ml)", ean: "5060879821545", note: 11.88, releveeLe: "2026-12-27" },
    { produit: "SkinCeuticals, Discoloration Defense Serum (30 ml)", ean: "3606000481282", note: 11.37, releveeLe: "2026-12-27" },
    { produit: "Medicube, TXA Niacinamide Capsule Cream (55 g)", ean: "8800289461088", note: 8.22, releveeLe: "2026-12-27" },
  ],
};

export default article;
