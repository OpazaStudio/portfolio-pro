"use client";

import { useLayoutEffect, useRef } from "react";

type Box = { l: number; t: number; r: number; b: number };

function boxOf(el: HTMLElement, pad = 0): Box {
  const m = new DOMMatrixReadOnly(getComputedStyle(el).transform === "none" ? undefined : getComputedStyle(el).transform);
  const l = el.offsetLeft + m.e;
  const t = el.offsetTop + m.f;
  return { l: l - pad, t: t - pad, r: l + el.offsetWidth + pad, b: t + el.offsetHeight + pad };
}

export function Declutter() {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const chart = ref.current?.closest<HTMLElement>(".chart");
    if (!chart) return;
    const run = () => {
      const labels = [...chart.querySelectorAll<HTMLElement>(".topo, .chart-light")].map((el) => boxOf(el, el.classList.contains("chart-light") ? 12 : 6));
      chart.querySelectorAll<HTMLElement>(".snd").forEach((s) => {
        s.classList.remove("snd--hidden");
        if (!s.offsetWidth) return;
        const b = boxOf(s);
        const hit = labels.some((l) => b.l < l.r && b.r > l.l && b.t < l.b && b.b > l.t);
        s.classList.toggle("snd--hidden", hit);
      });
    };
    run();
    const ro = new ResizeObserver(run);
    ro.observe(chart);
    return () => ro.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
