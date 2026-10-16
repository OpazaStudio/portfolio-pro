const MAIN = [0, 90, 180, 270];
const MINOR = [45, 135, 225, 315];

export function CompassRose({ className }: { className?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true" focusable="false">
      <circle r="47" fill="var(--sea-0)" stroke="currentColor" strokeWidth="1" />
      <circle r="42" fill="none" stroke="currentColor" strokeWidth="0.6" />
      {[...MAIN, ...MINOR].map((d) => (
        <line key={d} x1="0" y1="-47" x2="0" y2={MAIN.includes(d) ? -38 : -42} stroke="currentColor" strokeWidth={MAIN.includes(d) ? 1.2 : 0.8} transform={`rotate(${d})`} />
      ))}
      {MINOR.map((d) => (
        <g key={d} transform={`rotate(${d})`}>
          <path d="M0 -22 L3 -3 L0 0 Z" fill="currentColor" />
          <path d="M0 -22 L-3 -3 L0 0 Z" fill="var(--sea-0)" stroke="currentColor" strokeWidth="0.6" />
        </g>
      ))}
      {MAIN.map((d) => (
        <g key={d} transform={`rotate(${d})`}>
          <path d="M0 -34 L4.5 -4 L0 0 Z" fill={d === 0 ? "var(--feu)" : "currentColor"} />
          <path d="M0 -34 L-4.5 -4 L0 0 Z" fill="var(--sea-0)" stroke={d === 0 ? "var(--feu)" : "currentColor"} strokeWidth="0.7" />
        </g>
      ))}
      <circle r="2.6" fill="var(--sea-0)" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
