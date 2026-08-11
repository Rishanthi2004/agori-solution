import { Link } from "react-router-dom";
import { MapPin, Clock, DollarSign, Briefcase, ChevronRight, Zap } from "lucide-react";
import "./JobCard.css";

export default function JobCard({ job }) {
  const getCategoryColor = (cat) => {
    const map = {
      Construction: "#f97316",
      Hospitality: "#8b5cf6",
      Driving: "#06b6d4",
      "Warehouse & Logistics": "#10b981",
      Technical: "#f59e0b",
      Security: "#ef4444",
      Healthcare: "#ec4899",
      "General Workers": "#6366f1",
    };
    return map[cat] || "#3b82f6";
  };

  return (
    <div className="job-card">
      {job.urgent && (
        <div className="job-card__urgent">
          <Zap size={11} />
          Urgent
        </div>
      )}

      <div className="job-card__header">
        <div
          className="job-card__avatar"
          style={{ background: `${getCategoryColor(job.category)}18`, color: getCategoryColor(job.category) }}
        >
          {job.title.charAt(0)}
        </div>
        <div className="job-card__meta">
          <span className="badge badge-blue">{job.type}</span>
          <span className="job-card__posted">{job.postedDate}</span>
        </div>
      </div>

      <h3 className="job-card__title">{job.title}</h3>
      <p className="job-card__company">{job.company}</p>

      <div className="job-card__info">
        <div className="job-card__info-item">
          <MapPin size={14} />
          <span>{job.location}</span>
        </div>
        <div className="job-card__info-item">
          <DollarSign size={14} />
          <span>{job.salary}</span>
        </div>
        <div className="job-card__info-item">
          <Briefcase size={14} />
          <span>{job.experience}</span>
        </div>
      </div>

      <p className="job-card__desc">{job.description.substring(0, 100)}...</p>

      <div className="job-card__tags">
        {job.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      <div className="job-card__actions">
        <Link to={`/jobs/${job.id}`} className="job-card__btn-details">
          View Details
          <ChevronRight size={15} />
        </Link>
        <Link to={`/apply?job=${job.id}`} className="job-card__btn-apply">
          Apply Now
        </Link>
      </div>
    </div>
  );
}
