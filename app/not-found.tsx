import type { Metadata } from "next";
import { Shell } from "@/components/ui/Shell";
import { Feu } from "@/components/ui/Feu";
import { Chart, HOME_PORT } from "@/components/chart/CoastChart";
import { ArmOnView } from "@/components/chart/ArmOnView";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <Shell
      world="chart"
      route={["hors-carte", "port"]}
      nav={[
        { href: "/", label: "Accueil", types: ["nav-back"] },
        { href: "/#etudes-de-cas", label: "Études de cas", wide: true, types: ["nav-back"] },
        { href: "/#contact", label: "Contact", wide: true, types: ["nav-back"] },
      ]}
    >
      <section className="container section" aria-labelledby="hors-carte">
        <div className="cartouche not-found">
          <h1 id="hors-carte" className="name-title waypoint-heading">
            Hors de la carte
          </h1>
          <p className="label">Erreur 404</p>
          <p className="lead">{"Cette page n'existe pas. Le lien est peut-être ancien, ou l'adresse comporte une faute."}</p>
          <div className="actions" style={{ marginTop: "0.5rem" }}>
            <Feu href="/" icon="right" transitionTypes={["nav-back"]}>
              {"Retour à l'accueil"}
            </Feu>
          </div>
        </div>
      </section>
      <ArmOnView id="port" className="harbour-band">
        <Chart variant="close" port={HOME_PORT} />
      </ArmOnView>
    </Shell>
  );
}
