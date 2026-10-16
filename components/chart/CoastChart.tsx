import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { Declutter } from "@/components/chart/Declutter";
import { LAND_PATH, PLACES, SOUNDINGS, projectLonLat } from "@/lib/chart-data";

export type ChartLight = {
  name: string;
  sub: string;
  href: string;
  external: boolean;
  label: string;
  lonLat: [number, number];
  side: "east" | "west";
};

type Variant = "wide" | "band" | "close";

export type Port = { name: string; coords: [string, string]; at: [number, number]; route: [number, number][] };

export const HOME_PORT: Port = {
  name: "La Rochelle",
  coords: ["46°09′ N", "1°09′ O"],
  at: [86, -49],
  route: [[60, -20]],
};

const VIEWBOX: Record<Variant, [number, number, number, number]> = {
  wide: [-900, -280, 1252, 783],
  band: [-124, -168, 480, 240],
  close: [-420, -250, 840, 420],
};

const ISLANDS = ["Île de Ré", "Île d'Oléron", "Île d'Aix"];
const TOWNS = ["Rochefort", "Châtelaillon", "Fouras", "Marans"];
const WATERS = ["Pertuis d'Antioche", "Pertuis Breton"];

const NAMES: Record<Variant, string[]> = {
  wide: [...ISLANDS, ...TOWNS, ...WATERS],
  band: ["Châtelaillon"],
  close: ["Île de Ré", "Châtelaillon"],
};

const QUIET_SOUNDINGS = SOUNDINGS.filter(
  (s) =>
    s.d < 58 &&
    s.y < 240 &&
    !(s.x < -120 && s.y < 270) &&
    !(s.x > 30 && s.x < 330 && s.y > -120 && s.y < 10) &&
    NAMES.wide.every((n) => {
      const [x, y] = PLACES[n];
      return Math.hypot(s.x - x, (s.y - y) * 2) > 70;
    }),
);

const NUDGE: Record<string, [number, number]> = {
  "Pertuis d'Antioche": [30, -12],
  "Pertuis Breton": [-24, -6],
};

function pin(x: number, y: number) {
  return { "--x": x.toFixed(1), "--y": y.toFixed(1) } as CSSProperties;
}

export function CoastDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <path id="coast" d={LAND_PATH} />
      </defs>
    </svg>
  );
}

const SEPARATIONS: { key: string; strokes?: [string, number][]; fill?: boolean; ink?: boolean }[] = [
  { key: "s10", strokes: [["var(--rule)", 102], ["var(--sea-10)", 100]] },
  { key: "s5", strokes: [["var(--rule)", 58], ["var(--sea-5)", 56]] },
  { key: "s2", strokes: [["var(--rule)", 28], ["var(--sea-2)", 26]] },
  { key: "land", fill: true },
  { key: "ink", ink: true },
];

function Geometry({ variant }: { variant: Variant }) {
  const [x, y, w, h] = VIEWBOX[variant];
  return (
    <>
      {SEPARATIONS.map((sep) => (
        <svg key={sep.key} className={`sep sep--${sep.key}`} viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
          {sep.strokes?.map(([color, width]) => (
            <use key={width} href="#coast" fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" />
          ))}
          {sep.fill ? <use href="#coast" fill="var(--land)" stroke="none" /> : null}
          {sep.ink ? <use href="#coast" fill="none" stroke="var(--ink)" strokeWidth="1.1" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /> : null}
        </svg>
      ))}
    </>
  );
}

function Names({ variant }: { variant: Variant }) {
  return (
    <>
      {NAMES[variant].map((name) => {
        const [px, py] = PLACES[name];
        const [dx, dy] = NUDGE[name] ?? [0, 0];
        const [x, y] = [px + dx, py + dy];
        const kind = ISLANDS.includes(name) ? "island" : WATERS.includes(name) ? "water" : "town";
        return (
          <span key={name} className={`chart__pin chart__halo topo topo--${kind}`} style={pin(x, y)}>
            {name}
          </span>
        );
      })}
      {variant === "wide"
        ? QUIET_SOUNDINGS.map((s) => (
            <span key={`${s.x}:${s.y}`} className="chart__pin chart__halo snd" style={pin(s.x, s.y)}>
              {s.d}
              {s.f !== null ? <sub>{s.f}</sub> : null}
            </span>
          ))
        : null}
    </>
  );
}

function LightMark() {
  return (
    <svg className="chart-light__mark" viewBox="-10 -10 20 20" aria-hidden="true" focusable="false">
      <path className="chart-light__flare" d="M0 0 C -1.5 -3.5, -4 -7, -7.5 -9.5 C -4.5 -5.5, -2.5 -2.5, 0 0 Z" />
      <circle className="chart-light__ring" r="3.4" />
      <circle className="chart-light__lamp" r="1.8" />
    </svg>
  );
}

export function Chart({
  variant,
  lights = [],
  label,
  port,
}: {
  variant: Variant;
  lights?: ChartLight[];
  label?: string;
  port?: Port;
}) {
  const [x, y, w, h] = VIEWBOX[variant];
  const style = { "--vb-x": x, "--vb-y": y, "--vb-w": w, "--vb-h": h } as CSSProperties;
  const interactive = lights.length > 0;
  return (
    <div
      className={`chart chart--${variant}`}
      style={style}
      {...(interactive ? { role: "group", "aria-label": label } : { "aria-hidden": true })}
    >
      <Geometry variant={variant} />
      <div className="chart__text" aria-hidden="true">
        <Names variant={variant} />
        {variant === "wide" ? <Declutter /> : null}
      </div>
      {lights.map((l) => {
        const [lx, ly] = projectLonLat(l.lonLat[0], l.lonLat[1]);
        return (
          <a
            key={l.href}
            href={l.href}
            className={`chart__pin chart-light${l.side === "west" ? " chart-light--west" : ""}`}
            style={pin(lx, ly)}
            aria-label={l.external ? `${l.label} (nouvel onglet)` : l.label}
            {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <LightMark />
            <span className="chart-light__text chart__halo">
              <span className="chart-light__name">{l.name}</span>
              <span className="chart-light__sub">
                {l.sub}
                <Icon name={l.external ? "out" : "right"} />
              </span>
            </span>
          </a>
        );
      })}
      {port ? (
        <>
          {port.route.map(([rx, ry], i) => (
            <i key={`${rx}:${ry}`} className="chart__pin route-anchor" data-step={i} style={pin(rx, ry)} />
          ))}
          <div className="chart__pin port-mark" style={pin(port.at[0], port.at[1])}>
            <LightMark />
            <span className="chart__halo">
              <span className="port-mark__name">{port.name}</span>
              <span className="mono">
                <span className="nowrap">{`${port.coords[0]}\u00a0·`}</span> <span className="nowrap">{port.coords[1]}</span>
              </span>
            </span>
          </div>
        </>
      ) : null}
    </div>
  );
}
