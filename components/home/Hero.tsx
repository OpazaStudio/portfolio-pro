import { Chart, type ChartLight } from "@/components/chart/CoastChart";
import { CompassRose } from "@/components/chart/CompassRose";
import { Feu } from "@/components/ui/Feu";
import { CasePlate } from "@/components/ui/CasePlate";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { PROFILE } from "@/lib/content/profile";
import { SITE, mailto } from "@/lib/site";
import { fr } from "@/lib/typo";

const CHART_LABEL = "Carte des environs de La Rochelle, avec les deux sites présentés, à Aytré et à La Rochelle";

function lightsFor(): ChartLight[] {
  const located = CASE_STUDIES.flatMap((cs) => (cs.lonLat && cs.town ? [{ ...cs, lonLat: cs.lonLat, town: cs.town }] : []));
  const westmost = [...located].sort((a, b) => a.lonLat[0] - b.lonLat[0])[0]?.slug;
  return located.map((cs) => {
    const kind = cs.kind.charAt(0).toLowerCase() + cs.kind.slice(1);
    return {
      name: cs.name,
      sub: cs.liveUrl ? `${cs.town} · voir le site` : `${cs.town} · lire l'étude`,
      href: cs.liveUrl ?? `/etudes-de-cas/${cs.slug}`,
      external: Boolean(cs.liveUrl),
      label: `${cs.name}, ${kind} à ${cs.town} : ${cs.liveUrl ? "voir le site" : "lire l'étude de cas"}`,
      lonLat: cs.lonLat,
      side: cs.slug === westmost ? "west" : "east",
    };
  });
}

export function Hero() {
  const lights = lightsFor();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div id="accueil" className="cartouche">
        <h1 id="hero-title">
          <span className="display">{PROFILE.name}</span>
          <span className="hero__role">
            {PROFILE.role} à <span className="nowrap">{PROFILE.place}</span>
          </span>
        </h1>
        <p className="hero__status">
          <span className="lamp" aria-hidden="true" />
          {PROFILE.status}
        </p>
        <p className="hero__headline">{fr(PROFILE.headline)}</p>
        <p className="label hero__stack">{PROFILE.stackLine}</p>
        <div className="actions">
          <Feu href={mailto()} icon="right">
            M&apos;écrire
          </Feu>
          <Feu href={SITE.cvHref} variant="outline" icon="down" download>
            Télécharger le CV
          </Feu>
        </div>
      </div>

      <div className="hero__chart">
        <Chart variant="wide" lights={lights} label={CHART_LABEL} />
        <Chart variant="band" lights={lights} label={CHART_LABEL} />
      </div>

      <CompassRose className="rose hero__rose" />

      <div className="hero__plates">
        {CASE_STUDIES.map((cs, i) => (
          <CasePlate key={cs.slug} cs={cs} priority={i === 0} />
        ))}
      </div>
    </section>
  );
}
