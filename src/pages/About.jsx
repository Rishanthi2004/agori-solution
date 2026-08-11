import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Target, Eye, CheckCircle, Globe2, Users, Heart, ArrowRight } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CTASection from "../components/CTASection";
import "./About.css";

export default function About() {
  useEffect(() => {
    document.title = "About Us | AGori Solutions";
  }, []);

  return (
    <div className="about">
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__label">Who We Are</p>
          <h1 className="page-hero__title">About AGori Solutions</h1>
          <p className="page-hero__desc">
            A dedicated international recruitment agency committed to connecting skilled professionals
            with quality job opportunities abroad.
          </p>
        </div>
      </div>

      {/* About content */}
      <section className="section">
        <div className="container about__intro">
          <div className="about__intro-text">
            <SectionTitle
              label="Our Story"
              title="Connecting Talent with Global Opportunities"
            />
            <p>
              AGori Solutions is an overseas recruitment company dedicated to helping individuals
              find meaningful employment opportunities in international markets, with a primary focus
              on Dubai, UAE and Singapore.
            </p>
            <p>
              We work with candidates from diverse backgrounds — from skilled tradespeople and
              hospitality professionals to healthcare workers and logistics specialists — helping them
              pursue international careers that can transform their lives.
            </p>
            <p>
              Our recruitment team is committed to a transparent, supportive, and professional
              process, guiding every candidate from the initial application through to their
              successful deployment abroad.
            </p>
            <Link to="/process" className="btn-primary about__learn-more">
              Our Recruitment Process
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="about__intro-visual">
            <div className="about__intro-card">
              <Globe2 size={64} strokeWidth={0.8} />
              <div className="about__intro-highlights">
                {[
                  { num: "2", label: "Countries" },
                  { num: "200+", label: "Openings" },
                  { num: "8+", label: "Categories" },
                ].map((h) => (
                  <div key={h.label} className="about__highlight">
                    <strong>{h.num}</strong>
                    <span>{h.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section about__mv-section">
        <div className="container">
          <div className="about__mv-grid">
            <div className="about__mv-card about__mv-card--mission">
              <div className="about__mv-icon">
                <Target size={28} />
              </div>
              <h2>Our Mission</h2>
              <p>
                To bridge the gap between skilled job seekers and international employers by
                providing a reliable, transparent and supportive recruitment experience. We aim to
                help candidates achieve their career goals while assisting employers in finding the
                right talent for their organizations.
              </p>
            </div>
            <div className="about__mv-card about__mv-card--vision">
              <div className="about__mv-icon">
                <Eye size={28} />
              </div>
              <h2>Our Vision</h2>
              <p>
                To be a trusted and respected overseas recruitment agency known for integrity,
                professionalism and genuine care for the candidates we serve. We envision a world
                where every skilled individual has access to quality international career opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="Why Choose Us"
            title="What Makes AGori Solutions Different"
            subtitle="We focus on building genuine relationships with our candidates and providing real support throughout the journey."
            center
          />
          <div className="about__why-grid">
            {[
              {
                icon: <Heart size={24} />,
                title: "Candidate-First Approach",
                desc: "We genuinely care about the well-being and success of every candidate who comes to us. Your journey matters to us.",
                color: "#ec4899",
              },
              {
                icon: <CheckCircle size={24} />,
                title: "Transparent Process",
                desc: "We believe in honest communication. Candidates are kept informed at every stage of the recruitment process.",
                color: "#10b981",
              },
              {
                icon: <Users size={24} />,
                title: "Dedicated Support Team",
                desc: "Our experienced recruitment consultants are available to guide and assist you throughout your international career journey.",
                color: "#6366f1",
              },
              {
                icon: <Globe2 size={24} />,
                title: "International Network",
                desc: "We maintain active connections across job markets in Dubai, UAE and Singapore to bring you current and relevant opportunities.",
                color: "#f59e0b",
              },
              {
                icon: <Target size={24} />,
                title: "Targeted Job Matching",
                desc: "We carefully match candidate profiles to suitable positions rather than sending applications to every available opening.",
                color: "#06b6d4",
              },
              {
                icon: <Eye size={24} />,
                title: "End-to-End Guidance",
                desc: "From your initial application to your deployment abroad, we provide guidance and support every step of the way.",
                color: "#7c3aed",
              },
            ].map((item) => (
              <div key={item.title} className="about__why-card" style={{ "--item-color": item.color }}>
                <div className="about__why-icon">{item.icon}</div>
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
