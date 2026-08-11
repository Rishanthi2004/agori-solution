import "./SectionTitle.css";

export default function SectionTitle({ label, title, subtitle, center = false }) {
  return (
    <div className={`section-title ${center ? "section-title--center" : ""}`}>
      {label && <div className="section-title__label">{label}</div>}
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && <p className="section-title__sub">{subtitle}</p>}
    </div>
  );
}
