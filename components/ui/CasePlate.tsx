import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Feu } from "@/components/ui/Feu";
import { Icon } from "@/components/ui/Icon";
import type { CaseStudy } from "@/lib/content/types";

export function CasePlate({ cs, priority = false, sizes = "(min-width: 80rem) 184px, (min-width: 64rem) 152px, 128px", types = ["nav-forward"] }: { cs: CaseStudy; priority?: boolean; sizes?: string; types?: string[] }) {
  return (
    <article className="case-plate" aria-label={`${cs.name}, étude de cas`}>
      <ViewTransition name={`cover-${cs.slug}`} share="morph" default="none">
        <div className="case-plate__thumb">
          <Image src={cs.cover.desktop.src} alt="" fill sizes={sizes} priority={priority} />
        </div>
      </ViewTransition>
      <div className="case-plate__body">
        <p className="case-plate__name">
          <Link href={`/etudes-de-cas/${cs.slug}`} className="case-plate__title-link" transitionTypes={types}>
            {cs.name}
            <span className="sr-only">, lire l&apos;étude de cas</span>
          </Link>
        </p>
        <p className="case-plate__kind">{cs.kind}</p>
        <p className="label">{[cs.town, cs.year, cs.status].filter(Boolean).join(" · ")}</p>
        <div className="case-plate__links">
          <span className="link-arrow" aria-hidden="true">
            <span>Lire l&apos;étude de cas</span>
            <Icon name="right" />
          </span>
          {cs.liveUrl ? (
            <Feu href={cs.liveUrl} variant="text" icon="out" external className="case-plate__site">
              Voir le site
            </Feu>
          ) : null}
        </div>
      </div>
    </article>
  );
}
