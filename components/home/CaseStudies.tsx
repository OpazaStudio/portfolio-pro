import Image from "next/image";
import { Feu } from "@/components/ui/Feu";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { fr } from "@/lib/typo";

export function CaseStudies() {
  return (
    <section className="section" aria-labelledby="etudes-de-cas">
      <div className="container">
        <div className="section__head">
          <h2 id="etudes-de-cas" className="h2 waypoint-heading">
            Trois études de cas
          </h2>
          <p className="lead">
            {fr("Le site d'une patinoire roller et la boutique en ligne d'une fleuriste, réalisés en freelance, puis un outil d'audit SEO, projet personnel. Pour chacun : le besoin, les décisions techniques et le résultat.")}
          </p>
        </div>
        <div className="studies">
          {CASE_STUDIES.map((cs) => (
            <article key={cs.slug} className="study" data-world={cs.world} aria-labelledby={`etude-${cs.slug}`}>
              <div className="study__grid">
                <div className="study__text">
                  <div>
                    <h3 id={`etude-${cs.slug}`} className="name-title study__title">
                      {cs.name}
                    </h3>
                    <p className="study__subtitle">{cs.kind}</p>
                  </div>
                  <p className="label">{[cs.subtitle, cs.town, cs.year, cs.status].filter(Boolean).join(" · ")}</p>
                  <p className="study__teaser">{fr(cs.teaser)}</p>
                  <dl className="facts" aria-label={`${cs.name} en chiffres`}>
                    {cs.keyFigures.map((f) => (
                      <div key={f.label}>
                        <dt className="num">{f.value}</dt>
                        <dd>{fr(f.label)}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="label">{cs.stack.slice(0, 4).join(" · ")}</p>
                  <div className="actions">
                    <Feu href={`/etudes-de-cas/${cs.slug}`} icon="right" transitionTypes={["nav-forward"]}>
                      Lire l&apos;étude de cas
                    </Feu>
                    {cs.liveUrl ? (
                      <Feu href={cs.liveUrl} variant="text" icon="out" external>
                        Voir le site
                      </Feu>
                    ) : null}
                  </div>
                </div>
                <div className="study__shot">
                  <Image src={cs.cover.desktop.src} alt={cs.cover.desktop.alt} width={cs.cover.desktop.width} height={cs.cover.desktop.height} sizes="(min-width: 80rem) 700px, (min-width: 64rem) 56vw, 100vw" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
