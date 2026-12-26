# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated : Ethan a demandé un portfolio « travaillé et pro » en autonomie totale, sans nommer de stack. Choix : Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4, pages statiques, déploiement Vercel. Raisons : c'est la stack qu'Ethan pratique et met en avant (les deux études de cas et l'ancien portfolio sont en Next.js), le site reste maintenable par lui seul, et un portfolio statique se déploie gratuitement. Contenu en fichiers TypeScript typés, pas de CMS.

## Users

Toutes les hypothèses ci-dessous sont inférées du brief, du CV (`/Users/ethanhuot/Desktop/portfolio/public/cv-ethan-huot.pdf`) et de l'ancien portfolio ; Ethan n'a pas été interrogé (autonomie demandée).

- **Primaire (inféré) : recruteur, lead développeur ou CTO en France** (ou équipe à distance) qui évalue une candidature CDI développeur full-stack. Arrive depuis LinkedIn, un mail de candidature ou un ATS, sur ordinateur, entre deux entretiens. Son job : décider en deux ou trois minutes si l'on programme un entretien. Il veut : niveau réel, stack, vrais projets avec du vrai code et de vraies décisions, manière de travailler, localisation et mobilité, CV téléchargeable, contact direct.
- **Secondaire (inféré, « dans un second temps ») : client freelance** : commerce, salle de loisirs, atelier, association ou studio, à La Rochelle et alentours ou à distance. Peu technique. Veut voir des réalisations comparables à son besoin (une boutique, un site vitrine administrable), comprendre le déroulé et écrire à une seule personne.

## Product Purpose

Le portfolio professionnel d'Ethan Huot, développeur full-stack à La Rochelle. Il sert d'abord à obtenir des entretiens pour un CDI, ensuite à générer des demandes de clients freelance. Succès : des recruteurs ou des clients écrivent après avoir lu une étude de cas ; le CV est téléchargé ; les deux projets sont compris comme des livraisons complètes, de la conception à la mise en production.

## Positioning

Un développeur qui livre des mondes complets pour de vrais clients, pas des démos : conception, design system, code, base de données, paiement ou CMS, SEO, tests, déploiement, et un back-office qu'un gérant non technicien tient seul. Trois ans d'expérience, dont le pilotage et le développement de plateformes web à fort trafic pour des fédérations sportives internationales (FIM Speedway Grand Prix, FIM Endurance World Championship, UCI Mountain Bike) chez 3Codes. Stack Laravel / Next.js / Expo, PostgreSQL. Un voisin peut citer la même stack ; il ne peut pas montrer ces deux études de cas ni cette combinaison plateformes à fort trafic + livraisons de bout en bout pour des commerces locaux.

## Operating Context

- Lecture sur ordinateur (recruteur, souvent à partir d'un onglet LinkedIn) et sur téléphone (lien partagé, client). Français.
- Points d'entrée : LinkedIn (`https://www.linkedin.com/in/ethan-huot-opaza-studio/`), GitHub (`https://github.com/Opaza-studio`), e-mail `contact@opaza.fr`, domaine actuel `opaza.fr` (héberge l'ancien portfolio ; le nouveau a vocation à le remplacer, décision à Ethan).
- Le CV PDF reste un livrable à part entière : lien de téléchargement partout où l'on parle de CDI.
- Contenu maintenu par Ethan dans le code ; aucune base ni CMS.

## Capabilities and Constraints

- Site statique : accueil, une page par étude de cas, page 404, sitemap, robots, métadonnées Open Graph. Pas de formulaire avec back-end : contact par e-mail et LinkedIn.
- Deux études de cas au lancement :
  - **Au Taquet · Music Dance Roller** (patinoire roller couverte, Aytré / La Rochelle) : refonte complète du site `musicdanceroller.com` (PHP 2013) en Payload CMS 3 dans Next.js, Postgres, aperçu en direct pour le gérant, pages statiques régénérées à la sauvegarde, SEO local, redirections permanentes des anciennes URL. Dépôt : `/Users/ethanhuot/Documents/GitHub/Opaza-studio/taquet-payload`. En ligne sur `https://www.musicdanceroller.com/` : le domaine d'origine a basculé et les 11 redirections répondent en 308 (vérifié le 2026-10-16).
  - **Coquelicot** (atelier-boutique de fleurs fraîches et séchées, La Rochelle) : boutique en ligne et back-office en Next.js, Supabase Postgres, Drizzle, Stripe Checkout avec webhook signé, Mondial Relay et Colissimo, sessions jose + bcrypt, tests Vitest et Playwright (dont un paiement Stripe complet en mode test), nombres à recompter dans le dépôt à chaque mise à jour. Dépôt : `/Users/ethanhuot/Desktop/cafe-coquelicot`. En ligne sur `https://www.cafe-coquelicot.fr/` (lien donné par Ethan le 2026-10-16).
- Troisième étude de cas, ajoutée le 26 décembre 2026 :
  - **Opaza Crawler** (outil d'audit SEO local, projet personnel) : Node.js 22, SQLite, interface sans framework. Pas de client, pas de lieu sur la carte, pas de lien en ligne ; statut « En développement ». Chiffres à recompter dans le dépôt à chaque mise à jour. Dépôt : `/Users/ethanhuot/Desktop/opaza-crawler`.
- Terminologie : « étude de cas » plutôt que « projet » ; « CDI » et « freelance » nommés tels quels ; « La Rochelle » présent.
- Non décidé (à Ethan) : le domaine final ; l'ajout d'une version anglaise. Les deux études de cas renvoient vers leur site en ligne. Tranché par le CV du 12 décembre 2026 : 3Codes d'avril 2023 à septembre 2026, freelance depuis mars 2026, vacation SEO à l'IUT de La Rochelle en novembre et décembre 2026.
- Français seulement au lancement.

## Brand Commitments

- Nom : **Ethan Huot**. Marque freelance existante : **Opaza Studio** (`opaza.fr`, `contact@opaza.fr`, GitHub `Opaza-studio`) ; elle apparaît comme la porte freelance, le portfolio est celui d'Ethan en tant que personne.
- Voix (reprise de l'ancien portfolio, confirmée par ses réécritures) : phrases courtes, concrètes, sans jargon marketing ni tricolons décoratifs ; on dit ce qui a été fait et ce qui ne l'a pas été.
- Engagements de service repris tels quels de l'ancien portfolio publié sur opaza.fr (`/Users/ethanhuot/Desktop/portfolio/lib/copy.ts`, texte d'Ethan) : réponse sous 24 h ouvrées, premier appel de 30 minutes sans engagement, devis et planning sous 48 h, livraison par tranches visibles chaque semaine, ouvert à un CDI full-stack ou mobile « en France ou à distance ». Ce sont ses mots, pas une invention ; à reconfirmer par lui avant mise en ligne.
- Photo : portrait extrait du CV (359 × 478 px), remplaçable.

## Evidence on Hand

- CV PDF avec expérience, formation (BUT Informatique 2021-2024 et Diplôme Étudiant Entrepreneur 2023-2024, La Rochelle Université ; Master Développement Full-Stack 2024-2026, Ynov Campus), compétences, projets secondaires (Coinhouse, Huntpower / My Localiz, Weeks-Off).
- Les deux dépôts, leurs `README.md`, `PRODUCT.md`, `DESIGN.md` et specs de conception : décisions techniques réelles, jeux de couleurs et typographies des deux univers.
- Seize captures de production d'Au Taquet dans `taquet-payload/.impeccable/review/` ; les deux projets tournent en local pour des captures fraîches (Coquelicot en PGlite ou Supabase, Au Taquet sur Postgres Homebrew).
- Absences à ne pas combler par invention : aucun témoignage client, aucune métrique de trafic, de conversion ou de positionnement Google, aucun chiffre d'affaires, aucune capture des plateformes des fédérations (propriété de 3Codes), aucune URL publique qui réponde pour Coquelicot.

## Product Principles

- **La preuve avant le discours.** Vraies captures, vraies décisions, vrais chiffres de code (tests, redirections, collections) ; rien d'inventé, et ce qui manque est dit.
- **Deux publics, une lecture.** Le recruteur est servi en premier, la porte freelance vient ensuite ; chaque écran sait lequel il sert sans diluer l'autre.
- **Les projets mènent.** Les deux études de cas portent le site et chacune garde son univers ; l'interface du portfolio s'efface derrière elles.
- **Technique lisible par un non-technicien.** Chaque décision est expliquée en français courant, la stack reste visible pour le lecteur technique.
- **Tenable par Ethan seul.** Contenu dans des fichiers typés, zéro dépendance inutile, build statique.

## Accessibility & Inclusion

WCAG 2.1 AA : contrastes conformes y compris sur les sections aux couleurs des projets, navigation clavier complète, focus visible, alternative sans mouvement (`prefers-reduced-motion`) pour toute animation, contenu visible sans JavaScript.
