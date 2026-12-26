import { PROFILE } from "@/lib/content/profile";
import { fr } from "@/lib/typo";

export function Experience() {
  const job = PROFILE.experience.find((x) => x.org === "3Codes") ?? PROFILE.experience[0];
  return (
    <section className="section" aria-labelledby="experience">
      <div className="container xp">
        <div className="section__head" style={{ marginBottom: 0, alignContent: "start" }}>
          <h2 id="experience" className="h2 waypoint-heading">
            {PROFILE.experienceTitle}
          </h2>
          <p className="lead">{fr(PROFILE.experienceLead)}</p>
          {job.body ? (
            <p className="small" style={{ maxWidth: "34em" }}>
              {fr(job.body)}
            </p>
          ) : null}
        </div>
        <div>
          <ul className="xp__refs" aria-label={`Plateformes suivies chez ${job.org}`}>
            {job.refs.map((r) => (
              <li key={r.name}>
                <span className="xp__ref-name">{r.name}</span>
                <span className="label">{r.note}</span>
              </li>
            ))}
          </ul>
          <h3 className="h3" style={{ marginTop: "2.75rem" }}>
            Autres missions
          </h3>
          <dl className="xp__others" style={{ marginTop: "1rem" }}>
            {PROFILE.otherWork.map((w) => (
              <div key={w.name}>
                <dt>{w.name}</dt>
                <dd>{fr(w.body)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
