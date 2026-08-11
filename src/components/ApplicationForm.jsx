import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle, Upload, FileText, CreditCard } from "lucide-react";
import { jobs } from "../data/jobs";
import "./ApplicationForm.css";

export default function ApplicationForm() {
  const [searchParams] = useSearchParams();
  const preselectedJobId = searchParams.get("job");
  const preselectedJob = jobs.find((j) => j.id === parseInt(preselectedJobId));

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    currentLocation: "",
    preferredCountry: preselectedJob ? preselectedJob.country : "",
    jobApplyingFor: preselectedJob ? preselectedJob.title : "",
    qualification: "",
    experience: "",
    skills: "",
    message: "",
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [passportFile, setPassportFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFile = (e, type) => {
    const file = e.target.files[0];
    if (type === "resume") setResumeFile(file);
    else setPassportFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div className="app-form__success">
        <div className="app-form__success-icon">
          <CheckCircle size={48} />
        </div>
        <h2>Application Submitted Successfully!</h2>
        <p>
          Thank you for applying with AGori Solutions. Our recruitment team will review your application
          and contact you within 3-5 business days.
        </p>
        <div className="app-form__success-steps">
          <div className="app-form__success-step">
            <span className="app-form__success-step-num">1</span>
            <span>Application reviewed by our team</span>
          </div>
          <div className="app-form__success-step">
            <span className="app-form__success-step-num">2</span>
            <span>You'll receive an email/call if shortlisted</span>
          </div>
          <div className="app-form__success-step">
            <span className="app-form__success-step-num">3</span>
            <span>Interview scheduling and documentation</span>
          </div>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setSubmitted(false);
            setForm({ fullName: "", phone: "", email: "", currentLocation: "", preferredCountry: "", jobApplyingFor: "", qualification: "", experience: "", skills: "", message: "" });
            setResumeFile(null);
            setPassportFile(null);
          }}
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <form className="app-form" onSubmit={handleSubmit}>
      <div className="app-form__section">
        <h3 className="app-form__section-title">Personal Information</h3>
        <div className="app-form__grid-2">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input type="text" name="fullName" required className="form-input" placeholder="Your full name" value={form.fullName} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input type="tel" name="phone" required className="form-input" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input type="email" name="email" required className="form-input" placeholder="your@email.com" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Current Location *</label>
            <input type="text" name="currentLocation" required className="form-input" placeholder="City, State, Country" value={form.currentLocation} onChange={handleChange} />
          </div>
        </div>
      </div>

      <div className="app-form__section">
        <h3 className="app-form__section-title">Job Preferences</h3>
        <div className="app-form__grid-2">
          <div className="form-group">
            <label className="form-label">Preferred Country *</label>
            <select name="preferredCountry" required className="form-input" value={form.preferredCountry} onChange={handleChange}>
              <option value="">Select Country</option>
              <option value="UAE">Dubai, UAE</option>
              <option value="Singapore">Singapore</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Job Applying For *</label>
            <select name="jobApplyingFor" required className="form-input" value={form.jobApplyingFor} onChange={handleChange}>
              <option value="">Select a Job</option>
              {jobs.map((job) => (
                <option key={job.id} value={job.title}>
                  {job.title} – {job.location}
                </option>
              ))}
              <option value="Open to any">Open to Any Available Position</option>
            </select>
          </div>
        </div>
      </div>

      <div className="app-form__section">
        <h3 className="app-form__section-title">Qualifications & Experience</h3>
        <div className="app-form__grid-2">
          <div className="form-group">
            <label className="form-label">Highest Qualification *</label>
            <select name="qualification" required className="form-input" value={form.qualification} onChange={handleChange}>
              <option value="">Select Qualification</option>
              <option value="No Formal Education">No Formal Education</option>
              <option value="Primary School">Primary School</option>
              <option value="Secondary School (10th)">Secondary School (10th)</option>
              <option value="Higher Secondary (12th)">Higher Secondary (12th)</option>
              <option value="Diploma / ITI">Diploma / ITI</option>
              <option value="Bachelor's Degree">Bachelor's Degree</option>
              <option value="Master's Degree">Master's Degree</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Years of Experience *</label>
            <select name="experience" required className="form-input" value={form.experience} onChange={handleChange}>
              <option value="">Select Experience</option>
              <option value="Fresher / No Experience">Fresher / No Experience</option>
              <option value="Less than 1 Year">Less than 1 Year</option>
              <option value="1-2 Years">1-2 Years</option>
              <option value="3-5 Years">3-5 Years</option>
              <option value="5-10 Years">5-10 Years</option>
              <option value="10+ Years">10+ Years</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Skills / Certifications</label>
          <input type="text" name="skills" className="form-input" placeholder="e.g., MIG Welding, Heavy Vehicle License, First Aid..." value={form.skills} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Additional Message</label>
          <textarea name="message" className="form-input app-form__textarea" placeholder="Tell us anything relevant about your experience or availability..." value={form.message} onChange={handleChange} rows={4} />
        </div>
      </div>

      <div className="app-form__section">
        <h3 className="app-form__section-title">Documents Upload</h3>
        <p className="app-form__upload-note">
          Please upload your documents. Accepted formats: PDF, JPG, PNG (Max 5MB each).
        </p>
        <div className="app-form__uploads">
          {/* Resume Upload */}
          <label className="app-form__upload-area" htmlFor="resume-upload">
            <FileText size={28} className="app-form__upload-icon" />
            <div className="app-form__upload-text">
              {resumeFile ? (
                <><strong>{resumeFile.name}</strong><span>Click to change</span></>
              ) : (
                <><strong>Upload Resume / CV</strong><span>PDF, DOC, or DOCX • Max 5MB</span></>
              )}
            </div>
            <div className="app-form__upload-btn">
              <Upload size={14} />
              {resumeFile ? "Change File" : "Choose File"}
            </div>
            <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" onChange={(e) => handleFile(e, "resume")} style={{ display: "none" }} />
          </label>

          {/* Passport Upload */}
          <label className="app-form__upload-area" htmlFor="passport-upload">
            <CreditCard size={28} className="app-form__upload-icon" />
            <div className="app-form__upload-text">
              {passportFile ? (
                <><strong>{passportFile.name}</strong><span>Click to change</span></>
              ) : (
                <><strong>Upload Passport Copy</strong><span>JPG, PNG, or PDF • Max 5MB</span></>
              )}
            </div>
            <div className="app-form__upload-btn">
              <Upload size={14} />
              {passportFile ? "Change File" : "Choose File"}
            </div>
            <input id="passport-upload" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleFile(e, "passport")} style={{ display: "none" }} />
          </label>
        </div>
      </div>

      <div className="app-form__footer">
        <p className="app-form__disclaimer">
          By submitting this form, you agree to share your information with AGori Solutions for recruitment purposes.
        </p>
        <button type="submit" className="btn-primary app-form__submit">
          Submit Application
        </button>
      </div>
    </form>
  );
}
