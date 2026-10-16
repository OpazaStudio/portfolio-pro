---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/layout.tsx","app/etudes-de-cas/[slug]/page.tsx"]
---

# Surface : page d'accueil `/` (et système de tout le site)

Scope : accueil du portfolio d'Ethan Huot et le monde visuel dont héritent les deux pages d'étude de cas (`/etudes-de-cas/au-taquet`, `/etudes-de-cas/coquelicot`) et la 404. Mode visiteur : **Experience** (le portfolio est le travail lui-même ; l'offre et l'action restent lisibles dès le premier écran).

Audience et job : recruteur, lead développeur ou CTO sur ordinateur, deux à trois minutes pour décider d'un entretien ; en second, client freelance sur téléphone. Action principale : écrire (e-mail). Secondaires : télécharger le CV, ouvrir une étude de cas, voir le site en ligne quand il répond, LinkedIn, GitHub.

Preuve et contenu : deux études de cas réelles avec captures réelles des deux sites, décisions techniques et chiffres de code recomptés dans les dépôts. Au Taquet est public sur `https://taquet-payload-eight.vercel.app/` (lien ajouté par Ethan) ; Coquelicot n'a aucune URL qui répond au 2026-10-03, donc pas de lien « Voir le site » pour lui. Expérience 3Codes (fédérations sportives) en texte seulement, sans capture ni métrique. Aucun témoignage.

Contraintes : français ; statique ; WCAG AA ; contenu tenable par Ethan dans des fichiers TypeScript ; aucune génération d'image sur cette machine, donc code-led.

Scène physique qui a tranché clair/sombre : un recruteur à son bureau, en journée, sur un écran de portable, entre deux visios. Une carte se lit à la table à cartes en plein jour : fond clair (eau), pas de mode nuit.

Direction (2026-09-13, confirmée par Ethan le 2026-10-03 : « j'aime bien l'idée globale ») : la carte marine du Pertuis d'Antioche, candidat 5 sur 7, seed ebd9a550. Rut écarté : hero sombre à dégradé, grille de cartes à badges de techno, barres de compétences, terminal vert monospace.

Moment mémorable : la carte est là dès l'arrivée, immobile, sans animation d'entrée. La route au crayon magenta se dessine avec le défilement et rejoint chaque titre, jusqu'au bandeau de carte final, où elle traverse le Pertuis d'Antioche par l'eau et entre dans l'anse du port, où le feu de La Rochelle s'allume. En changeant de page, la nouvelle page glisse comme une feuille par-dessus l'ancienne et la miniature d'une étude de cas se déploie en couverture de sa page (transition de vue partagée). Sous `prefers-reduced-motion`, la route est entièrement tracée, rien ne clignote et les transitions de page sont instantanées.

## Direction contract

THESIS: Le portfolio est une carte marine du Pertuis d'Antioche, imprimée avec soin ; la carte porte l'identité, les deux études de cas portent la preuve. Il refuse le hero sombre à dégradé, la grille de cartes à badges, le terminal vert et le costume marin sur les libellés.

OWN-WORLD: eau blanc froid et trois tintes d'isobathes ; terre chamois réservée à la carte ; encre bleu-noir ; magenta SHOM pour les seules actions, la route et les feux ; plaques papier à double filet ; Archivo (capitales étendues pour le nom, titres en phrase, chiffres condensés tabulaires) ; mono réservé aux données.

STORY: le recruteur comprend en un écran « full-stack à La Rochelle, trois ans sur des plateformes de fédérations internationales, deux sites réalisés », ouvre une étude de cas, télécharge le CV ou écrit.

FIRST VIEWPORT: barre collante (nom, navigation en clair, « M'écrire ») ; carte plein cadre ; cartouche en haut à gauche : nom, rôle, statut CDI/freelance, accroche, stack, « M'écrire » et CV ; en bas, deux plaques entières (capture complète, nature du site, liens), sans légende ni numéro ; tout tient au-dessus du cadre à 1000×700.

FORM: carte marine SHOM, candidat 5 sur 7, seed ebd9a550, code-led.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Non résolu (à Ethan)

- Domaine final et remplacement d'opaza.fr (le canonical pointe encore vers `https://www.opaza.fr`).
- URL publique et statut « livré » de Coquelicot.
- Statut chez 3Codes et date de disponibilité ; engagements 24 h / 30 min / 48 h à reconfirmer.
- Captures du back-office (Payload avec aperçu, kanban Coquelicot) et d'un panier rempli : à fournir.
- Version anglaise.

## Refonte du 2026-10-03

Demande d'Ethan : site jugé « cheap », pas fini, projets du hero présentés bizarrement, wording pas aimé. Critique dual-agent : 19/32 (`.impeccable/critique/2026-10-03T00-23-40Z__app-page-tsx.md`). Réponses d'Ethan aux quatre questions : deux plaques complètes en bas du hero ; libellés en clair, métaphore dans les visuels seulement ; affiner le système (même monde, mêmes polices) ; aligner les faits sur les dépôts.

Décisions :
- Hero : hauteur corrigée (barre retranchée), légende Feu 1/2, numérotations « 01 / plan 1 » et aperçus coupés supprimés ; deux plaques entières ; statut CDI monté sous le rôle ; feux de la carte en HTML lisible (≥ 12 px), lien vers le site quand il répond, sinon vers l'étude ; infobulle `<title>` retirée ; carte en bande visible sur téléphone.
- Libellés : « Études de cas », « Expérience », « Méthode », « Qui je suis », « Contact » ; « étude de cas » visible partout ; clins d'œil marins limités à la 404 et au pied de page.
- Système : titres de section en phrase ; capitales étendues réservées au nom et aux petites étiquettes ; Courier réservé aux données ; chamois réservé à la terre de la carte ; plaques papier à double filet sans bande de ticks ; magenta réservé aux actions, à la route, aux feux, aux liens et au focus ; plus de lampes dans les boutons ; cadre gradué allégé (sans pastilles de coin, texte vertical ni pointeur) ; barre du haut collante.
- Architecture : Études de cas, Expérience, Méthode, Qui je suis, puis Contact qui absorbe « CDI ou freelance » ; la page se ferme sur un bandeau de carte.
- Études de cas : en-tête aligné en haut, méta en bande, couverture sans téléphone superposé, bloc « En bref », planches grandes et cliquables, écrans de connexion et capture de panier vide retirés, CV et contact en fin de page.
- Motion (ajouté à la demande d'Ethan, même jour) : aucune animation d'arrivée sur l'accueil (une impression de la carte par séparations, puis un simple allumage des feux, ont été essayés et retirés à la demande d'Ethan), traits de route qui rejoignent les titres, feu du port allumé à l'arrivée, ouverture animée des détails techniques, transition de vue partagée miniature → couverture entre l'accueil et les études. Pas de boucle, pas de révélation générique de section, pas de dépendance ajoutée.
- Mécanique : monde re-dérivé par `:has()` au lieu d'un `<script>` (corrige la repeinte de l'accueil après navigation), contenu visible sans JavaScript, typographie française au rendu.

## Historique (2026-09-13)

Build initial en autonomie, deux passes de revue de finition (« ship » au périmètre de la liste de correctifs). Fond de carte : contours france-geojson des départements 17, 85, 79, 33 ; sondes indicatives dérivées de la distance à la côte.
