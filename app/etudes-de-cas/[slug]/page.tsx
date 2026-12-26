import type { Metadata } from "next";
import Image from "next/image";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { Shell, type NavLink } from "@/components/ui/Shell";
import { Feu } from "@/components/ui/Feu";
import { CasePlate } from "@/components/ui/CasePlate";
import { CASE_STUDIES, getCaseStudy, nextCaseStudy } from "@/lib/content/case-studies";
import { PROFILE } from "@/lib/content/profile";
import { SITE, mailto } from "@/lib/site";
import { fr } from "@/lib/typo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  const title = `${cs.name}${cs.subtitle ? ` (${cs.subtitle})` : ""} : étude de cas`;
  const description = `Étude de cas : ${cs.tagline}`;
  const image = { url: cs.cover.desktop.src, width: cs.cover.desktop.width, height: cs.cover.desktop.height, alt: cs.cover.desktop.alt };
  return {
    title,
    description,
    alternates: { canonical: `/etudes-de-cas/${cs.slug}` },
    openGraph: {
      type: "article",
      locale: SITE.locale,
      siteName: SITE.name,
      title: `${title} · ${SITE.name}`,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${SITE.name}`,
      description,
      images: [image.url],
    },
  };
}

const ROUTE = ["presentation", "point-de-depart", "decisions", "chiffres", "captures", "resultat", "suite"];

function hostOf(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
  const next = nextCaseStudy(cs.slug);
  const nav: NavLink[] = [
    { href: "/", label: "Accueil", types: ["nav-back"] },
    ...CASE_STUDIES.map((c) => ({ href: `/etudes-de-cas/${c.slug}`, label: c.name, wide: true, current: c.slug === cs.slug, types: ["nav-forward"] })),
    { href: "/#contact", label: "Contact", wide: true, types: ["nav-back"] },
  ];

  return (
    <Shell world={cs.world} route={ROUTE} nav={nav}>
      <article>
        <header className="container case-head">
          <div className="case-head__top">
            <div>
              <h1 id="presentation" className="waypoint-heading">
                <span className="name-title">{cs.name}</span>
                {cs.subtitle ? <span className="case-head__sub">{cs.subtitle}</span> : null}
              </h1>
              <p className="label" style={{ marginTop: "1.25rem" }}>
                {["Étude de cas", cs.place, cs.year, cs.status].filter(Boolean).join(" · ")}
              </p>
              <p className="lead" style={{ marginTop: "0.875rem" }}>
                {fr(cs.tagline)}
              </p>
            </div>
            {cs.liveUrl ? (
              <div className="actions">
                <Feu href={cs.liveUrl} icon="out" external>
                  Voir le site
                </Feu>
              </div>
            ) : null}
          </div>
          <dl className="case-meta">
            <div>
              <dt className="label">Pour</dt>
              <dd>{fr(cs.client)}</dd>
            </div>
            <div>
              <dt className="label">Mon rôle</dt>
              <dd>{fr(cs.role)}</dd>
            </div>
            <div>
              <dt className="label">Technologies</dt>
              <dd>{cs.stack.join(", ")}</dd>
            </div>
            {cs.liveUrl ? (
              <div>
                <dt className="label">En ligne</dt>
                <dd>
                  <a className="link" href={cs.liveUrl} target="_blank" rel="noopener noreferrer">
                    {hostOf(cs.liveUrl)}
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </header>

        <div className="container">
          <ViewTransition name={`cover-${cs.slug}`} share="morph" default="none">
            <div className="case-cover">
              <Image src={cs.cover.desktop.src} alt={cs.cover.desktop.alt} width={cs.cover.desktop.width} height={cs.cover.desktop.height} sizes="(min-width: 80rem) 1168px, 100vw" priority />
            </div>
          </ViewTransition>
        </div>

        <section className="container brief" aria-labelledby="en-bref">
          <div className="brief__summary">
            <h2 id="en-bref" className="h3">
              En bref
            </h2>
            <p className="lead">{fr(cs.summary)}</p>
          </div>
          <div className="brief__deliver">
            <h3 className="h3">Ce qui a été réalisé</h3>
            <ul className="bullets">
              {cs.deliverables.map((d) => (
                <li key={d}>{fr(d)}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="container case-body">
          <section className="case-block" aria-labelledby="point-de-depart">
            <div className="case-block__side">
              <h2 id="point-de-depart" className="h2 waypoint-heading">
                Le point de départ
              </h2>
            </div>
            <div className="prose">
              {cs.context.map((p) => (
                <p key={p}>{fr(p)}</p>
              ))}
            </div>
          </section>

          <section className="case-block" aria-labelledby="decisions">
            <div className="case-block__side">
              <h2 id="decisions" className="h2 waypoint-heading">
                Les décisions
              </h2>
              <p className="small">{`${cs.decisions.length} choix, expliqués simplement. Le détail technique s'ouvre d'un clic.`}</p>
            </div>
            <ol className="decisions">
              {cs.decisions.map((d) => (
                <li key={d.title}>
                  <div>
                    <h3 className="h3">{fr(d.title)}</h3>
                    <p>{fr(d.body)}</p>
                    {d.details?.length ? (
                      <details className="details">
                        <summary>Le détail technique</summary>
                        <ul className="bullets">
                          {d.details.map((x) => (
                            <li key={x}>{fr(x)}</li>
                          ))}
                        </ul>
                      </details>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="case-block" aria-labelledby="chiffres">
            <div className="case-block__side">
              <h2 id="chiffres" className="h2 waypoint-heading">
                En chiffres
              </h2>
              <p className="small">{fr(cs.figuresNote ?? "Comptés dans le code du projet.")}</p>
            </div>
            <dl className="facts facts--wide">
              {cs.figures.map((f) => (
                <div key={f.label}>
                  <dt className="num">{f.value}</dt>
                  <dd>{fr(f.label)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="case-block" aria-labelledby="captures">
            <div className="case-block__side">
              <h2 id="captures" className="h2 waypoint-heading">
                Captures d&apos;écran
              </h2>
              <p className="small">Cliquez sur une capture pour l&apos;ouvrir en grand.</p>
            </div>
            <div className="gallery">
              {cs.gallery.map((g) => {
                const portrait = g.height > g.width;
                return (
                  <figure key={g.src} className={`shot${portrait ? " shot--portrait" : ""}`}>
                    <a className="shot__link" href={g.src} target="_blank" rel="noopener noreferrer">
                      <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes={portrait ? "320px" : "(min-width: 80rem) 860px, (min-width: 64rem) 70vw, 100vw"} />
                      <span className="sr-only"> (ouvre l&apos;image en grand dans un nouvel onglet)</span>
                    </a>
                    {g.caption ? (
                      <figcaption>
                        <span>{fr(g.caption)}</span>
                        <span className="label">{portrait ? "Téléphone" : "Ordinateur"}</span>
                      </figcaption>
                    ) : null}
                  </figure>
                );
              })}
            </div>
          </section>

          <section className="case-block" aria-labelledby="resultat">
            <div className="case-block__side">
              <h2 id="resultat" className="h2 waypoint-heading">
                Le résultat
              </h2>
            </div>
            <div className="result">
              <ul className="bullets">
                {cs.outcomes.map((o) => (
                  <li key={o}>{fr(o)}</li>
                ))}
              </ul>
              <div className="learned">
                <h3 className="h3">Ce que j&apos;en retiens</h3>
                <p>{fr(cs.learned)}</p>
              </div>
            </div>
          </section>

          <section className="next-case" aria-labelledby="suite">
            <div style={{ display: "grid", gap: "1.25rem" }}>
              <h2 id="suite" className="h3 waypoint-heading">
                Étude de cas suivante
              </h2>
              <CasePlate cs={next} sizes="(min-width: 64rem) 184px, 128px" />
            </div>
            <div className="next-case__cta">
              <h2 className="h3">Un poste ou un projet à me confier&#8239;?</h2>
              <p className="small" style={{ maxWidth: "32em" }}>
                {fr(PROFILE.contact.note)}
              </p>
              <div className="actions">
                <Feu href={mailto()} icon="right">
                  M&apos;écrire
                </Feu>
                <Feu href={SITE.cvHref} variant="outline" icon="down" download>
                  Télécharger le CV
                </Feu>
                <Feu href="/" variant="text" icon="right" transitionTypes={["nav-back"]}>
                  Retour à l&apos;accueil
                </Feu>
              </div>
            </div>
          </section>
        </div>
      </article>
    </Shell>
  );
}
