import { useEffect } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import ContactForm from "../components/ContactForm";
import SectionTitle from "../components/SectionTitle";
import "./Contact.css";
import "./About.css";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us | AGori Solutions";
  }, []);

  return (
    <div className="contact">
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__label">Get In Touch</p>
          <h1 className="page-hero__title">Contact Us</h1>
          <p className="page-hero__desc">
            Have questions about our services or a specific job opening? We would love to hear from you.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container contact__body">
          {/* Left: contact info */}
          <div className="contact__info">
            <SectionTitle
              label="Reach Out"
              title="We Are Here to Help"
              subtitle="Our team is ready to answer your questions and guide you through the recruitment process."
            />

            <div className="contact__info-cards">
              <div className="contact__info-card">
                <div className="contact__info-icon">
                  <Phone size={22} />
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 XXXXX XXXXX</p>
                  <span>Mon – Sat, 9am – 6pm</span>
                </div>
              </div>

              <div className="contact__info-card">
                <div className="contact__info-icon contact__info-icon--mail">
                  <Mail size={22} />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>info@agori-solutions.com</p>
                  <span>We'll respond within 24 hours</span>
                </div>
              </div>

              <div className="contact__info-card">
                <div className="contact__info-icon contact__info-icon--loc">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>India</p>
                  <span>Contact us for office details</span>
                </div>
              </div>

              <div className="contact__info-card">
                <div className="contact__info-icon contact__info-icon--chat">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h4>WhatsApp</h4>
                  <p>+91 XXXXX XXXXX</p>
                  <span>Quick response via WhatsApp</span>
                </div>
              </div>
            </div>

            <div className="contact__hours">
              <Clock size={16} />
              <span><strong>Office Hours:</strong> Monday to Saturday, 9:00 AM – 6:00 PM IST</span>
            </div>
          </div>

          {/* Right: form */}
          <div className="contact__form-wrap">
            <div className="contact__form-card">
              <h3 className="contact__form-title">Send Us a Message</h3>
              <p className="contact__form-sub">Fill in the form below and we will get back to you as soon as possible.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
