import { PROFILE } from "@/lib/content/profile";
import { fr } from "@/lib/typo";

export function Method() {
  return (
    <section className="section" aria-labelledby="methode">
      <div className="container">
        <div className="section__head">
          <h2 id="methode" className="h2 waypoint-heading">
            Comment je travaille
          </h2>
          <p className="lead">{fr(PROFILE.methodLead)}</p>
        </div>
        <ol className="steps">
          {PROFILE.method.map((step) => (
            <li key={step.title}>
              <h3 className="h3">{step.title}</h3>
              <p className="small">{fr(step.body)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
