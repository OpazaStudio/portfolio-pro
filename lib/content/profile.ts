import type { Profile } from "./types";

export const PROFILE: Profile = {
  name: "Ethan Huot",
  role: "Développeur full-stack",
  place: "La Rochelle",
  status: "Ouvert à un CDI\u00a0· disponible en freelance",
  headline:
    "Trois ans chez 3Codes sur des plateformes web pour des fédérations sportives internationales. En freelance, deux sites présentés ci-dessous\u00a0: celui d'une patinoire roller et la boutique en ligne d'une fleuriste.",
  stackLine: "Laravel\u00a0· Next.js\u00a0· React Native / Expo\u00a0· PostgreSQL",
  intro: [
    "Je vis à La Rochelle. Je travaille en freelance sous le nom d'Opaza Studio\u00a0: c'est là que sont nées les trois études de cas de ce site.",
    "Je prends peu de missions à la fois\u00a0: vous n'avez qu'une seule personne à qui parler, et le code reste lisible pour l'équipe qui le reprendra.",
  ],
  experienceTitle: "Trois ans sur des plateformes à fort trafic",
  experienceLead:
    "Chez 3Codes, d'avril 2023 à septembre 2026, chef de projet et développeur full-stack pour des fédérations sportives internationales.",
  experience: [
    {
      org: "IUT de La Rochelle",
      where: "La Rochelle",
      when: "nov. – déc. 2026",
      role: "Enseignant vacataire SEO",
      body: "Conception du cours et de son support, puis 12\u00a0h de cours à deux groupes de deuxième année de BUT Informatique\u00a0: audit, mots-clés, balisage, Core Web Vitals, Search Console, netlinking.",
      refs: [],
    },
    {
      org: "Opaza Studio",
      where: "La Rochelle",
      when: "depuis mars 2026",
      role: "Développeur freelance",
      body: "Le site d'une patinoire roller, la boutique en ligne d'une fleuriste, un outil d'audit SEO et une plateforme pour un jeu de cartes à collectionner, ces deux derniers en cours de développement.",
      refs: [
        { name: "Ignite", note: "Plateforme TCG, en développement" },
        { name: "Café Coquelicot", note: "Boutique en ligne d'une fleuriste" },
        { name: "Au Taquet", note: "Patinoire roller, Aytré" },
        { name: "Opaza Crawler", note: "Outil d'audit SEO, projet personnel" },
      ],
    },
    {
      org: "3Codes",
      where: "Aigrefeuille d'Aunis",
      when: "avr. 2023 – sept. 2026",
      role: "Chef de projet et développeur full-stack",
      body: "",
      refs: [
        { name: "FIM Speedway Grand Prix", note: "Championnat du monde" },
        { name: "FIM Endurance World Championship", note: "Championnat du monde" },
        { name: "UCI Mountain Bike", note: "Fédération internationale" },
      ],
    },
  ],
  otherWork: [
    { name: "Coinhouse", body: "Développement de plusieurs pages et intégration de recommandations SEO, en Next.js." },
    { name: "Huntpower / My Localiz", body: "Développement, mise à jour et maintenance de deux applications React Native." },
    { name: "Weeks-Off", body: "Corrections de fonctionnalités et intégration de recommandations SEO." },
  ],
  education: [
    { title: "Master Dev Full-Stack", org: "Campus Ynov", when: "2024 – oct. 2026" },
    { title: "Diplôme Étudiant Entrepreneur", org: "La Rochelle Université", when: "2023 – 2024" },
    { title: "BUT Informatique", org: "La Rochelle Université", when: "2021 – 2024" },
  ],
  languages: [
    { name: "Français", level: "langue maternelle" },
    { name: "Anglais", level: "niveau professionnel" },
  ],
  skills: [
    { group: "Back-end", items: ["Laravel", "Filament", "WordPress", "Payload CMS", "PostgreSQL", "Drizzle", "Stripe"] },
    { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
    { group: "Mobile", items: ["React Native", "Expo"] },
    { group: "Qualité et mise en ligne", items: ["Vitest", "Playwright", "Vercel", "Migrations de base de données", "SEO"] },
  ],
  methodLead: "Quatre étapes, en commençant par un appel de cadrage.",
  method: [
    {
      title: "On cadre",
      body: "Un appel, puis un document court\u00a0: ce que je fais, ce que je ne fais pas, combien, et quand.",
    },
    {
      title: "On construit par tranches",
      body: "Vous voyez le produit tourner chaque semaine, pas seulement à la fin.",
    },
    {
      title: "On teste et on documente",
      body: "Sur une boutique, je teste d'abord le prix et le paiement. J'écris aussi le mode d'emploi de la mise en ligne.",
    },
    {
      title: "On passe la main",
      body: "Je laisse un code documenté et, selon le projet, une administration en français. Vous restez autonome, avec ou sans moi.",
    },
  ],
  doors: {
    hire: {
      title: "Rejoindre votre équipe",
      body: "Je suis ouvert à un CDI de développeur full-stack ou mobile, en France ou à distance.",
      cta: "Me proposer un poste",
      subject: "Opportunité de poste",
    },
    build: {
      title: "Faire construire votre projet",
      body: "Un site, une boutique en ligne ou une application. Devis et planning sous 48\u00a0h.",
      cta: "Décrire mon projet",
      subject: "Projet à construire",
    },
  },
  contact: {
    line: "Dites-moi ce que vous voulez construire, ou ce que votre équipe recherche.",
    note: "Je réponds sous 24\u00a0h ouvrées. Le premier appel dure 30\u00a0minutes et n'engage à rien.",
  },
};
