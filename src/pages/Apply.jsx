import { useEffect } from "react";
import { ClipboardList } from "lucide-react";
import ApplicationForm from "../components/ApplicationForm";
import "./Apply.css";
import "./About.css";

export default function Apply() {
  useEffect(() => {
    document.title = "Apply Now | AGori Solutions";
  }, []);

  return (
    <div className="apply">
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__label">Start Your Journey</p>
          <h1 className="page-hero__title">Apply Now</h1>
          <p className="page-hero__desc">
            Complete the application form below and our recruitment team will review your profile
            and get in touch with you.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container apply__body">
          <div className="apply__sidebar">
            <div className="apply__sidebar-card">
              <div className="apply__sidebar-icon">
                <ClipboardList size={28} />
              </div>
              <h3>Before You Apply</h3>
              <ul className="apply__sidebar-list">
                <li>Ensure your contact details are correct</li>
                <li>Have your resume/CV ready to upload</li>
                <li>Have a scanned copy of your passport</li>
                <li>List all relevant skills and certifications</li>
                <li>Review available jobs before applying</li>
              </ul>
            </div>

            <div className="apply__sidebar-notice">
              <strong>📞 Need Help?</strong>
              <p>Contact our team at <strong>+91 XXXXX XXXXX</strong> or email <strong>info@agori-solutions.com</strong> for assistance with your application.</p>
            </div>
          </div>

          <div className="apply__form-wrap">
            <div className="apply__form-card">
              <h2 className="apply__form-title">Job Application Form</h2>
              <p className="apply__form-sub">All fields marked with * are required.</p>
              <ApplicationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
