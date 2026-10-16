import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { Frame } from "@/components/chart/Frame";
import { RouteLayer } from "@/components/chart/RouteLayer";
import { CoastDefs } from "@/components/chart/CoastChart";
import { Feu } from "@/components/ui/Feu";
import { SITE, mailto } from "@/lib/site";
import type { World } from "@/lib/content/types";

export type NavLink = { href: string; label: string; short?: string; wide?: boolean; current?: boolean; types?: string[] };

const PAGE_ENTER = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };
const PAGE_EXIT = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

export function Shell({
  world,
  route,
  nav,
  footerLinks = true,
  home = false,
  children,
}: {
  world: World;
  route: string[];
  nav: NavLink[];
  footerLinks?: boolean;
  home?: boolean;
  children: ReactNode;
}) {
  return (
    <ViewTransition enter={PAGE_ENTER} exit={PAGE_EXIT} default="none">
      <div className="world" data-world={world}>
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <Frame />
        <CoastDefs />
        <RouteLayer ids={route} />
        <Topbar links={nav} home={home} />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <Footer links={footerLinks} />
      </div>
    </ViewTransition>
  );
}

function Topbar({ links, home }: { links: NavLink[]; home: boolean }) {
  return (
    <div className="topbar-wrap" style={{ viewTransitionName: "site-header" }}>
      <div className="container">
        <header className="topbar">
          <Link href="/" className="topbar__brand" transitionTypes={home ? undefined : ["nav-back"]}>
            Ethan Huot
          </Link>
          <nav aria-label="Navigation principale">
            <ul className="topbar__nav">
              {links.map((l) => (
                <li key={l.href} className={l.wide ? "is-wide" : undefined}>
                  {l.href.startsWith("#") ? (
                    <a href={l.href}>
                      <NavLabel link={l} />
                    </a>
                  ) : (
                    <Link href={l.href} aria-current={l.current ? "page" : undefined} transitionTypes={l.current ? undefined : l.types}>
                      <NavLabel link={l} />
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <Feu href={mailto()}>M&apos;écrire</Feu>
              </li>
            </ul>
          </nav>
        </header>
      </div>
    </div>
  );
}

function NavLabel({ link }: { link: NavLink }) {
  if (!link.short) return <>{link.label}</>;
  return (
    <>
      <span className="topbar__full">{link.label}</span>
      <span className="topbar__short">{link.short}</span>
    </>
  );
}

function Footer({ links }: { links: boolean }) {
  return (
    <div className="container">
      <footer className="footer">
        <div className="footer__credit">
          <p>{"Ethan Huot\u00a0· La Rochelle. Cette carte n'est pas destinée à la navigation."}</p>
          <p style={{ marginTop: "0.35rem" }}>
            Fond de carte simplifié d&apos;après les contours administratifs de france-geojson (données IGN et © contributeurs d&apos;OpenStreetMap). Profondeurs indicatives.
          </p>
        </div>
        {links ? (
          <ul className="footer__nav">
            <li>
              <a className="link" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (nouvel onglet)</span>
              </a>
            </li>
            <li>
              <a className="link" href={SITE.github} target="_blank" rel="noopener noreferrer">
                GitHub<span className="sr-only"> (nouvel onglet)</span>
              </a>
            </li>
            <li>
              <a className="link" href={SITE.cvHref} download>
                CV (PDF)
              </a>
            </li>
            <li>
              <a className="link" href={mailto()}>
                {SITE.email}
              </a>
            </li>
          </ul>
        ) : null}
      </footer>
    </div>
  );
}
