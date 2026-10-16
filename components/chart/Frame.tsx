export function Frame() {
  return (
    <div className="frame" aria-hidden="true" style={{ viewTransitionName: "site-frame" }}>
      <div className="frame__rail frame__rail--top" />
      <div className="frame__rail frame__rail--bottom" />
      <div className="frame__rail frame__rail--left" />
      <div className="frame__rail frame__rail--right" />
    </div>
  );
}
