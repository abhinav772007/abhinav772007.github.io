import "./backdrop.css";

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-grid" />
      <div className="backdrop-orb backdrop-orb-a" />
      <div className="backdrop-orb backdrop-orb-b" />
      <div className="backdrop-orb backdrop-orb-c" />
      <div className="backdrop-noise" />
    </div>
  );
}
