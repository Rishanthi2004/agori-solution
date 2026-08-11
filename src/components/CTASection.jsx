import { Link } from "react-router-dom";
import { ArrowRight, Globe } from "lucide-react";
import "./CTASection.css";

export default function CTASection({
  title = "Ready to Start Your International Career?",
  subtitle = "Explore available opportunities and take the next step toward your future.",
  primaryLabel = "Browse Jobs",
  primaryTo = "/jobs",
  secondaryLabel = "Apply Now",
  secondaryTo = "/apply",
}) {
  return (
    <section className="cta-section">
      <div className="cta-section__bg-orb cta-section__bg-orb--1" />
      <div className="cta-section__bg-orb cta-section__bg-orb--2" />
      <div className="container cta-section__inner">
        <div className="cta-section__icon">
          <Globe size={32} />
        </div>
        <h2 className="cta-section__title">{title}</h2>
        <p className="cta-section__sub">{subtitle}</p>
        <div className="cta-section__actions">
          <Link to={primaryTo} className="cta-section__btn-primary">
            {primaryLabel}
            <ArrowRight size={18} />
          </Link>
          <Link to={secondaryTo} className="btn-outline-white">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
