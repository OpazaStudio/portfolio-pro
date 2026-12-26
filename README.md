# Portfolio · Ethan Huot

Portfolio professionnel d'Ethan Huot, développeur full-stack à La Rochelle : trois études de cas (Au Taquet · Music Dance Roller, Coquelicot, Opaza Crawler), un parcours, deux portes (CDI, freelance) et un contact.

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · pages statiques · Vercel.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run typecheck
npm run lint
```

## Où modifier quoi

| Fichier | Contenu |
|---|---|
| `lib/site.ts` | URL de production, e-mail, lien du CV, GitHub, LinkedIn |
| `lib/content/profile.ts` | Accroche, disponibilité, parcours, formation, langues, stack, méthode, portes CDI / freelance, contact |
| `lib/content/case-studies.ts` | Les études de cas : textes, décisions, chiffres, captures |
| `public/captures/` | Captures des projets (WebP). Le nom des fichiers est référencé dans `case-studies.ts` |
| `public/cv-ethan-huot.pdf`, `public/ethan-huot.jpg` | CV et portrait |
| `app/globals.css` | Jetons de design (monde « carte », mondes `taquet`, `coquelicot` et `opaza`) et composants |
| `lib/chart-data.ts` | Tracé de côte, sondes et lieux de la carte (généré) |

Ajouter une étude de cas : une entrée dans `CASE_STUDIES` (`lib/content/case-studies.ts`), ses captures dans `public/captures/`, et si elle a son propre univers, un bloc `[data-world="…"]` dans `app/globals.css` avec les mêmes jetons que les existants.

## Conception

- Spec : `docs/superpowers/specs/2026-09-13-portfolio-design.md`
- Contexte produit : `PRODUCT.md`
- Direction visuelle et contrat : `.impeccable/surfaces/app-page-tsx.md`
- Design system : `DESIGN.md` (écrit à partir du site construit)

## Déployer sur Vercel

Importer le dépôt (framework Next.js, build par défaut). Renseigner `SITE.url` dans `lib/site.ts` avec le domaine final : il sert aux URL canoniques, au sitemap et aux images Open Graph.
