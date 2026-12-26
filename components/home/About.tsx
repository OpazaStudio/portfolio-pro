import Image from "next/image";
import Link from "next/link";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { PROFILE } from "@/lib/content/profile";
import { fr } from "@/lib/typo";

function studyFor(name: string) {
  const key = name.toLowerCase();
  return CASE_STUDIES.find((cs) => cs.name.toLowerCase().includes(key) || key.includes(cs.name.toLowerCase()));
}

export function About() {
  return (
    <section className="section" aria-labelledby="qui-je-suis">
      <div className="container">
        <div className="section__head">
          <h2 id="qui-je-suis" className="h2 waypoint-heading">
            Qui je suis
          </h2>
        </div>
        <div className="about">
          <figure className="portrait">
            <Image src="/ethan-huot.jpg" alt="Portrait d'Ethan Huot" width={359} height={478} sizes="(min-width: 64rem) 240px, 60vw" />
            <figcaption className="small">{`${PROFILE.name}, à ${PROFILE.place}`}</figcaption>
          </figure>
          <div className="prose about__intro">
            {PROFILE.intro.map((p) => (
              <p key={p}>{fr(p)}</p>
            ))}
          </div>
        </div>
        <div className="about__cols">
          <div>
            <h3 className="h3">Parcours</h3>
            <ul className="timeline">
              {PROFILE.experience.map((x) => (
                <li key={x.org}>
                  <span className="label timeline__when">{x.when}</span>
                  <div>
                    <p>
                      <span className="timeline__org">{x.org}</span>
                      {` · ${x.role}`}
                    </p>
                    {x.body ? (
                      <p className="small" style={{ marginTop: "0.3rem" }}>
                        {fr(x.body)}
                      </p>
                    ) : null}
                    {x.refs.length > 0 ? (
                      <p className="timeline__refs">
                        {x.refs.map((r, i) => {
                          const cs = studyFor(r.name);
                          return (
                            <span key={r.name}>
                              {i > 0 ? ", " : null}
                              {cs ? (
                                <Link className="link" href={`/etudes-de-cas/${cs.slug}`} transitionTypes={["nav-forward"]}>
                                  {r.name}
                                </Link>
                              ) : (
                                r.name
                              )}
                            </span>
                          );
                        })}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
              {PROFILE.education.map((e) => (
                <li key={e.title}>
                  <span className="label timeline__when">{e.when}</span>
                  <p>
                    <span className="timeline__org">{e.title}</span>
                    {` · ${e.org}`}
                  </p>
                </li>
              ))}
              <li>
                <span className="label timeline__when">Langues</span>
                <p>{PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(", ")}</p>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="h3">Compétences</h3>
            <dl className="skills">
              {PROFILE.skills.map((g) => (
                <div key={g.group}>
                  <dt className="label">{g.group}</dt>
                  <dd>{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
