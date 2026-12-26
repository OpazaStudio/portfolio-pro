export const SITE = {
  name: "Ethan Huot",
  title: "Ethan Huot\u00a0· Développeur full-stack à La Rochelle",
  description:
    "Développeur full-stack à La Rochelle, trois ans sur des plateformes web pour des fédérations sportives internationales. Trois études de cas détaillées. Ouvert à un CDI, disponible en freelance.",
  ogLine: "Trois ans sur des plateformes web pour des fédérations sportives internationales, et trois études de cas détaillées.",
  url: "https://www.opaza.fr",
  email: "contact@opaza.fr",
  cvHref: "/cv-ethan-huot.pdf",
  github: "https://github.com/Opaza-studio",
  linkedin: "https://www.linkedin.com/in/ethan-huot-opaza-studio/",
  locale: "fr_FR",
};

export function mailto(subject?: string) {
  return subject
    ? `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${SITE.email}`;
}
