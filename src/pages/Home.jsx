import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, MapPin, Star, Users, Globe2, ChevronRight, Briefcase, TrendingUp } from "lucide-react";
import SearchBar from "../components/SearchBar";
import SectionTitle from "../components/SectionTitle";
import JobCard from "../components/JobCard";
import CategoryCard from "../components/CategoryCard";
import DestinationCard from "../components/DestinationCard";
import CTASection from "../components/CTASection";
import { jobs, categories, destinations, popularSearches } from "../data/jobs";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const featuredJobs = jobs.slice(0, 6);

  const handleCategoryClick = (cat) => {
    navigate(`/jobs?category=${encodeURIComponent(cat)}`);
  };

  const handlePopularSearch = (term) => {
    navigate(`/jobs?title=${encodeURIComponent(term)}`);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg-blob hero__bg-blob--1" />
        <div className="hero__bg-blob hero__bg-blob--2" />
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__badge">
              <Globe2 size={14} />
              International Recruitment Agency
            </div>
            <h1 className="hero__headline">
              Find Your Next<br />
              Opportunity Abroad
              <br />
              <span className="hero__highlight">Dubai &amp; Singapore</span>
            </h1>
            <p className="hero__desc">
              AGori Solutions connects job seekers with international career opportunities
              and supports candidates throughout their recruitment journey.
            </p>
            <div className="hero__actions">
              <Link to="/jobs" className="btn-primary hero__btn-primary">
                Find Jobs
                <ArrowRight size={18} />
              </Link>
              <Link to="/apply" className="btn-secondary">
                Apply Now
              </Link>
            </div>
            <div className="hero__stats">
              <div className="hero__stat">
                <strong>200+</strong>
                <span>Open Positions</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <strong>2</strong>
                <span>Countries</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <strong>8+</strong>
                <span>Job Categories</span>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="hero__visual">
            <div className="hero__visual-card hero__visual-card--main">
              <div className="hero__visual-world">
                <Globe2 size={80} strokeWidth={0.8} />
              </div>
              <div className="hero__floating hero__floating--1">
                <MapPin size={14} />
                Dubai, UAE
              </div>
              <div className="hero__floating hero__floating--2">
                <MapPin size={14} />
                Singapore
              </div>
              <div className="hero__floating hero__floating--3">
                <Briefcase size={13} />
                200+ Jobs
              </div>
              <div className="hero__floating hero__floating--4">
                <TrendingUp size={13} />
                International Career
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="container hero__search-wrap">
          <div className="hero__search-box">
            <SearchBar />
            <div className="hero__popular">
              <span className="hero__popular-label">Popular:</span>
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => handlePopularSearch(term)}
                  className="hero__popular-tag"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Our Destinations"
            title="Explore Jobs by Destination"
            subtitle="We recruit for international opportunities in two of the world's most dynamic job markets."
            center
          />
          <div className="home__destinations">
            {destinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section home__categories-section">
        <div className="container">
          <div className="home__categories-header">
            <SectionTitle
              label="Job Categories"
              title="Browse Jobs by Category"
              subtitle="Find opportunities across a wide range of industries and sectors."
            />
            <Link to="/jobs" className="btn-secondary home__categories-viewall">
              View All Jobs
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="home__categories-grid">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.id}
                category={cat}
                onClick={handleCategoryClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="section">
        <div className="container">
          <div className="home__jobs-header">
            <SectionTitle
              label="Latest Openings"
              title="Latest Job Opportunities"
              subtitle="Explore our current openings and find the right match for your skills."
            />
            <Link to="/jobs" className="btn-secondary home__jobs-viewall">
              View All Jobs
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="home__jobs-grid">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          <div className="home__jobs-more">
            <Link to="/jobs" className="btn-primary">
              Browse All Jobs
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section home__why-section">
        <div className="container">
          <SectionTitle
            label="Why AGori Solutions"
            title="Your Trusted Recruitment Partner"
            subtitle="We are committed to helping you find the right international opportunity."
            center
          />
          <div className="home__why-grid">
            {[
              { icon: "🌍", title: "International Reach", desc: "Connections across Dubai, UAE and Singapore for maximum opportunity." },
              { icon: "🤝", title: "End-to-End Support", desc: "We guide you from application all the way through to deployment." },
              { icon: "✅", title: "Thorough Screening", desc: "Carefully matched candidates to the right roles for the best outcomes." },
              { icon: "📋", title: "Documentation Help", desc: "Guidance through all required paperwork and documentation." },
            ].map((item) => (
              <div key={item.title} className="home__why-card">
                <div className="home__why-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
