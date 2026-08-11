import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { MapPin, DollarSign, Briefcase, Clock, ArrowLeft, CheckCircle, ChevronRight, Calendar, Zap } from "lucide-react";
import { jobs } from "../data/jobs";
import CTASection from "../components/CTASection";
import "./JobDetails.css";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((j) => j.id === parseInt(id));

  useEffect(() => {
    if (job) document.title = `${job.title} | AGori Solutions`;
    window.scrollTo(0, 0);
  }, [job]);

  if (!job) {
    return (
      <div className="jd-notfound">
        <div className="container">
          <h2>Job Not Found</h2>
          <p>This job listing may no longer be available.</p>
          <Link to="/jobs" className="btn-primary">Browse All Jobs</Link>
        </div>
      </div>
    );
  }

  const relatedJobs = jobs.filter((j) => j.id !== job.id && (j.category === job.category || j.country === job.country)).slice(0, 3);

  return (
    <div className="jd">
      {/* Header */}
      <div className="jd__header">
        <div className="container">
          <button onClick={() => navigate(-1)} className="jd__back">
            <ArrowLeft size={16} />
            Back to Jobs
          </button>
          <div className="jd__header-content">
            <div className="jd__header-left">
              <div className="jd__avatar">
                {job.title.charAt(0)}
              </div>
              <div>
                {job.urgent && (
                  <div className="jd__urgent">
                    <Zap size={12} /> Urgent Hiring
                  </div>
                )}
                <h1 className="jd__title">{job.title}</h1>
                <p className="jd__company">{job.company}</p>
                <div className="jd__meta-row">
                  <span className="jd__meta-item"><MapPin size={14} />{job.location}</span>
                  <span className="jd__meta-item"><DollarSign size={14} />{job.salary}</span>
                  <span className="jd__meta-item"><Briefcase size={14} />{job.type}</span>
                  <span className="jd__meta-item"><Clock size={14} />{job.experience} Exp</span>
                  <span className="jd__meta-item"><Calendar size={14} />{job.postedDate}</span>
                </div>
              </div>
            </div>
            <div className="jd__header-actions">
              <Link to={`/apply?job=${job.id}`} className="btn-primary jd__apply-btn">
                Apply Now
                <ChevronRight size={18} />
              </Link>
              <span className="badge badge-blue jd__type-badge">{job.type}</span>
            </div>
          </div>
          <div className="jd__tags">
            {job.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="container jd__body">
        <div className="jd__main">
          {/* Description */}
          <section className="jd__section">
            <h2 className="jd__section-title">Job Overview</h2>
            <p className="jd__desc">{job.description}</p>
          </section>

          {/* Responsibilities */}
          <section className="jd__section">
            <h2 className="jd__section-title">Key Responsibilities</h2>
            <ul className="jd__list">
              {job.responsibilities.map((r, i) => (
                <li key={i} className="jd__list-item">
                  <CheckCircle size={16} className="jd__list-icon" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          {/* Requirements */}
          <section className="jd__section">
            <h2 className="jd__section-title">Requirements</h2>
            <ul className="jd__list">
              {job.requirements.map((r, i) => (
                <li key={i} className="jd__list-item">
                  <CheckCircle size={16} className="jd__list-icon" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          {/* Benefits */}
          <section className="jd__section">
            <h2 className="jd__section-title">Benefits & Perks</h2>
            <div className="jd__benefits-grid">
              {job.benefits.map((b, i) => (
                <div key={i} className="jd__benefit">
                  <CheckCircle size={15} />
                  {b}
                </div>
              ))}
            </div>
          </section>

          {/* Apply CTA */}
          <div className="jd__apply-cta">
            <div>
              <h3>Interested in this position?</h3>
              <p>Submit your application and our team will get back to you.</p>
            </div>
            <Link to={`/apply?job=${job.id}`} className="btn-primary">
              Apply for this Job
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="jd__sidebar">
          <div className="jd__info-card">
            <h3>Job Information</h3>
            <ul className="jd__info-list">
              <li>
                <span className="jd__info-label">Location</span>
                <span className="jd__info-val">{job.location}</span>
              </li>
              <li>
                <span className="jd__info-label">Salary</span>
                <span className="jd__info-val">{job.salary} / Month</span>
              </li>
              <li>
                <span className="jd__info-label">Job Type</span>
                <span className="jd__info-val">{job.type}</span>
              </li>
              <li>
                <span className="jd__info-label">Experience</span>
                <span className="jd__info-val">{job.experience}</span>
              </li>
              <li>
                <span className="jd__info-label">Category</span>
                <span className="jd__info-val">{job.category}</span>
              </li>
              <li>
                <span className="jd__info-label">Posted</span>
                <span className="jd__info-val">{job.postedDate}</span>
              </li>
            </ul>
            <Link to={`/apply?job=${job.id}`} className="btn-primary jd__sidebar-apply">
              Apply Now
            </Link>
          </div>

          {/* Related Jobs */}
          {relatedJobs.length > 0 && (
            <div className="jd__related">
              <h3 className="jd__related-title">Similar Jobs</h3>
              <div className="jd__related-list">
                {relatedJobs.map((rj) => (
                  <Link key={rj.id} to={`/jobs/${rj.id}`} className="jd__related-item">
                    <div className="jd__related-avatar">{rj.title.charAt(0)}</div>
                    <div>
                      <div className="jd__related-name">{rj.title}</div>
                      <div className="jd__related-loc">{rj.location}</div>
                      <div className="jd__related-sal">{rj.salary}</div>
                    </div>
                    <ChevronRight size={16} className="jd__related-arrow" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
