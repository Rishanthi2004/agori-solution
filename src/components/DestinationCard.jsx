import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, MapPin, TrendingUp } from "lucide-react";
import "./DestinationCard.css";

export default function DestinationCard({ destination }) {
  const isDubai = destination.code === "UAE";

  return (
    <div className={`dest-card ${isDubai ? "dest-card--dubai" : "dest-card--sg"}`}>
      <div className="dest-card__overlay" />
      <div className="dest-card__content">
        <div className="dest-card__badge">
          <MapPin size={13} />
          {destination.code}
        </div>
        <h3 className="dest-card__title">{destination.country}</h3>
        <p className="dest-card__desc">{destination.description}</p>

        <div className="dest-card__stats">
          <div className="dest-card__stat">
            <Briefcase size={15} />
            <span>{destination.jobCount}+ Jobs</span>
          </div>
          <div className="dest-card__highlights">
            {destination.highlights.map((h) => (
              <span key={h} className="dest-card__tag">{h}</span>
            ))}
          </div>
        </div>

        <Link
          to={`/jobs?country=${destination.code}`}
          className="dest-card__btn"
        >
          View Jobs
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
