import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ProcessTimeline from "../components/ProcessTimeline";
import CTASection from "../components/CTASection";
import "./Process.css";
import "./About.css";

export default function Process() {
  useEffect(() => {
    document.title = "Recruitment Process | AGori Solutions";
  }, []);

  return (
    <div className="process">
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__label">How It Works</p>
          <h1 className="page-hero__title">Our Recruitment Process</h1>
          <p className="page-hero__desc">
            A clear, transparent and candidate-friendly process from application to deployment abroad.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <SectionTitle
            label="Step by Step"
            title="Your Journey with AGori Solutions"
            subtitle="We walk alongside you at every stage of your international career journey."
            center
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* FAQ-style section */}
      <section className="section process__faq-section">
        <div className="container">
          <SectionTitle
            label="Common Questions"
            title="What to Expect"
            subtitle="Answers to common questions about our recruitment process."
            center
          />
          <div className="process__faq-grid">
            {[
              {
                q: "How long does the recruitment process take?",
                a: "The timeline varies depending on the position and employer requirements. Typically, from application to deployment, the process can take several weeks to a few months.",
              },
              {
                q: "Is there any fee for candidates?",
                a: "Please contact us directly to understand our fee structure, as it may vary depending on the type of employment and destination country.",
              },
              {
                q: "What documents do I need to prepare?",
                a: "Generally, you will need a valid passport, educational certificates, work experience documents, and relevant trade or professional certificates. Our team will guide you on specific requirements.",
              },
              {
                q: "Which countries do you recruit for?",
                a: "We currently focus on recruitment for positions in Dubai, UAE and Singapore — two of the world's leading international employment markets.",
              },
              {
                q: "Can I apply if I have no prior international experience?",
                a: "Yes. Many positions are open to candidates without prior international experience. What matters most is your skills, qualifications and willingness to work abroad.",
              },
              {
                q: "How will I be notified if I am selected?",
                a: "Our recruitment team will contact shortlisted candidates via phone or email. Please ensure your contact details in your application are accurate and up to date.",
              },
            ].map((item) => (
              <div key={item.q} className="process__faq-card">
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Begin Your Journey?"
        subtitle="Submit your application today and our team will get the process started."
        primaryLabel="Apply Now"
        primaryTo="/apply"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </div>
  );
}
