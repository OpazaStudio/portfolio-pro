import type { CaseStudy } from "./types";

export type { World } from "./types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "au-taquet",
    world: "taquet",
    name: "Au Taquet",
    subtitle: "Music Dance Roller",
    kind: "Site d'une patinoire roller",
    tagline: "Refonte complète du site d'une patinoire roller couverte, à Aytré, dans l'agglomération de La Rochelle.",
    place: "Aytré (La Rochelle)",
    town: "Aytré",
    lonLat: [-1.113, 46.135],
    year: "2026",
    status: "En ligne",
    liveUrl: "https://www.musicdanceroller.com/",
    client: "Au Taquet, patinoire roller couverte d'Aytré",
    role: "Conception, développement et mise en ligne, sous la marque Opaza Studio",
    stack: ["Next.js 16", "Payload CMS 3", "PostgreSQL", "Vercel et Vercel Blob", "Tailwind CSS v4", "TypeScript"],
    deliverables: [
      "Site de neuf pages\u202f; texte et images de six d'entre elles modifiables dans l'administration",
      "Administration en français, avec aperçu en direct sur six pages",
      "Balisage pour les moteurs de recherche et redirections permanentes des anciennes adresses",
      "Reprise du contenu de l'ancien site et guide de mise en ligne",
    ],
    teaser:
      "Le site a été refait de zéro, avec une administration en français et un accueil qui dit d'abord si la patinoire est ouverte.",
    summary:
      "Horaires, tarifs, cours et photos se modifient depuis l'administration, et l'accueil en tire l'état d'ouverture de la patinoire.",
    keyFigures: [
      { value: "9", label: "pages publiques" },
      { value: "6", label: "pages dont texte et images se modifient" },
      { value: "11", label: "redirections d'anciennes adresses" },
    ],
    context: [
      "L'ancien site, à la même adresse musicdanceroller.com, affichait «\u00a0© 2014\u00a0» en pied de page. Il comptait onze pages, dont une au titre mal affiché\u202f; rien n'y réglait l'affichage sur téléphone, et aucune donnée structurée ne décrivait la patinoire aux moteurs de recherche (horaires, adresse). Son adresse web porte le nom Music Dance Roller, alors que l'enseigne est Au Taquet.",
      "Le cahier des charges\u00a0: des textes et des images que le gérant modifie lui-même, avec un aperçu visuel et sans développeur\u202f; un hébergement gratuit sur Vercel\u202f; un site rapide et bien référencé.",
    ],
    decisions: [
      {
        title: "Un seul site, avec une administration en français",
        body: "Chaque page est décrite par des champs nommés («\u00a0Photo du bandeau\u00a0», «\u00a0Accroche\u00a0», «\u00a0Note sous les tarifs\u00a0») plutôt que par un éditeur de pages libre, jugé trop lourd pour un utilisateur non technique.",
        details: [
          "Payload CMS 3 est intégré à l'application Next.js\u00a0: un seul déploiement, administration sur /admin.",
          "Alternatives écartées à l'étude, sans essai\u00a0: Astro + Keystatic (chaque sauvegarde déclenche un commit et un build avant de voir le résultat), Next + Sanity (un studio de plus à héberger, surdimensionné pour un site de cette taille), Laravel (pas d'hébergement gratuit adapté ici\u202f; un démarrage à froid pénaliserait le référencement).",
          "Modèle de contenu\u00a0: 9 globals (sept pages, «\u00a0Infos pratiques\u00a0» et «\u00a0Couleurs\u00a0») et 6 collections (cours, actualités, galerie de photos, médias, visites, utilisateurs).",
        ],
      },
      {
        title: "Un aperçu en direct, branché sur six pages et les actualités",
        body: "Le principe\u00a0: modifier un texte d'un côté et voir la page changer de l'autre, avant d'enregistrer.",
        details: [
          "Trois tailles d'aperçu dans l'admin\u00a0: 390×844, 820×1180 et 1440×900. livePreview.url est défini sur les 9 globals et sur la collection actualités.",
          "Sur les pages branchées, un Server Component charge les données par l'API locale de Payload et les passe à un Client Component. Hook maison useLiveDoc, bâti sur isLivePreviewEvent, mergeData et ready de @payloadcms/live-preview 3.88.0.",
          "Non branchés\u00a0: liste des actualités, galerie, collection cours. Mentions légales a une URL d'aperçu mais reste un Server Component sans useLiveDoc.",
        ],
      },
      {
        title: "Des pages préparées à l'avance, mises à jour à l'enregistrement",
        body: "Un visiteur reçoit une page déjà construite. Enregistrer un contenu reconstruit les pages concernées. Sans modification, chaque page se reconstruit au plus une fois toutes les 24\u00a0heures.",
        details: [
          "Chaque page publique\u00a0: dynamic = 'force-static' et revalidate = 86400. Hooks afterChange (revalidatePath) sur les 9 globals et sur 3 collections (cours, actualités, galerie), avec afterDelete\u202f; aucun hook sur médias, utilisateurs ni visites.",
          "Le build enchaîne payload migrate puis next build (push: false). Deux migrations versionnées\u202f; celle du 6 septembre est appliquée à la base en ligne.",
          "Images servies en AVIF, polices chargées par next/font.",
        ],
      },
      {
        title: "Répondre d'abord\u00a0: ouvert, combien, où, qui appeler",
        body: "Le haut de l'accueil indique si la patinoire est ouverte («\u00a0Ouvert jusqu'à 19h\u00a0», «\u00a0Ouvre samedi à 14h\u00a0»), puis donne le tarif, l'adresse et un bouton pour appeler. Le planning de la semaine se construit à partir des cours et des horaires de patinage libre.",
        details: [
          "Calcul côté client (lib/hours.ts, composant OpeningState), fuseau Europe/Paris, mise à jour toutes les 60\u00a0s\u202f; avant l'hydratation, le texte reste «\u00a0Ouvert au public le week-end\u00a0».",
          "L'annonce du moment (champ de infos-pratiques) remplace l'état d'ouverture. Limite\u00a0: vacances scolaires et séances privées du mercredi sont du texte libre, pas de l'état calculé.",
          "Le planning (Planning.tsx) fusionne les horaires de «\u00a0Patinage libre\u00a0» et les créneaux de la collection cours\u202f; il apparaît sur l'accueil et sur la page cours.",
        ],
      },
      {
        title: "Un monde visuel à lui\u00a0: la boule à facettes",
        body: "Des tuiles à angles vifs sur fond sombre, trois couleurs d'accent, et une boule à facettes qui tourne, y compris quand le visiteur fait défiler la page. Elle s'arrête pour les personnes qui ont demandé moins d'animations.",
        details: [
          "Canvas 2D sans bibliothèque (lib/ball.ts)\u00a0: 32 rangées de 84 facettes au plus. Une deuxième surface canvas, LightField, étale les reflets en mix-blend-mode: screen.",
          "Une boule sur l'accueil, la page 404 et sept pages à bandeau (patinoire, cours, anniversaires, accès, contact, actualités, galerie), aucune sur les mentions légales. L'angle est publié dans la variable CSS --a sur l'accueil seulement\u202f; l'animation se fige sous prefers-reduced-motion.",
          "Le dépôt contient un fichier DESIGN.md pour le système visuel.",
        ],
      },
      {
        title: "Préparer le référencement et les anciennes adresses",
        body: "Les titres de page reprennent les termes visés\u00a0: «\u00a0Music Dance Roller\u00a0», «\u00a0patinoire roller\u00a0», «\u00a0La Rochelle\u00a0». Des informations lisibles par les moteurs de recherche décrivent la patinoire (adresse, horaires, téléphone). Les anciennes adresses du site redirigent vers les nouvelles pages.",
        details: [
          "Un bloc JSON-LD par page, dans le layout\u00a0: une entité de types SportsActivityLocation et LocalBusiness avec adresse, géolocalisation, téléphone, openingHours et sameAs (Facebook, Instagram). NewsArticle et BreadcrumbList n'existent que sur le détail d'une actualité (aucun article en ligne).",
          "redirects.ts\u00a0: 11 entrées, permanent: true, donc code 308\u202f; vérifié par curl -I sur musicdanceroller.com (11 réponses 308).",
        ],
      },
      {
        title: "Une reprise du contenu et un guide de mise en ligne",
        body: "Le contenu de l'ancien site est repris automatiquement dans l'administration\u00a0: textes, tarifs de 2025, horaires, cours et photos. Un guide décrit la mise en ligne pas à pas. Le contact passe par le téléphone, l'e-mail, Facebook et Instagram.",
        details: [
          "Seed\u00a0: 28 médias (26 JPEG, dont le logo, et 2 PDF) et 18 photos de galerie, envoyés vers Vercel Blob. Le contenu vient de l'ancien site d'après PRODUCT.md.",
          "Rejouer le seed réécrit les textes de tous les globals et écraserait des modifications faites dans l'admin (README).",
        ],
      },
    ],
    figures: [
      { value: "9", label: "pages publiques, plus un modèle pour les articles d'actualité" },
      { value: "6", label: "pages dont texte, images et SEO se modifient dans l'administration" },
      { value: "9", label: "globals Payload\u00a0: sept pages, infos pratiques et couleurs" },
      { value: "6", label: "collections\u00a0: cours, actualités, galerie, médias, visites, comptes" },
      { value: "11", label: "redirections permanentes (code 308) des anciennes adresses PHP" },
    ],
    outcomes: [
      "Le gérant peut changer un tarif ou un cours sans passer par un développeur.",
      "Un site qui s'affiche aussi sur téléphone, avec des images dans un format léger.",
      "Le nouveau site a repris le domaine d'origine, et ses anciennes adresses mènent aux nouvelles pages.",
    ],
    learned:
      "Pour un gérant sans profil technique, des champs nommés en français et un aperçu en direct valent mieux que la liberté de composer ses pages. Côté base de données, la mise à jour directe du schéma bloquait la construction du site sur une question interactive\u00a0: les changements de structure sont désormais préparés en local, en migrations versionnées.",
    cover: {
      desktop: {
        src: "/captures/taquet-accueil-desktop.webp",
        alt: "Page d'accueil du site Au Taquet sur ordinateur\u00a0: titre «\u00a0Music Dance Roller\u00a0», boule à facettes rose, grise et bleu ciel, puis quatre tuiles\u00a0: ouverture, tarif d'entrée, adresse et téléphone.",
        width: 1440,
        height: 900,
      },
      mobile: {
        src: "/captures/taquet-accueil-mobile.webp",
        alt: "Page d'accueil du site Au Taquet sur téléphone\u00a0: titre «\u00a0Music Dance Roller\u00a0», puis quatre tuiles\u00a0: ouverture, tarif d'entrée, adresse et numéro à appeler.",
        width: 390,
        height: 844,
      },
    },
    gallery: [
      {
        src: "/captures/taquet-cours-desktop.webp",
        alt: "Page des cours\u00a0: titre «\u00a0Cours de roller et de danse\u00a0», mention «\u00a0Saison 2025 / 2026\u00a0» et début du planning de la semaine, en colonnes de tuiles du lundi au dimanche (roller, zumba, salsa, K-pop, roller dance, patinage libre).",
        width: 1440,
        height: 900,
        caption: "La page des cours, avec le planning de la semaine jour par jour.",
      },
      {
        src: "/captures/taquet-anniversaires-desktop.webp",
        alt: "Page anniversaires\u00a0: titre «\u00a0Fêter un anniversaire à la patinoire\u00a0», bloc rose pour réserver une table par téléphone, et début des formules en tuiles colorées (après-midi, après-midi avec rollers, samedi soir, samedi soir avec rollers).",
        width: 1440,
        height: 900,
        caption: "Les formules d'anniversaire, en tuiles colorées, avec le numéro pour réserver.",
      },
      {
        src: "/captures/taquet-patinoire-desktop.webp",
        alt: "Page de présentation de la patinoire\u00a0: titre «\u00a0La patinoire roller d'Aytré, aux portes de La Rochelle\u00a0», texte de présentation, surfaces et année d'ouverture, début des horaires et photo de la salle.",
        width: 1440,
        height: 900,
        caption: "La présentation de la patinoire\u00a0: surfaces, ouverture et début des horaires.",
      },
      {
        src: "/captures/taquet-accueil-mobile.webp",
        alt: "Accueil du site Au Taquet sur un écran de téléphone\u00a0: en-tête avec les boutons «\u00a0Appeler\u00a0» et «\u00a0Menu\u00a0», titre «\u00a0Music Dance Roller\u00a0», puis les tuiles ouverture, tarif d'entrée, adresse et appel.",
        width: 390,
        height: 844,
        caption: "L'accueil sur téléphone\u00a0: ouverture, tarif, adresse et bouton d'appel.",
      },
    ],
  },
  {
    slug: "coquelicot",
    world: "coquelicot",
    name: "Café Coquelicot",
    kind: "Boutique en ligne d'une fleuriste",
    tagline: "Boutique en ligne et back-office d'une fleuriste\u00a0: paiement par carte, livraison en point relais ou à domicile, suivi des commandes.",
    place: "La Rochelle",
    town: "La Rochelle",
    lonLat: [-1.151, 46.16],
    year: "2026",
    status: "En ligne",
    liveUrl: "https://www.cafe-coquelicot.fr/",
    client: "Café Coquelicot, fleuriste\u00a0: atelier-boutique de fleurs fraîches et séchées",
    role: "Conception, développement, tests, intégration du paiement et de la livraison",
    stack: ["Next.js 16", "Supabase, PostgreSQL et Drizzle", "Stripe Checkout", "Mondial Relay", "Vitest et Playwright", "TypeScript"],
    deliverables: [
      "Vitrine et catalogue, avec choix de taille et de coloris",
      "Commande et paiement par carte (Stripe), livraison en point relais ou à domicile",
      "Back-office\u00a0: produits, suivi des commandes, tableau de bord, contenu des pages",
      "Jeux de tests automatiques, unitaires et dans un navigateur",
    ],
    teaser:
      "Un catalogue de fleurs fraîches et séchées avec paiement par carte, et un back-office pour préparer les commandes.",
    summary:
      "Le prix est recalculé côté serveur à chaque commande, le paiement est confirmé par Stripe, et la préparation se suit case par case.",
    keyFigures: [
      { value: "500", label: "tests unitaires (Vitest)" },
      { value: "47", label: "tests de parcours dans un navigateur" },
      { value: "4", label: "événements Stripe suivis par le webhook" },
    ],
    context: [
      "La boutique en ligne d'un atelier de fleurs fraîches et séchées\u00a0: bouquets, compositions et vases, et des prestations pour les mariages, les événements et les entreprises. Le cahier des charges\u00a0: une vitrine qui donne envie, un paiement fiable, une livraison simple, et un back-office pour préparer les commandes au quotidien.",
      "Le projet s'étale du 10 juin au 24 septembre 2026\u00a0: première version de la boutique le 11 juin, livraison en point relais le 19 juin\u202f; en septembre, livraison à domicile, éditeur de contenu, e-mails de commande et pages légales.",
    ],
    decisions: [
      {
        title: "Un univers d'atelier plutôt qu'un gabarit de boutique",
        body: "Palette lin et bordeaux, illustrations dessinées au trait, grain de papier sur la page\u00a0: la boutique a l'allure d'un atelier de fleuriste.",
      },
      {
        title: "Le prix vient de la base de données, pas du panier",
        body: "À chaque paiement, le serveur refait le calcul à partir des produits enregistrés\u00a0: le montant affiché dans le navigateur ne compte pas. La commande passe de «\u00a0en attente\u00a0» à «\u00a0payée\u00a0» quand Stripe le confirme.",
        details: [
          "Le navigateur n'envoie que slug, sizeId, colorId et qty\u202f; les produits actifs sont relus en base, les frais de livraison et de carte recalculés (lib/orders.ts) et les line_items Stripe construits sur priceCentsSnapshot. Le panier vit en localStorage (coquelicot.cart.v1).",
          "Webhook\u00a0: en-tête stripe-signature obligatoire, constructEventAsync, 400 si invalide, 500 si le secret manque. Quatre événements\u00a0: checkout.session.completed et async_payment_succeeded (commande payée si payment_status vaut paid), expired et async_payment_failed (commande annulée).",
          "La page de confirmation refait le marquage de façon idempotente (UPDATE … WHERE status = 'pending' RETURNING)\u00a0: un second passage ne rejoue ni l'étiquette ni les e-mails.",
          "Le webhook est testé en unitaire sur des charges fabriquées et signées avec generateTestHeaderString (8 cas). En parcours de navigateur, Stripe ne peut pas joindre localhost\u00a0: c'est la page de confirmation qui marque la commande payée.",
        ],
      },
      {
        title: "Un back-office centré sur la préparation des commandes",
        body: "Les commandes payées arrivent dans un tableau de suivi à quatre colonnes\u00a0: en attente, en cours de traitement, à expédier, terminée. Chaque article a sa case à cocher\u00a0: deux bouquets, deux cases. Un tableau de bord additionne les ventes.",
        details: [
          "Kanban\u00a0: colonnes En attente, En cours de traitement, À expédier, Terminée (lib/prep-status.ts), avec bascule vers un tableau. Une carte terminée quitte le tableau après 48\u00a0h\u202f; la commande reste en base.",
          "Une case par unité (order_items.prepared_qty). Statut dérivé\u00a0: aucune unité préparée donne «\u00a0en attente\u00a0», une partie «\u00a0en cours de traitement\u00a0», toutes «\u00a0à expédier\u00a0».",
          "Tableau de bord calculé en SQL (lib/stats.ts)\u00a0: chiffre d'affaires, nombre de commandes, panier moyen et articles vendus\u202f; courbe sur 30 jours glissants, 5 meilleurs produits, 5 dernières commandes.",
          "Produits\u00a0: tailles (libellé et prix) et coloris (cosmétiques), copiés dans la commande\u202f; galerie de photos par produit, chaque photo pouvant être rattachée à un coloris. Au jeu d'essai, seuls deux produits (solana, lagune) ont des variantes.",
        ],
      },
      {
        title: "Livraison en point relais ou à domicile",
        body: "Au moment de commander, le client choisit un point relais Mondial Relay ou la livraison à domicile par Colissimo, en France uniquement. Le code envoie la demande d'expédition à Mondial Relay dès que le paiement est confirmé. Les deux tarifs se règlent dans les paramètres de la boutique.",
        details: [
          "Mondial Relay\u00a0: widget officiel dans le checkout\u202f; expédition créée par POST /api/shipment en XML (lib/mondial-relay/client.ts), idempotente, déclenchée par le webhook et par la page de confirmation, avec un bouton de secours dans l'admin.",
          "Colissimo à domicile depuis le 19 septembre 2026\u00a0: étiquette faite à la main, numéro de suivi saisi dans l'admin, aucune API Colissimo\u202f; préfixes 97 et 98 refusés, Corse acceptée.",
          "Tarifs par défaut du code\u00a0: 4,90\u00a0€ (Mondial Relay) et 7,90\u00a0€ (Colissimo), modifiables dans /admin/parametres\u202f; 2,00\u00a0€ pour la carte manuscrite. Périmètre écrit dans une spec avant le code (19 juin pour Mondial Relay, 19 septembre pour Colissimo).",
        ],
      },
      {
        title: "Une vitrine qui démarre sans rien configurer",
        body: "L'application crée elle-même sa base de données sur le poste, la met à jour et remplit le catalogue\u00a0: la vitrine se parcourt tout de suite. L'administration et le paiement demandent en plus quelques réglages.",
        details: [
          "PGlite (dossier .data/pglite par défaut) quand DATABASE_URL est absent\u202f; migration et seedIfEmpty au démarrage\u202f; compte admin créé si ADMIN_EMAIL est défini (lib/db/client.ts). Le code prévoit Supabase en production, par le pooler transactionnel (prepare: false).",
          "Réglages requis pour l'administration et le paiement\u00a0: un secret de session, un compte administrateur et une clé Stripe.",
          "Drizzle\u00a0: 16 migrations versionnées (0000 à 0015) et 10 tables, lancées à la main avec npm run db:migrate\u202f; le build ne migre pas.",
          "Les tests unitaires utilisent PGlite en mémoire\u202f; les tests de parcours, une base dédiée vidée avant chaque série (.data/pglite-e2e).",
        ],
      },
      {
        title: "Des tests écrits jusqu'au paiement",
        body: "Le projet contient 500 tests unitaires (panier, commandes, statistiques, confirmation de paiement, connexion, e-mails) et 47 tests de parcours dans un navigateur, dont deux qui vont jusqu'au paiement avec le mode test de Stripe.",
        details: [
          "Parcours jusqu'au paiement\u00a0: 05-checkout et 12-checkout-colissimo, page Stripe hébergée et carte de test 4242, réseau et clés Stripe de test requis. Vitest tourne sur PGlite en mémoire\u202f; Playwright, avec un seul worker, sur le build de production (port 3105).",
        ],
      },
      {
        title: "Sécurité et vie privée",
        body: "Les pages d'administration ne s'ouvrent qu'après connexion. Les mots de passe ne sont pas stockés en clair, et une connexion est annulée quand le mot de passe change. Le bandeau de mesure d'audience peut être refusé.",
        details: [
          "Session JWT (jose, HS256, 7 jours) dans un cookie httpOnly, secure en production, sameSite lax. Mots de passe hachés avec bcrypt, avec un hash factice constant contre l'énumération de comptes. Session nulle si passwordChangedAt est postérieur à iat.",
          "Garde de /admin dans proxy.ts (contrôle optimiste)\u202f; la vérité est verifySession() dans lib/auth/dal.ts, appelée page par page. Plusieurs comptes possibles (table admin_users).",
          "Bandeau\u00a0: Consent Mode v2, tout refusé par défaut, boutons «\u00a0Refuser\u00a0» et «\u00a0Accepter\u00a0» au même niveau, choix en localStorage, réouverture par «\u00a0Gérer les cookies\u00a0». Il n'apparaît que si NEXT_PUBLIC_GA_MEASUREMENT_ID est un vrai identifiant.",
        ],
      },
    ],
    figures: [
      { value: "500", label: "tests unitaires (Vitest), sur une base PostgreSQL en mémoire" },
      { value: "47", label: "tests de parcours (Playwright), joués sur le build de production" },
      { value: "4", label: "colonnes de suivi dans le tableau des commandes" },
      { value: "16", label: "migrations de base de données (Drizzle), pour 10 tables" },
      { value: "4", label: "événements Stripe écoutés par le webhook signé" },
    ],
    outcomes: [
      "Une commande payée par carte arrive directement dans le tableau de préparation, avec son mode de livraison.",
      "Produits, prix, photos et contenu des pages se modifient depuis le back-office, sans développeur.",
      "Un autre développeur peut lancer la vitrine sans base de données à installer.",
    ],
    learned:
      "Sur une boutique, le montant envoyé par le navigateur ne doit jamais faire foi\u00a0: un prix modifié coûte cher. Et un back-office organisé autour du geste de préparation, une case par bouquet, parle plus à une fleuriste qu'un tableau d'administration générique.",
    cover: {
      desktop: {
        src: "/captures/coquelicot-accueil-desktop.webp",
        alt: "Page d'accueil de la boutique sur ordinateur, version du 13 septembre 2026\u00a0: logo «\u00a0coquelicot\u00a0», devanture de boutique dessinée au trait, titre «\u00a0coquelicot\u00a0» avec la mention «\u00a0fleurs fraîches & séchées\u00a0», boutons «\u00a0Voir la boutique\u00a0» et «\u00a0Nos prestations\u00a0».",
        width: 1440,
        height: 900,
      },
      mobile: {
        src: "/captures/coquelicot-accueil-mobile.webp",
        alt: "Page d'accueil de la boutique sur téléphone, version du 13 septembre 2026\u00a0: logo «\u00a0coquelicot\u00a0», devanture dessinée au trait, titre «\u00a0coquelicot\u00a0» et mention «\u00a0fleurs fraîches & séchées\u00a0».",
        width: 390,
        height: 844,
      },
    },
    gallery: [
      {
        src: "/captures/coquelicot-boutique-desktop.webp",
        alt: "Catalogue de la boutique, version du 13 septembre 2026\u00a0: titre «\u00a0la boutique\u00a0», filtres par catégorie (Tout, Bouquets frais, Fleurs séchées, Compositions, Branches & feuillages, Petits formats, Vases) et premières cartes de produits illustrées au trait, avec les badges «\u00a0Saison\u00a0» et «\u00a0Local\u00a0».",
        width: 1440,
        height: 900,
        caption: "Le catalogue et ses filtres par catégorie (capture du 13 septembre).",
      },
      {
        src: "/captures/coquelicot-produit-desktop.webp",
        alt: "Page du bouquet «\u00a0rivage\u00a0»\u00a0: illustration au trait, description «\u00a0Pivoines, eucalyptus, blé, ruban lin.\u00a0», sélecteur de quantité, prix de 48\u00a0€ et bouton «\u00a0Ajouter au panier\u00a0». Ce produit n'a ni taille ni coloris.",
        width: 1440,
        height: 900,
        caption: "Une page produit\u00a0: quantité, prix et ajout au panier (capture du 13 septembre).",
      },
      {
        src: "/captures/coquelicot-accueil-mobile.webp",
        alt: "Accueil de la boutique sur un écran de téléphone, version du 13 septembre 2026\u00a0: logo «\u00a0coquelicot\u00a0», devanture dessinée au trait, titre et mention «\u00a0fleurs fraîches & séchées\u00a0».",
        width: 390,
        height: 844,
        caption: "L'accueil sur téléphone (capture du 13 septembre).",
      },
    ],
  },
  {
    slug: "opaza-crawler",
    world: "opaza",
    name: "Opaza Crawler",
    kind: "Outil d'audit SEO, projet personnel",
    tagline: "Un outil qui parcourt un site page par page, repère ce qui gêne son référencement et dit par quoi commencer. Les résultats restent sur l'ordinateur.",
    place: "Projet personnel",
    year: "2026",
    status: "En développement",
    client: "Projet personnel, sous la marque Opaza Studio. Pensé pour les agences et les consultants SEO",
    role: "Conception du produit, choix techniques, développement assisté par IA, tests",
    stack: ["Node.js 22", "SQLite", "JavaScript sans framework", "Server-Sent Events", "Playwright (en option)"],
    deliverables: [
      "Moteur d'exploration : file d'attente, débit adapté à chaque serveur, reprise après interruption",
      "Analyse : liens cassés, titres en double, redirections en chaîne, pages orphelines, images trop lourdes",
      "Interface locale : suivi en direct, tableau filtrable, détail par page, graphe des liens",
      "Comparaison de deux versions d'un site, exports CSV et Excel, rapport d'audit HTML ou PDF",
      "Ligne de commande, utilisable avant une mise en production",
    ],
    teaser:
      "Il parcourt un site, repère ce qui gêne son référencement et classe les corrections. Tout reste sur la machine.",
    summary:
      "On colle une adresse. L'outil visite le site, relève les erreurs et affiche les cinq corrections à faire en premier.",
    keyFigures: [
      { value: "458", label: "tests automatisés" },
      { value: "79", label: "types de problèmes reconnus" },
      { value: "2", label: "dépendances obligatoires" },
    ],
    context: [
      "Pour auditer un site, une agence peut s'appuyer sur un service en ligne, qui reçoit alors les adresses et les défauts du site de son client. Pour une préproduction protégée ou un projet confidentiel, c'est gênant. Les logiciels à installer règlent ce point, mais leurs écrans très denses demandent de l'habitude.",
      "Le cahier des charges que je me suis fixé : ne rien envoyer à un tiers, rester lisible, et répondre à une question simple, « par quoi je commence ? ». Le premier commit date du 11 juillet 2026. Le moteur a été accéléré fin juillet, puis éprouvé sur les 200 000 adresses d'un site d'essai local.",
    ],
    decisions: [
      {
        title: "Un fichier par audit, sur la machine",
        body: "Chaque audit est un fichier que l'on garde, copie ou supprime. Il n'y a ni compte à créer, ni serveur distant. Pendant un audit, l'outil ne contacte que le site visité et les ressources que ce site utilise.",
        details: [
          "Une base SQLite par crawl, en mode WAL, avec le module node:sqlite fourni par Node : 9 tables, aucun binaire natif à compiler.",
          "Le serveur écoute sur 127.0.0.1. Comme une page ouverte dans le même navigateur peut tout de même l'atteindre, l'API exige un hôte local (contre le DNS rebinding) et refuse les écritures dont l'en-tête Origin vient d'un autre site.",
          "Les licences sont des clés signées en ed25519, vérifiées hors ligne, sans serveur d'activation.",
        ],
      },
      {
        title: "Aller vite sans gêner le site visité",
        body: "L'outil démarre doucement, accélère tant que le serveur répond bien, et divise sa vitesse par deux dès qu'il refuse une demande ou renvoie une erreur. Un site et son hébergeur d'images ont chacun leur propre rythme.",
        details: [
          "Débit par hôte sur le principe AIMD : départ à 5 requêtes par seconde, +1 toutes les 10 réussites, plafond à 20, division par deux sur une réponse 429, une 5xx ou une erreur réseau. Retry-After est respecté, avec une pause bornée à 60 s.",
          "Sur le banc d'essai avec images hébergées ailleurs (201 adresses), la durée passe de 40,1 s à 19,1 s.",
          "Face à un serveur qui bloque au-delà de 12 requêtes par seconde, un seul refus sur 101 adresses.",
          "robots.txt est respecté par défaut. La directive Crawl-delay n'est pas encore lue.",
        ],
      },
      {
        title: "Mesurer avant d'optimiser",
        body: "Le plan de départ visait la lecture du HTML. Le profilage a montré autre chose : un tiers du temps de calcul partait dans la détection des pages qui se ressemblent. C'est donc elle qui a été réécrite en premier.",
        details: [
          "SimHash pesait 32,1 % du CPU, l'analyseur HTML 5,4 %. Le calcul est passé de BigInt à des entiers de 32 bits, avec un test qui garantit des empreintes identiques à l'ancienne version.",
          "Les écritures d'une page tiennent dans une seule transaction, au lieu d'environ 70 validations pour une page de 60 liens.",
          "L'analyse des pages part dans des worker_threads, avec un repli dans le thread principal s'ils ne sont pas disponibles.",
          "Sur le scénario le plus lourd en écritures, le débit passe de 110 à 333 adresses par seconde. C'est un banc d'essai local : sur un vrai site, c'est le réseau qui limite.",
        ],
      },
      {
        title: "Dire par quoi commencer",
        body: "Un audit sort vite des milliers de lignes. L'écran de résultats s'ouvre sur cinq actions, les plus graves d'abord. Chacune explique le problème et la correction en français courant.",
        details: [
          "79 types de problèmes, chacun avec une gravité, une explication et une correction.",
          "Tri par gravité, puis par quantité de travail. Un lien cassé dans le menu compte pour une correction, même s'il apparaît sur toutes les pages.",
          "La gravité est écrite ou signalée par une forme, jamais par la seule couleur.",
        ],
      },
      {
        title: "Avouer ce qui n'a pas été vérifié",
        body: "Un audit incomplet qui a l'air complet est pire qu'une erreur. Quand un serveur refuse des pages ou qu'un contrôle atteint sa limite, l'outil l'affiche à l'écran et l'écrit dans le rapport.",
        details: [
          "Une réponse 429 ou 503 est retentée une fois, en fin de file. Une 500 ne l'est pas : c'est un défaut du site, il doit apparaître dans l'audit.",
          "Les adresses jamais récupérées sont comptées et signalées dans un bloc « Couverture partielle ».",
          "Les analyses plafonnées, comme la comparaison des pages entre elles, déclarent leur plafond dès qu'il est dépassé.",
        ],
      },
      {
        title: "Repérer ce qu'une mise en ligne a cassé",
        body: "L'outil compare deux audits, par exemple la préproduction et le site en ligne. Il liste les pages disparues, cassées ou modifiées, et peut bloquer un déploiement.",
        details: [
          "Les pages sont rapprochées par leur chemin, donc les noms de domaine peuvent différer.",
          "L'option --fail-on-regression renvoie un code d'erreur si des pages ont disparu ou cassé, ou si le nombre d'erreurs graves augmente.",
          "Pour une refonte qui change les adresses, un mode dédié déduit la règle de déplacement de chaque dossier et met en avant les exceptions.",
        ],
      },
      {
        title: "Peu de dépendances",
        body: "L'outil s'appuie d'abord sur ce que Node sait déjà faire : base de données, serveur, tests. Moins de paquets, c'est moins de mises à jour à suivre et moins de code tiers à surveiller.",
        details: [
          "Deux dépendances obligatoires : cheerio pour lire le HTML et robots-parser. Playwright est optionnel, pour les sites qui s'affichent en JavaScript et pour l'export PDF.",
          "L'interface n'utilise aucun framework et ne demande pas d'étape de build. La progression arrive en direct par Server-Sent Events.",
          "Les tests utilisent node:test, et comprennent un crawl complet d'un site d'essai local.",
        ],
      },
    ],
    figures: [
      { value: "458", label: "tests automatisés (node:test)" },
      { value: "79", label: "types de problèmes reconnus, chacun avec sa correction" },
      { value: "2", label: "dépendances obligatoires : cheerio et robots-parser" },
      { value: "200\u00a0001", label: "adresses parcourues en 2 min 47 s sur un site d'essai local, avec un pic de 709 Mo de mémoire" },
      { value: "59\u00a0s", label: "pour 1 000 adresses sur un site de démonstration en ligne, réglages par défaut" },
    ],
    figuresNote: "Comptés dans le code du projet et mesurés sur son banc d'essai.",
    outcomes: [
      "Un audit se lance en collant une adresse et s'ouvre sur les corrections à faire en premier.",
      "Un crawl interrompu reprend là où il s'était arrêté.",
      "Une mise en ligne qui casse des pages peut être bloquée automatiquement.",
    ],
    learned:
      "Tester à la bonne échelle change tout. L'outil marchait sur mes audits, qui ne dépassaient pas 1 500 adresses. Sur un site d'essai de 200 000 adresses, il a planté pendant l'analyse, après tout le travail de collecte : une fonction recevait trop de valeurs d'un coup. La correction tenait en une boucle. Sans cet essai, c'est un utilisateur qui l'aurait découvert, au pire moment.",
    cover: {
      desktop: {
        src: "/captures/opaza-resultats-desktop.webp",
        alt: "Écran de résultats d'Opaza pour le site de démonstration books.toscrape.com : score de santé de 61 sur 100, bande « Par où commencer » avec cinq actions, puis tableau des pages avec leur statut et leur titre.",
        width: 1440,
        height: 900,
      },
    },
    gallery: [
      {
        src: "/captures/opaza-probleme-desktop.webp",
        alt: "Problème « Titre dupliqué » ouvert dans Opaza : explication, ligne « À faire » avec la correction, puis liste des 31 pages concernées.",
        width: 1440,
        height: 900,
        caption: "Chaque problème est expliqué, avec la correction à faire.",
      },
      {
        src: "/captures/opaza-crawl-desktop.webp",
        alt: "Écran « Crawl en cours » : 301 adresses visitées, 695 en file, aucune erreur, 24 secondes écoulées, 12,5 adresses par seconde, et la liste des dernières pages visitées.",
        width: 1440,
        height: 900,
        caption: "Le suivi en direct : pages visitées, file d'attente et débit.",
      },
      {
        src: "/captures/opaza-graphe-desktop.webp",
        alt: "Graphe des 250 pages les plus liées du site : une page centrale est survolée et ses liens vers les autres pages sont mis en évidence.",
        width: 1440,
        height: 900,
        caption: "Les liens entre les pages. Au survol, les voisines d'une page s'allument.",
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function nextCaseStudy(slug: string) {
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug);
  return CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
}
