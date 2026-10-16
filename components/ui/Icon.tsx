export type IconName = "right" | "out" | "down";

const PATHS: Record<IconName, string> = {
  right: "M3 8h9.5M9 4.5 12.5 8 9 11.5",
  out: "M5 11 11 5M6 4.5h5.5V10",
  down: "M8 3v9.5M4.5 9 8 12.5 11.5 9",
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className={`icon icon--${name}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}
