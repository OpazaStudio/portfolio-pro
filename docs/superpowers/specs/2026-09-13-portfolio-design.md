# Portfolio professionnel d'Ethan Huot (spec de conception)

Date : 2026-09-13. Auteur : Claude, en autonomie (Ethan a demandé une autonomie totale ; toutes les décisions ci-dessous sont prises sans validation et sont donc révisables).

## 1. Objectif

Un portfolio en français qui sert d'abord à décrocher des entretiens pour un CDI de développeur full-stack, puis à générer des demandes de clients freelance (marque Opaza Studio). Deux études de cas réelles au lancement : Au Taquet · Music Dance Roller (patinoire roller, Aytré) et Coquelicot (fleuriste, La Rochelle).

## 2. Ce que le site doit prouver

- Ethan livre des produits complets : conception, design system, code, base de données, paiement ou CMS, SEO, tests, déploiement, back-office tenable par un non-technicien.
- Trois ans d'expérience dont des plateformes à fort trafic pour des fédérations sportives internationales (3Codes), en texte seulement : aucune capture ni métrique n'appartient à Ethan.
- Rien d'inventé : pas de témoignage, pas de chiffres de trafic, pas de mention « en ligne » tant qu'une URL publique n'est pas confirmée.

## 3. Stack (déléguée par Ethan)

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4 (utilisé pour la base ; le système visuel est en CSS maison dans `app/globals.css`), pages statiques, déploiement Vercel. Polices Google auto-hébergées au build par `next/font` : Archivo (axe de chasse `wdth`) et Courier Prime. Aucune autre dépendance.

Alternatives écartées : Astro (Ethan ne le pratique pas, le portfolio doit montrer sa stack), un CMS (contenu de deux études de cas, tenable dans des fichiers TypeScript typés), une version anglaise (hors périmètre au lancement, cible CDI en France).

## 4. Structure

| Route | Contenu |
|---|---|
| `/` | Carte (hero), Deux plans de port (les deux études de cas), Amers (3Codes et fédérations), Deux routes (CDI / freelance), Comment je travaille, Qui je suis (photo, parcours, formation, langues, stack), Contact |
| `/etudes-de-cas/au-taquet` | Cartouche (client, rôle, année, stack, livrables), couverture desktop + mobile, Le point de départ, Le cap (7 décisions, détails techniques repliés), Sondes (chiffres vérifiables), Planches (captures), Ce que ça change, Plan suivant |
| `/etudes-de-cas/coquelicot` | Même gabarit, aux couleurs du projet |
| 404, `sitemap.xml`, `robots.txt`, `opengraph-image`, `icon.svg` | Générés |

Le contenu vit dans `lib/content/profile.ts` (profil, parcours, méthode, portes CDI / freelance, contact) et `lib/content/case-studies.ts` (études de cas). Les réglages globaux (URL, e-mail, CV, réseaux) dans `lib/site.ts`.

## 5. Direction visuelle (skill impeccable, mode Experience)

Direction assignée par le tirage `concept-seed` (seed `ebd9a550`, candidat 5 sur 7 de ma liste ordonnée) : **la carte marine du Pertuis d'Antioche**. Contrat de direction complet, challengers pesés et raises dans `.impeccable/surfaces/app-page-tsx.md`.

- Le premier écran est une carte : côte de Ré à Oléron tracée depuis les contours administratifs réels (france-geojson, département 17 et 85, projetés, découpés et simplifiés par `scratch/geo.mjs`, résultat dans `lib/chart-data.ts`), terre chamois, tintes d'isobathes bleues, sondes indicatives, noms de lieux, rose des vents, cadre gradué en minutes autour de la page. Les deux projets sont deux feux magenta posés à Aytré et La Rochelle, là où ils sont vraiment.
- Chaque étude de cas est un « plan de port » : même structure, jetons re-dérivés par un seul attribut `data-world` (Au Taquet : chrome sombre, fuchsia, aqua, mandarine ; Coquelicot : lin, bourgogne, grain papier, boutons en pilule).
- Moment signature : une route au crayon magenta se dessine avec le défilement le long de la marge, un point de route par section ; le cadre annonce le cap actuel et le suivant ; les « feux » (boutons) clignotent deux éclats au survol. Sous `prefers-reduced-motion`, la route est tracée d'emblée et rien ne clignote.
- Typographie : Archivo (condensé pour les sondes, étendu et espacé pour les titres en capitales), Courier Prime réservé aux avis et aux coordonnées.

## 6. Contenu et vérité

- Faits de profil issus du CV `public/cv-ethan-huot.pdf` et de l'ancien portfolio (`/Users/ethanhuot/Desktop/portfolio`).
- Faits techniques issus des dépôts des deux projets (README, PRODUCT.md, DESIGN.md, specs). Chiffres affichés : pages, collections, redirections, tests, colonnes du kanban, tels que comptés dans le code.
- Captures : prises en local sur les deux projets lancés (Au Taquet sur Postgres Homebrew, Coquelicot sur PGlite), écran 1440 × 900 et 390 × 844, mouvement réduit, bandeau cookies refusé. Aucune capture du back-office Coquelicot : je n'ouvre pas de session avec un mot de passe ; à ajouter par Ethan dans `gallery` du fichier de contenu.

## 7. Décisions à confirmer par Ethan

- Domaine final (le site est prévu pour remplacer `opaza.fr`, `SITE.url` dans `lib/site.ts`).
- Statut chez 3Codes (« depuis avril 2023 », le CV dit « actuellement ») et date de disponibilité.
- URLs publiques des deux sites, pour ajouter des liens « voir le site ».
- Version anglaise éventuelle.

## 8. Vérification

- `npm run typecheck`, `npm run lint`, `npm run build`.
- Captures 1440 et 390 de chaque page dans `.impeccable/review/`, contrôle du débordement horizontal et des erreurs console.
- Détecteur impeccable, revue de finition (sous-agent), DESIGN.md par le documenter.

## 9. État à la livraison (2026-09-13)

- Build de production : neuf routes prérendues statiquement (`/`, deux études de cas, 404, `icon.svg`, `opengraph-image`, `robots.txt`, `sitemap.xml`). Typecheck et lint propres.
- Image Open Graph générée par `app/opengraph-image.tsx` : cartouche sur la vraie côte (Ré, Oléron, les deux feux), Archivo chargée depuis Google Fonts au build, repli sur la police par défaut si le réseau manque.
- Revue de finition impeccable (sous-agent) : passe 1 « fix » (huit correctifs, tous appliqués) ; verdict 1 : six résolus, deux partiels ; deuxième lot (sondes exclues du cartouche et de la marge, espaces insécables avant chaque « · ») ; verdict 2 consigné dans `.impeccable/surfaces/app-page-tsx.md`.
- Provenance : les 13 images livrées (`public/captures/*.webp`, `public/ethan-huot.jpg`) portent leur origine (sidecars `.webp.json`, segment COM du JPEG).
- Serveurs de capture des deux projets déclarés dans `.claude/launch.json` (`capture-coquelicot` forcé en PGlite, `capture-taquet` sur Postgres local) ; captures brutes hors dépôt.
