import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import "./ContactForm.css";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", subject: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form__success">
        <div className="contact-form__success-icon">
          <CheckCircle size={40} />
        </div>
        <h3>Message Sent!</h3>
        <p>Thank you for reaching out. We will get back to you as soon as possible.</p>
        <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input
            type="text"
            name="name"
            required
            className="form-input"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input
            type="email"
            name="email"
            required
            className="form-input"
            placeholder="your@email.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="contact-form__row">
        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input
            type="tel"
            name="phone"
            className="form-input"
            placeholder="+91 XXXXX XXXXX"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Subject *</label>
          <input
            type="text"
            name="subject"
            required
            className="form-input"
            placeholder="How can we help?"
            value={form.subject}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Message *</label>
        <textarea
          name="message"
          required
          className="form-input contact-form__textarea"
          placeholder="Tell us more about your inquiry..."
          value={form.message}
          onChange={handleChange}
          rows={5}
        />
      </div>

      <button type="submit" className="btn-primary contact-form__submit">
        <Send size={16} />
        Send Message
      </button>
    </form>
  );
}
