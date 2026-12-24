# Cosme Check : stratégie d'acquisition par le contenu et les magasins

Écrit le 19/10/2026. Jumeau de `C:\Projet\Memory Pilot\STRATEGIE-SEO-MEMORYPILOT.md` et de `C:\Projet\Reveal Chat\STRATEGIE-SEO-3-MOIS.md` : même mécanique (un robot qui publie un article par jour, mesure tout et apprend), autre sujet, autre point de départ, **en français seulement**, pour tous les lieux francophones, pays limitrophes compris, jamais l'Afrique : la France outre-mer compris (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte, Nouvelle-Calédonie, Polynésie française, Saint-Pierre-et-Miquelon…), la Belgique, la Suisse, le Luxembourg, Monaco, Andorre et le Canada francophone (Québec, Nouveau-Brunswick, Ontario francophone). Le robot relit la section « Les prévisions » chaque matin pour se situer (section « Prévision recalée » de son rapport).

---

## 1. Le point de départ (mesuré le 19/10/2026, 28 derniers jours, du 21/09 au 18/10)

| Mesure | Valeur | Source |
|---|---|---|
| Premiers téléchargements iOS | 5 (1 sur les 7 derniers jours) ; France 3, Nouvelle-Zélande 1, Allemagne 1 | rapports de ventes App Store Connect |
| Installations de l'app, iOS et Android | 82 (11 sur les 7 derniers jours) | PostHog, événement `Application Installed` de l'app |
| Inscriptions dans l'app | 16 (`signup`), 43 onboardings terminés | PostHog |
| Achats et abonnements | 0 sur la période dans les rapports Apple ; 3 comptes premium au total | App Store Connect, Supabase (`tier = premium`) |
| Comptes | 147 au total, 15 nouveaux sur 30 jours (8 sur 7 jours) | Supabase (`cosme_check.user_profiles`) |
| Usage | 102 scans sur la période (68 sur 7 jours), 478 217 produits actifs dans la base | Supabase |
| Google | 15 clics, 927 affichages ; « cosmetic check » position 8,9 ; « meilleure crème hydratante visage » 231 affichages en position 68 | Search Console (propriété `https://www.cosme-check.com/`, lisible par le robot depuis le 19/10) |
| Bing | 23 clics, 1 200 affichages, 502 requêtes sur trois mois, beaucoup de traîne sur des ingrédients précis | Bing Webmaster Tools |
| Site | 255 pages vues, dont 12 sur le blog ; 1 visite venue d'une IA (ChatGPT) | PostHog, site |
| Blog | 12 articles, aucun appel à télécharger mesuré avant ce jour | migration du 19/10 |

**Le diagnostic tient en une phrase : presque personne ne lit le blog, et l'app s'installe surtout sans lui.** 12 pages vues de blog en 28 jours, pour 82 installations : le blog n'est pas encore une source. Mais Google le montre déjà sur de vraies requêtes (« meilleure crème hydratante visage », « analyse ingrédients cosmétiques ») sans qu'on clique, et Bing envoie de la traîne sur les fiches ingrédients : la demande existe, il faut des pages qui la prennent.

## 2. Ce qui est en place (19/10/2026)

| Chantier | État |
|---|---|
| **Blog prêt pour un article par jour** | un fichier par article (`contenu/articles/`), registre documenté (`contenu/articles.ts`), page en trois colonnes (sommaire, article, « à lire ensuite »), cinq appels à télécharger, FAQ en données structurées, flux RSS (`/blog/flux.xml`), plan du site à jour. Les douze articles existants migrés sans changer d'adresse. |
| **Campagnes jusqu'aux magasins** | chaque appel mène à `/dl?c=<slug>&m=blog&e=<emplacement>` : App Store avec `pt` et `ct` (compté dans App Store Connect), Google Play avec `referrer` (`utm_source`, `utm_medium=blog`, `utm_campaign`, `utm_content`). |
| **Mesure** | PostHog (projet 221637, UE) **sans cookie** tant que le visiteur n'a pas consenti : vues par article, sections lues (`section_atteinte`), clics par emplacement (`cta_clic`), sources dont les IA. Le « Cookieless server hash mode » du projet est actif. |
| **Le robot** | `/article-du-jour`, chaque matin à **6 h**, Opus 5.5 en effort medium, doctrine `docs/seo/ROBOT.md`. Verrou Chrome partagé avec RevealChat (7 h) et MemoryPilot (8 h). |

## 3. La ligne éditoriale

« Le Journal Cosme Check » parle de **cosmétique, d'ingrédients et de soin de la peau**, en français facile (un ado de 15 ans comprend tout), avec Cosme Check en bonus. Mélange sur dix articles : **3 buzz et célébrités** (produits viraux, actualité, routines et marques de stars, toujours sourcées, décryptées par la composition), **3 ingrédients et compositions**, **2 routines et types de peau**, **1 comparatif honnête**, **1 Cosme Check pratique**.

**Décision du 30/11/2026 : des articles courts et très illustrés, l'app plus en avant.** À partir du 01/12/2026, chaque nouvel article tient en 350 à 600 mots, textes des visuels compris, plus une FAQ courte, et explique son idée par le dessin : au moins quatre visuels (étapes, avant et après, petit graphique, chiffres clés, liste d'ingrédients aux couleurs de l'app), et un bloc « Cosme Check fait ça pour toi » qui montre l'app sur le sujet, avec une maquette de son écran et un bouton « Essayer gratuitement » (télécharger, scanner et voir la note sont gratuits ; l'essai gratuit de Premium, revenu le 24/12/2026 pour l'abonnement annuel seulement, ne s'écrit pas dans un article). Règles dans `ROBOT.md` (« Le format court et visuel », « L'app mise en avant »), expérience dans `EXPERIENCES.md`. Les anciens articles gardent leur format.

Chaque article cherche à faire télécharger l'app (cinq emplacements, plus un geste naturel dans le texte), et cite un ingrédient en liant sa fiche `/i/<slug>` : ces fiches attirent déjà de la traîne sur Bing (« sodium olivamphoacetate », « peg-2 cocamide toxicity », « limite sel d'aluminium dans déodorants »).

⚠️ Les fiches ingrédients sont servies en `noindex` depuis le 20/07/2026 (`lib/seoConfig.ts`, `INDEX_INGREDIENTS = false`, décision produit : être connu pour la compatibilité, pas comme annuaire INCI). Bing envoie pourtant encore du trafic dessus. Le robot les lie pour le lecteur ; rouvrir leur indexation est une décision produit, hors de son périmètre (voir les risques).

Les cinq grappes du premier mois :

1. Lire une liste INCI (« inci » 1 k à 10 k par mois, concurrence faible) ;
2. Les crèmes visage par type de peau (« crème visage » 1 k à 10 k ; l'article « meilleures crèmes hydratantes » est déjà vu par Google) ;
3. Routines (« routine skincare » 1 k à 10 k) et type de peau ;
4. Buzz et célébrités : la crème ou la marque dont on parle cette semaine, composition lue ;
5. Cosmétique bio et étiquettes « clean » (« cosmetique bio » 1 k à 10 k).

Volumes mesurés le 19/10/2026 en France seule, toutes langues, puis sur cinq zones : à remesurer en French sur toutes les zones du Planificateur (France, Belgique, Suisse, Luxembourg, Monaco, Andorre, Canada, et les territoires d'outre-mer qu'il propose séparément ; `VOLUMES.md`).

**Les garde-fous qui comptent le plus** : aucune allégation thérapeutique, aucun alarmisme non sourcé, aucune note de produit qui ne vienne pas de la base, et les célébrités traitées seulement sur ce qu'elles ont montré elles-mêmes. Le vérificateur les bloque.

## 4. Les prévisions

Trois fourchettes (basse, médiane, haute). Hypothèses : un article par jour sans interruption, un domaine jeune face à des magazines beauté et des sites santé très installés, un public francophone seulement, France, outre-mer, pays limitrophes et Canada (dix à cent fois plus petit que l'anglais sur les mêmes sujets), un visiteur du blog sur cent qui installe, et un buzz qui prend de temps en temps (une star, un produit viral) et fait un pic.

### Recalage du 01/11/2026 (premier dimanche du mois, treize jours après le départ)

Mesuré sur 28 jours au 31/10 : **33 clics Google pour tout le site, dont 4 vers le blog** ; 1 417 affichages ; huit articles entre les positions 5 et 17, mais aucun encore cliqué plus d'une fois. **198 installations** (PostHog, iOS et Android), soit plus que la fourchette haute à un mois (120) : l'app s'installe sans le blog, sur une base plus haute que prévu (une partie hors des zones visées, Cameroun et Côte d'Ivoire dans les rapports Apple). **0 clic sur un appel à télécharger** depuis le 19/10. 1 nouveau premium (29/10), 4 actifs. Bing : 29 clics et 1 400 citations Copilot sur trois mois.

Ce que ça change : Google est **plus lent** que prévu sur le blog (les pages sont vues, pas cliquées), l'app **plus forte** que prévu sans lui. Les fourchettes Google descendent ; celles des installations montent sur les « autres sources » ; la part du blog reste une hypothèse tant qu'aucun appel n'est cliqué. Les tableaux ci-dessous sont les fourchettes recalées ; celles du 19/10 sont gardées entre parenthèses pour mesurer l'écart.

### Recalage du 06/12/2026 (premier dimanche de décembre, sept semaines après le départ)

Mesuré sur 28 jours au 05/12 : **62 clics Google pour tout le site, dont 38 vers le blog** (contre 4 au 31/10), 8 234 affichages (1 417). Le blog a dépassé la médiane d'un mois (15) et s'approche de la haute (40) : les grandes marques notées (`revitalift` 5 clics, `volufiline` 5, `creme-nivea-composition` 4, `cerave-creme-hydratante` 4, `cien-lidl` 3) prennent leurs premiers clics, mais le taux de clic reste bas (0,5 % sur le blog) et aucune page ne passe sous la position 5 sur une requête à gros volume. **240 installations** (PostHog, iOS et Android), dans la fourchette haute ; **3 clics d'appel** seulement, dont 2 vers un magasin : la part du blog dans les installations reste invisible. 0 nouvel abonnement sur la période, 3 premium actifs.

Ce que ça change : la pente Google est meilleure que le recalage du 01/11 (×9 en un mois), mais elle part de très bas ; la médiane à trois mois monte, celles à six et douze mois restent sous les fourchettes du 19/10 tant que le clic ne suit pas les affichages. Les installations venues du blog descendent : tant que les appels ne sont pas cliqués, aucune ne se démontre.

| Horizon (depuis le 19/10) | Clics Google vers le blog (basse · médiane · haute) | Installations par mois, total (basse · médiane · haute) | dont venues du blog (médiane) |
|---|---|---|---|
| 3 mois (janvier 2027) | 80 · 200 · 500 (80 · 400 · 1 500) | 180 · 230 · 320 (160 · 205 · 320) | 3 (5) |
| 6 mois (avril 2027) | 300 · 1 200 · 4 000 (500 · 2 500 · 9 000) | 200 · 270 · 450 (180 · 250 · 500) | 15 (30) |
| 12 mois (octobre 2027) | 1 500 · 6 000 · 20 000 (3 000 · 12 000 · 40 000) | 240 · 350 · 800 (240 · 370 · 900) | 80 (120) |

Entre parenthèses : les fourchettes du 01/11. Les tableaux ci-dessous restent ceux du 01/11, pour mesurer l'écart.

### Google (clics par mois vers le blog)

| Horizon | Basse | Médiane | Haute |
|---|---|---|---|
| 1 mois | 5 (20) | 15 (80) | 40 (250) |
| 3 mois | 80 (250) | 400 (1 000) | 1 500 (4 000) |
| 6 mois | 500 (1 200) | 2 500 (5 000) | 9 000 (18 000) |
| 12 mois | 3 000 (5 000) | 12 000 (18 000) | 40 000 (60 000) |

Point de départ : 15 clics sur 28 jours, presque tous sur la page d'accueil.

### Installations par mois, toutes sources (iOS et Android)

| Horizon | Venues du blog (médiane) | Autres sources (médiane) | Total (basse · médiane · haute) |
|---|---|---|---|
| 1 mois | 1 | 190 (85) | 150 · 190 · 250 (70 · 86 · 120) |
| 3 mois | 5 (10) | 200 (95) | 160 · 205 · 320 (80 · 105 · 180) |
| 6 mois | 30 (50) | 220 (110) | 180 · 250 · 500 (110 · 160 · 350) |
| 12 mois | 120 (180) | 250 (130) | 240 · 370 · 900 (180 · 310 · 800) |

Point de départ : 82 installations sur 28 jours (PostHog, `Application Installed`), dont 5 premiers téléchargements iOS dans les rapports d'Apple : l'essentiel vient d'Android. Le blog ne prend le relais qu'à partir du quatrième mois ; avant, ce qui compte est que chaque page publiée tienne ses promesses et que la mesure par emplacement dise où placer les appels.

### Abonnements

Trois comptes premium sur 147 aujourd'hui : l'échantillon est trop petit pour un taux. En hypothèse de travail, 2 à 4 % des installations s'abonnent : **4 à 12 nouveaux abonnés par mois à douze mois** en médiane. Le chiffre d'affaires se lira dans les rapports de ventes (le robot les relève chaque matin) : aucun prix n'est écrit ici, ils vivent chez les magasins.

## 5. Les risques, et comment on les tient

| Risque | Parade |
|---|---|
| Une allégation santé ou un ingrédient diabolisé à tort | Vérificateur bloquant (allégations, alarmisme sans source officielle), doctrine « quand consulter » |
| Une célébrité mal citée (produit supposé, rumeur, photo) | Garde-fous durs de la doctrine, article « Célébrités » bloqué sans deux sources, jamais de photo de star |
| Une note de produit fausse publiée | Une note ne s'écrit qu'avec son relevé (code-barres, date), comparé à la base par le vérificateur |
| Un comparatif qui dénigre une marque | Doctrine : ce que chaque produit fait bien est dit ; jamais de marque d'autrui dans un titre de façon trompeuse |
| Lecteurs qui lisent sans installer | Mesure par emplacement d'appel ; le robot déplace et réécrit les appels qui ne convertissent pas |
| Marché francophone seul, plus petit | Viser la traîne (ingrédients précis, produits nommés) et le buzz, où la concurrence lit rarement la composition ; écrire pour toute la francophonie hors Afrique (Québec, Belgique, Suisse, outre-mer), pas seulement pour Paris |
| Les fiches ingrédients en `noindex` alors que Bing les visite | Décision produit à reprendre par l'humain : le robot les lie, ne change pas `lib/seoConfig.ts` |
| Les trois robots dans le même Chrome | Verrou `C:\Projet\.robot-chrome.lock`, une heure d'écart (6 h, 7 h, 8 h) |
| Les illustrations des douze premiers articles | Origine déduite (générées par IA pour Cosme Check), pas prouvée : toute image d'origine incertaine se remplace par une photo libre (`seo:photo`) |

## 6. À relire

- **Le 02/11/2026** : premiers chiffres PostHog par emplacement d'appel, premières positions Google des nouveaux articles, volume de pages vues après le passage sans cookie.
- **Le 16/11/2026** : effet des FAQ sur les impressions de requêtes en question ; part du buzz dans les vues du blog.
- **Chaque premier dimanche du mois** : le robot recale ces fourchettes sur les vrais chiffres.
