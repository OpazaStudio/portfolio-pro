import { Shell, type NavLink } from "@/components/ui/Shell";
import { Hero } from "@/components/home/Hero";
import { CaseStudies } from "@/components/home/CaseStudies";
import { Experience } from "@/components/home/Experience";
import { Method } from "@/components/home/Method";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { PROFILE } from "@/lib/content/profile";
import { SITE } from "@/lib/site";

const ROUTE = ["accueil", "etudes-de-cas", "experience", "methode", "qui-je-suis", "contact", "port"];

const NAV: NavLink[] = [
  { href: "#etudes-de-cas", label: "Études de cas", short: "Études" },
  { href: "#experience", label: "Expérience", wide: true },
  { href: "#qui-je-suis", label: "Qui je suis", wide: true },
  { href: "#contact", label: "Contact", wide: true },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    email: `mailto:${SITE.email}`,
    url: SITE.url,
    address: { "@type": "PostalAddress", addressLocality: "La Rochelle", addressCountry: "FR" },
    sameAs: [SITE.linkedin, SITE.github],
    knowsAbout: ["Laravel", "Next.js", "React Native", "PostgreSQL", "TypeScript"],
  };
  return (
    <Shell world="chart" route={ROUTE} nav={NAV} footerLinks={false} home>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <CaseStudies />
      <Experience />
      <Method />
      <About />
      <Contact />
    </Shell>
  );
}
