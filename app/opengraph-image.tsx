import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/content/profile";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { LAND_PATH, projectLonLat } from "@/lib/chart-data";
import { SITE } from "@/lib/site";

export const alt = "Ethan Huot, développeur full-stack à La Rochelle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadArchivo(weight: 500 | 800) {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Archivo:wght@${weight}&text=${encodeURIComponent("ETHANUOT" + "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789éèêàçôîùÉ·,.:'-/ \u00a0")}`, {
      headers: { "User-Agent": "curl/8.0" },
    }).then((r) => r.text());
    const url = css.match(/url\(([^)]+\.ttf)\)/)?.[1] ?? css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const [bold, medium] = await Promise.all([loadArchivo(800), loadArchivo(500)]);
  const fonts = [
    ...(bold ? [{ name: "Archivo", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(medium ? [{ name: "Archivo", data: medium, weight: 500 as const, style: "normal" as const }] : []),
  ];
  const lights = CASE_STUDIES.flatMap((cs) => (cs.lonLat ? [projectLonLat(cs.lonLat[0], cs.lonLat[1])] : []));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f7fafc",
          color: "#0f1a24",
          fontFamily: fonts.length ? "Archivo" : "Helvetica, Arial, sans-serif",
          position: "relative",
        }}
      >
        <svg width="1200" height="630" viewBox="-900 -300 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={LAND_PATH} fill="none" stroke="#e6f0f6" strokeWidth="60" strokeLinejoin="round" />
          <path d={LAND_PATH} fill="none" stroke="#d2e5ef" strokeWidth="34" strokeLinejoin="round" />
          <path d={LAND_PATH} fill="none" stroke="#bcd8e8" strokeWidth="16" strokeLinejoin="round" />
          <path d={LAND_PATH} fill="#efe2a4" stroke="#0f1a24" strokeWidth="1.2" strokeLinejoin="round" />
          {lights.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="14" fill="#b8177f" fillOpacity="0.28" />
              <circle cx={x} cy={y} r="5" fill="#f7fafc" stroke="#0f1a24" strokeWidth="1.5" />
              <circle cx={x} cy={y} r="2.5" fill="#b8177f" />
            </g>
          ))}
        </svg>
        <div style={{ position: "absolute", left: 22, top: 22, right: 22, bottom: 22, border: "2px solid #0f1a24", display: "flex" }} />
        <div style={{ position: "absolute", left: 32, top: 32, right: 32, bottom: 32, border: "1px solid #0f1a24", display: "flex" }} />
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 84,
            width: 560,
            display: "flex",
            flexDirection: "column",
            padding: "36px 40px",
            background: "#f7fafc",
            border: "1px solid #0f1a24",
            boxShadow: "inset 0 0 0 3px #f7fafc, inset 0 0 0 4px #0f1a24",
          }}
        >
          <div style={{ fontSize: 68, fontWeight: 800, letterSpacing: 5, lineHeight: 1, textTransform: "uppercase", display: "flex" }}>{PROFILE.name}</div>
          <div style={{ fontSize: 27, fontWeight: 500, color: "#3c4a56", marginTop: 14, display: "flex" }}>
            {`${PROFILE.role} à ${PROFILE.place}`}
          </div>
          <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.4, marginTop: 26, display: "flex" }}>{SITE.ogLine}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 28, fontSize: 21, color: "#b8177f", fontWeight: 800 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#b8177f", display: "flex" }} />
            <div style={{ display: "flex" }}>{PROFILE.status}</div>
          </div>
        </div>
      </div>
    ),
    fonts.length ? { ...size, fonts } : { ...size },
  );
}
