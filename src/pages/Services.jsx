import { useEffect } from "react";
import { Globe2, Users, Briefcase, Calendar, FileText, Plane, CheckCircle } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CTASection from "../components/CTASection";
import "./Services.css";

const services = [
  {
    icon: <Globe2 size={28} />,
    title: "International Recruitment",
    desc: "We source and recruit qualified candidates for positions across Dubai, UAE and Singapore. Our team actively connects job seekers with suitable international opportunities.",
    points: ["Wide reach across key sectors", "Active employer relationships", "Regular job updates"],
    color: "#2563eb",
  },
  {
    icon: <Users size={28} />,
    title: "Candidate Screening",
    desc: "We conduct thorough profile assessments to evaluate candidates' qualifications, experience and suitability before presenting them to employers.",
    points: ["Profile assessment", "Skills evaluation", "Experience verification"],
    color: "#7c3aed",
  },
  {
    icon: <Briefcase size={28} />,
    title: "Job Matching",
    desc: "Rather than applying to every available listing, we carefully match candidates to positions that align with their skills, experience and preferences.",
    points: ["Personalized matching", "Category-based placement", "Location preferences considered"],
    color: "#059669",
  },
  {
    icon: <Calendar size={28} />,
    title: "Interview Coordination",
    desc: "We assist in scheduling and coordinating interviews between candidates and employers, ensuring a smooth and organized interview process.",
    points: ["Interview scheduling", "Preparation guidance", "Feedback communication"],
    color: "#d97706",
  },
  {
    icon: <FileText size={28} />,
    title: "Documentation Guidance",
    desc: "International employment involves specific documentation requirements. Our team provides general guidance to help candidates understand and prepare the necessary paperwork.",
    points: ["Document checklist guidance", "General process overview", "Ongoing communication"],
    color: "#0891b2",
  },
  {
    icon: <Plane size={28} />,
    title: "Deployment Support",
    desc: "As candidates finalize their selection and prepare for departure, we provide support and communication to help ensure a smooth transition to their new international workplace.",
    points: ["Pre-departure communication", "General readiness guidance", "Ongoing support"],
    color: "#dc2626",
  },
];

export default function Services() {
  useEffect(() => {
    document.title = "Our Services | AGori Solutions";
  }, []);

  return (
    <div className="services">
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__label">What We Offer</p>
          <h1 className="page-hero__title">Our Services</h1>
          <p className="page-hero__desc">
            From recruitment to deployment, we provide end-to-end support for your international career journey.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <SectionTitle
            label="How We Help"
            title="Comprehensive Recruitment Services"
            subtitle="Our services are designed to support every candidate throughout their international employment journey."
            center
          />
          <div className="services__grid">
            {services.map((service) => (
              <div
                key={service.title}
                className="service-card"
                style={{ "--svc-color": service.color }}
              >
                <div className="service-card__icon">{service.icon}</div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.desc}</p>
                <ul className="service-card__points">
                  {service.points.map((p) => (
                    <li key={p}>
                      <CheckCircle size={14} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
