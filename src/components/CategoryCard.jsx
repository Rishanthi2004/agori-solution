import {
  HardHat, Hotel, Truck, Package, Wrench, Shield, HeartPulse, Users, Briefcase
} from "lucide-react";
import "./CategoryCard.css";

const iconMap = {
  HardHat, Hotel, Truck, Package, Wrench, Shield, HeartPulse, Users,
};

export default function CategoryCard({ category, onClick }) {
  const Icon = iconMap[category.icon] || Briefcase;
  const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };
  const bgColor = hexToRgba(category.color, 0.12);

  return (
    <div
      className="cat-card"
      onClick={() => onClick && onClick(category.name)}
      style={{ "--cat-color": category.color }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick && onClick(category.name)}
    >
      <div
        className="cat-card__icon"
        style={{ background: bgColor, color: category.color }}
      >
        <Icon size={26} />
      </div>
      <div className="cat-card__body">
        <h4 className="cat-card__name">{category.name}</h4>
        <p className="cat-card__count">{category.count} Open Positions</p>
      </div>
      <div className="cat-card__arrow">→</div>
    </div>
  );
}
