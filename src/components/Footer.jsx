import { Link } from "react-router-dom";
import { Globe, Phone, Mail, MapPin, Share2, AtSign, Link2, Globe2, ArrowRight } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <div className="footer__logo-icon">
                <Globe size={20} />
              </div>
              <div>
                <div className="footer__logo-main">AGori</div>
                <div className="footer__logo-sub">SOLUTIONS</div>
              </div>
            </Link>
            <p className="footer__tagline">
              Connecting talented professionals with international opportunities in Dubai & Singapore.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social" aria-label="Facebook"><Share2 size={16} /></a>
              <a href="#" className="footer__social" aria-label="Twitter"><AtSign size={16} /></a>
              <a href="#" className="footer__social" aria-label="LinkedIn"><Link2 size={16} /></a>
              <a href="#" className="footer__social" aria-label="Instagram"><Globe2 size={16} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__links">
              {[
                { to: "/", label: "Home" },
                { to: "/jobs", label: "Browse Jobs" },
                { to: "/about", label: "About Us" },
                { to: "/services", label: "Our Services" },
                { to: "/process", label: "How It Works" },
                { to: "/contact", label: "Contact Us" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer__link">
                    <ArrowRight size={12} />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div className="footer__col">
            <h4 className="footer__col-title">Destinations</h4>
            <ul className="footer__links">
              <li><Link to="/jobs?country=UAE" className="footer__link"><ArrowRight size={12} />Dubai, UAE</Link></li>
              <li><Link to="/jobs?country=Singapore" className="footer__link"><ArrowRight size={12} />Singapore</Link></li>
            </ul>
            <h4 className="footer__col-title" style={{ marginTop: "24px" }}>Job Categories</h4>
            <ul className="footer__links">
              {["Construction", "Hospitality", "Driving", "Technical", "Healthcare"].map((c) => (
                <li key={c}>
                  <Link to={`/jobs?category=${c}`} className="footer__link">
                    <ArrowRight size={12} />
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact Info</h4>
            <ul className="footer__contact">
              <li>
                <Phone size={16} className="footer__contact-icon" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li>
                <Mail size={16} className="footer__contact-icon" />
                <span>info@agori-solutions.com</span>
              </li>
              <li>
                <MapPin size={16} className="footer__contact-icon" />
                <span>India</span>
              </li>
            </ul>
            <Link to="/apply" className="btn-primary footer__cta">
              Apply Now
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {currentYear} AGori Solutions. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
