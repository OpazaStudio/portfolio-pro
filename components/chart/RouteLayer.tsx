"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Point = { x: number; y: number; id: string; reach: number; port?: boolean };

const PORT_ID = "port";

export function RouteLayer({ ids }: { ids: string[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const [points, setPoints] = useState<Point[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [pen, setPen] = useState(0);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const host = svg.parentElement as HTMLElement;
    const measure = () => {
      const hostRect = host.getBoundingClientRect();
      const x = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--route-x")) || 16;
      const pts: Point[] = [];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (id === PORT_ID) {
          const mark = el.querySelector(".port-mark");
          if (!mark) return;
          const center = (node: Element, dx = 0) => {
            const b = node.getBoundingClientRect();
            return { cx: b.left - hostRect.left + dx, cy: b.top - hostRect.top + b.height / 2 };
          };
          const anchors = [...el.querySelectorAll(".route-anchor")]
            .sort((a, b) => Number(a.getAttribute("data-step")) - Number(b.getAttribute("data-step")))
            .map((a) => center(a));
          const m = center(mark, 10);
          const firstY = anchors[0]?.cy ?? m.cy;
          pts.push({ id: `${id}-elbow`, x, y: firstY, reach: x });
          anchors.forEach((a, i) => pts.push({ id: `${id}-leg-${i}`, x: a.cx, y: a.cy, reach: a.cx }));
          pts.push({ id, x: m.cx, y: m.cy, reach: 0, port: true });
          return;
        }
        const r = el.getBoundingClientRect();
        const left = r.left - hostRect.left;
        pts.push({ id, x, y: r.top - hostRect.top + Math.min(r.height / 2, 24), reach: Math.min(Math.max(x + 14, left - 10), left - 8) });
      });
      setPoints(pts);
      setSize({ w: host.clientWidth, h: host.scrollHeight });
    };
    const onScroll = () => {
      const hostTop = host.getBoundingClientRect().top + window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const t = Math.min(1, Math.max(0, window.scrollY / max));
      setPen(window.scrollY + window.innerHeight * (0.55 + 0.45 * t * t) - hostTop);
    };
    measure();
    onScroll();
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(host);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [ids]);

  const elbow = points.find((p) => p.id === `${PORT_ID}-elbow`);
  const portLit = Boolean(elbow && pen >= elbow.y - 2);

  useEffect(() => {
    if (!portLit) return;
    const band = document.getElementById(PORT_ID);
    if (!band) return;
    band.removeAttribute("data-armed");
    band.classList.add("is-lit");
  }, [portLit]);

  if (points.length < 2 || !size.h) return <svg ref={ref} className="route-layer" aria-hidden="true" />;

  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const lengths = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
  const total = lengths.reduce((acc, l) => acc + l, 0);
  const first = points[0].y;
  let drawn = 0;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const tail = b.id.startsWith(`${PORT_ID}-leg`) || b.port;
    if (tail ? portLit : pen >= b.y) {
      drawn += lengths[i - 1];
      continue;
    }
    if (b.y > a.y) drawn += lengths[i - 1] * Math.min(1, Math.max(0, (pen - a.y) / (b.y - a.y)));
    break;
  }
  const progress = pen <= first ? 0 : Math.min(1, drawn / Math.max(1, total));

  return (
    <svg
      ref={ref}
      className={`route-layer${portLit ? " is-docked" : ""}`}
      width={size.w}
      height={size.h}
      viewBox={`0 0 ${size.w} ${size.h}`}
      aria-hidden="true"
      style={{ "--route-len": total.toFixed(1), "--route-progress": progress.toFixed(4) } as CSSProperties}
    >
      <path className="route-path" d={d} />
      {points
        .filter((p) => !p.port && !p.id.startsWith(`${PORT_ID}-`))
        .map((p) => {
          const stub = Math.max(0, p.reach - p.x - 6);
          return (
            <g key={p.id} transform={`translate(${p.x} ${p.y})`} className={`route-node${pen >= p.y ? " is-lit" : ""}`}>
              {stub > 0 ? <line className="route-stub" x1="6" y1="0" x2={6 + stub} y2="0" strokeWidth="1" style={{ "--stub": stub.toFixed(1) } as CSSProperties} /> : null}
              <path className="route-wp" d="M0 -6 L6 0 L0 6 L-6 0 Z" />
            </g>
          );
        })}
    </svg>
  );
}
