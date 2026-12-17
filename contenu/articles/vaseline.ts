import type { Article } from "@/contenu/articles";

/**
 * Publié le 17/12/2026 par le robot éditorial (`docs/seo/ROBOT.md`), au
 * format court et visuel. Famille « ingrédients » (`huile-de-ricin` sortait
 * de la fenêtre des dix derniers) : un mot qui est à la fois un ingrédient et
 * une marque, très cherché, en pleine saison des peaux sèches.
 *
 * Volumes (Planificateur, 17/12/2026, France, toutes les langues) :
 * « vaseline » 10 k à 100 k ; « vaseline visage » 1 k à 10 k (+900 % sur
 * trois mois) ; « vaseline danger » et « vaseline composition » 1 k à 10 k,
 * concurrence faible ; « vaseline lèvres » et « vaseline pharmacie » 1 k à
 * 10 k. Suggestions Google : « vaseline danger cancer », « vaseline visage
 * danger », « vaseline est elle hydratante », « vaseline lèvres danger ».
 * Premiers résultats : Allô Docteurs, Cosmile, fiches de Que Choisir.
 *
 * Chiffres : `cosme_check.catalog_export`, fiches actives, relevé du
 * 17/12/2026. PETROLATUM (ou White Petrolatum) : 9 447 fiches, note médiane
 * 7,34. Liste d'un seul ingrédient : 84 fiches, dont 83 à 5. Listes de quatre
 * ingrédients au plus qui commencent par Petrolatum : 234, dont 24 avec BHT.
 * Trois pots Vaseline (EAN-8 42182627, 42182634, 42182658) ont deux fiches
 * aux notes différentes : ils ne sont pas cités. Couleurs
 * (`cosme_check.ingredients`) : PETROLATUM orange, BHT rouge.
 * Règlement (CE) 1223/2009, annexe II, entrée 904, et règlement (UE)
 * 2022/2195 (BHT) lus dans le texte officiel ; page de l'AAD lue ce jour.
 */
const article: Article = {
  slug: "vaseline",
  titre: "Vaseline : les dermatologues la conseillent, elle a 5 sur 20, et certains pots tombent à 0",
  titreSeo: "Vaseline danger ? Sa composition, pot par pot",
  resume:
    "La vaseline n'est pas dangereuse pour la peau : en Europe, son raffinage est contrôlé. Mais certains pots cachent du BHT, et leur note tombe près de zéro.",
  chapo:
    "Non, la vaseline vendue en Europe n'est pas un danger pour ta peau : c'est une graisse tirée du pétrole, très purifiée. Sa mauvaise note vient surtout de son origine. ++Mais deux pots qui se ressemblent n'ont pas toujours la même liste.++",
  publieLe: "2026-12-17",
  modifieLe: "2026-12-17",
  minutes: 3,
  theme: "Vaseline",
  motsCles: [
    "vaseline",
    "vaseline danger",
    "vaseline composition",
    "vaseline visage",
    "vaseline lèvres",
    "vaseline pharmacie",
    "vaseline officinale",
    "vaseline danger cancer",
    "petrolatum",
  ],
  categorie: "Ingrédients",
  couverture: {
    src: "/image/blog/vaseline.webp",
    alt: "Une main tient un petit pot blanc ouvert, rempli d'un baume rose, devant un vêtement en lin clair.",
    largeur: 1024,
    hauteur: 683,
    credit: "Auteur inconnu, via rawpixel",
    licence: "CC0",
    source: "https://www.rawpixel.com/image/5928186/photo-image-public-domain-hands-pink",
  },
  blocs: [
    { type: "h2", texte: "La vaseline est-elle dangereuse pour la peau ?" },
    {
      type: "p",
      texte:
        "Non, si elle est bien raffinée, et la loi l'exige. L'Europe interdit la vaseline en cosmétique, sauf si tout son raffinage est connu et que sa matière de départ n'est pas cancérogène ([règlement (CE) 1223/2009](https://eur-lex.europa.eu/eli/reg/2009/1223/oj), annexe II). Dans la liste INCI, la liste des ingrédients au dos du pot, elle s'appelle **Petrolatum**.",
    },
    {
      type: "chiffres",
      elements: [
        { valeur: 9447, libelle: "produits de notre base contiennent de la vaseline" },
        { valeur: 84, libelle: "n'ont qu'elle dans leur liste, et rien d'autre" },
        { valeur: 24, libelle: "pots à liste courte y ajoutent du BHT, classé rouge", couleur: "rouge" },
      ],
      legende: "Base Cosme Check, fiches actives, relevé du 2026-12-17. Liste courte : quatre ingrédients au plus, vaseline en tête.",
    },

    { type: "h2", texte: "Pourquoi deux pots de vaseline n'ont-ils pas la même note ?" },
    {
      type: "p",
      texte:
        "À cause d'un ingrédient de plus : le **BHT**, un antioxydant de synthèse qui aide le produit à se conserver. Cosme Check le classe rouge, par prudence. Les experts européens, eux, l'ont jugé sans danger jusqu'à 0,8 % dans une crème, et cette limite est devenue la loi ([règlement (UE) 2022/2195](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32022R2195)).",
    },
    {
      type: "comparaison",
      avant: {
        titre: "Vaseline + BHT",
        points: ["Deux ingrédients : Petrolatum, BHT.", "Un orange, un rouge.", "Balea, pot de 125 ml : 0/20."],
      },
      apres: {
        titre: "Vaseline seule",
        points: ["Un seul ingrédient : Petrolatum.", "Un orange, pour son origine pétrolière.", "Cooper, vaseline officinale : 5/20."],
      },
      legende: "Base Cosme Check, relevé du 2026-12-17. La marque Balea vend aussi des pots sans BHT.",
    },
    {
      type: "appli",
      titre: "Du BHT dans ton pot ? L'app te le montre",
      points: [
        "Scanne le code-barres : la liste s'affiche, ingrédient par ingrédient.",
        "Le BHT ressort en rouge, s'il est là.",
        "La note de la composition tombe en quelques secondes.",
      ],
      ecran: {
        produit: "Balea, Vaseline (125 ml)",
        note: 0,
        lignes: [
          { nom: "Petrolatum", couleur: "orange" },
          { nom: "BHT", couleur: "rouge" },
        ],
      },
    },

    { type: "h2", texte: "Si elle est mal notée, pourquoi la conseille-t-on ?" },
    {
      type: "p",
      texte:
        "Parce qu'une note de composition ne mesure pas l'efficacité. La vaseline pose un film qui garde l'eau : elle freine plus de 98 % de l'évaporation ([Purnamawati et al., 2017](https://doi.org/10.3121/cmr.2017.1363)). L'Académie américaine de dermatologie la conseille sur la peau sèche et les lèvres ([AAD](https://www.aad.org/public/everyday-care/skin-care-secrets/routine/petroleum-jelly)). Le reproche : du pétrole, très peu biodégradable.",
    },
    {
      type: "barres",
      titre: "Avec ou sans vaseline, six notes",
      sur: 20,
      barres: [
        { libelle: "Burt's Bees, baume lèvres (sans vaseline)", valeur: 20 },
        { libelle: "Vaseline Lip Therapy, au karité", valeur: 11.6 },
        { libelle: "Avène, stick lèvres Cold Cream", valeur: 7.79 },
        { libelle: "Vaseline Original, 375 g", valeur: 5 },
        { libelle: "Vaseline Original, 450 ml, avec BHT", valeur: 1.63 },
        { libelle: "Balea Vaseline, avec BHT", valeur: 0 },
      ],
      legende: "Base Cosme Check, notes relevées le 2026-12-17. Les listes changent selon le pays et le lot.",
    },

    { type: "h2", texte: "Comment bien utiliser la vaseline cet hiver ?" },
    {
      type: "etapes",
      titre: "Du rayon à la peau, en 4 gestes",
      etapes: [
        { titre: "Lis le dos du pot", texte: "Le bon signe : un seul mot, Petrolatum. « 100 % pure » devant ne suffit pas.", picto: "loupe" },
        { titre: "Mouille d'abord", texte: "La vaseline n'apporte pas d'eau, elle la retient. Pose-la sur une peau encore humide.", picto: "goutte" },
        { titre: "Mets-en très peu", texte: "Une couche fine sur les lèvres, les mains, les talons.", picto: "main" },
        { titre: "Évite le visage si tu as des boutons", texte: "Elle peut en favoriser chez certaines personnes, selon l'AAD.", picto: "alerte" },
      ],
    },
    {
      type: "encadre",
      ton: "emeraude",
      titre: "À retenir",
      texte:
        "Un pot, un ingrédient : c'est la vaseline à choisir. Tu préfères sans pétrole ? Regarde la [lanoline](/blog/lanoline) ou le [beurre de karité](/blog/beurre-de-karite). Et pour l'hiver, suis nos gestes contre [la peau sèche](/blog/peau-seche-visage) et [les lèvres gercées](/blog/levres-gercees).",
    },
  ],
  faq: [
    {
      question: "Vaseline danger cancer : que dit l'Europe ?",
      reponse:
        "Un pétrole mal raffiné peut contenir des substances cancérogènes. C'est pour ça que le règlement européen de 2009 n'autorise la vaseline en cosmétique que si son raffinage est entièrement connu, avec une matière de départ non cancérogène. Tout cosmétique à la vaseline vendu en Europe doit respecter cette règle.",
    },
    {
      question: "Vaseline visage : est-ce une bonne idée ?",
      reponse:
        "Oui sur une peau sèche, en couche fine, le soir, par-dessus ta crème : c'est le slugging. Non si tu as facilement des boutons : l'Académie américaine de dermatologie conseille alors de l'éviter sur le visage. Garde-la pour les lèvres et les zones qui tirent. Un doute ? Demande à un dermatologue.",
    },
    {
      question: "La vaseline est-elle hydratante ?",
      reponse:
        "Pas vraiment : elle ne contient pas d'eau et n'en apporte pas. Elle empêche celle de ta peau de s'évaporer, ce qui revient presque au même si tu la poses au bon moment. Mets-la juste après la douche, ou par-dessus une crème à la glycérine, un ingrédient qui attire l'eau.",
    },
  ],
  notes: [
    { produit: "Burt's Bees, Baume Hydratant pour les Lèvres Non Parfumé (4,25 g)", ean: "0792850649187", note: 20, releveeLe: "2026-12-17" },
    { produit: "Vaseline, Lip Therapy Original (17 g)", ean: "0305210536470", note: 11.6, releveeLe: "2026-12-17" },
    { produit: "Avène, Cold Cream Stick Lèvres Nourrissant (2 x 4 g)", ean: "3282770100280", note: 7.79, releveeLe: "2026-12-17" },
    { produit: "Vaseline, Original Petroleum Jelly (375 g)", ean: "0065656912886", note: 5, releveeLe: "2026-12-17" },
    { produit: "Cooper, Vaseline Officinale Pommade (45 g)", ean: "3400934372988", note: 5, releveeLe: "2026-12-17" },
    { produit: "Vaseline, Petroleum Jelly Original (450 ml)", ean: "6281006408869", note: 1.63, releveeLe: "2026-12-17" },
    { produit: "Balea, Vaseline (125 ml)", ean: "4058172491320", note: 0, releveeLe: "2026-12-17" },
  ],
};

export default article;
