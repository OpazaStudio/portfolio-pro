import { Chart, HOME_PORT } from "@/components/chart/CoastChart";
import { ArmOnView } from "@/components/chart/ArmOnView";
import { Feu } from "@/components/ui/Feu";
import { PROFILE } from "@/lib/content/profile";
import { SITE, mailto } from "@/lib/site";
import { fr } from "@/lib/typo";

export function Contact() {
  const { hire, build } = PROFILE.doors;
  return (
    <>
      <section className="section" aria-labelledby="contact">
        <div className="container">
          <div className="section__head">
            <h2 id="contact" className="h2 waypoint-heading">
              Contact
            </h2>
            <p className="lead">{fr(PROFILE.contact.line)}</p>
          </div>
          <div className="contact">
            <div>
              <a className="contact__mail" href={mailto()}>
                {SITE.email}
              </a>
              <p className="contact__note">{fr(PROFILE.contact.note)}</p>
              <ul className="contact__links">
                <li>
                  <Feu href={SITE.linkedin} variant="text" icon="out" external>
                    LinkedIn
                  </Feu>
                </li>
                <li>
                  <Feu href={SITE.github} variant="text" icon="out" external>
                    GitHub
                  </Feu>
                </li>
                <li>
                  <Feu href={SITE.cvHref} variant="text" icon="down" download>
                    CV en PDF
                  </Feu>
                </li>
              </ul>
            </div>
            <div className="doors">
              <div className="door">
                <h3 className="h3">{hire.title}</h3>
                <p>{fr(hire.body)}</p>
                <div className="actions">
                  <Feu href={mailto(hire.subject)} icon="right">
                    {hire.cta}
                  </Feu>
                  <Feu href={SITE.cvHref} variant="outline" icon="down" download>
                    Télécharger le CV
                  </Feu>
                </div>
              </div>
              <div className="door">
                <h3 className="h3">{build.title}</h3>
                <p>{fr(build.body)}</p>
                <div className="actions">
                  <Feu href={mailto(build.subject)} variant="outline" icon="right">
                    {build.cta}
                  </Feu>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ArmOnView id="port" className="harbour-band">
        <Chart variant="close" port={HOME_PORT} />
      </ArmOnView>
    </>
  );
}
