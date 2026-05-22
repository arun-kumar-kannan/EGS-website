import { Link } from "react-router-dom";
import "./Contact.css";
import { useState } from "react";

const services = [
  "Website Design",
  "Application Development",
  "eCommerce Solutions",
  "Matrimony Applications",
  "Digital Marketing",
  "Media Design",
  "Other",
];

const contactInfo = [
  {
    icon: "fa-phone",
    title: "Phone",
    body: "+91 822 000 1005 , +91 786 7878 231",
  },
  {
    icon: "fa-envelope",
    title: "Email",
    body: "info@egssoftwaresolutions.com",
  },
  {
    icon: "fa-location-dot",
    title: "Address – Hub 1",
    body: "No:9/49-1, JANAKI AMMAL COLONY, 9th CROSS AMMAIYAPPA NAGAR, VAYALUR MAIN ROAD, TRICHY-620017, TAMILNADU",
  },
  {
    icon: "fa-building",
    title: "Address – Hub 2",
    body: "First floor, Dukes Complex, Varun Coworking Spaces, 120 Bharathiar Salai, Opp. RC School, Melapudur, Cantonment, Tiruchirappalli, TN 620001",
  },
  {
    icon: "fa-clock",
    title: "Working Hours",
    body: "Monday – Saturday · 9:30 AM – 7:00 PM IST",
  },
];

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted :", form);
    setSent(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      service: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>
            Tell us about your idea — we'll come back with a clear plan and an
            honest quote within one working day.
          </p>
          <nav className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-col">
              <h2>Send us a message</h2>
              <p>
                Fill in the form and our team will get back within 24 hours.
              </p>
              {sent && (
                <div className="form-success">
                  <i className="fa-solid fa-circle-check"></i>
                  Message sent! We'll reply within one working day.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-row cols-2">
                  <div className="field">
                    <label htmlFor="name"> Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="text"
                      name="email"
                      id="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="form-row cols-2">
                  <div className="field">
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="service">Service of Interest</label>
                    <select
                      name="service"
                      id="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">select a service...</option>
                      {services.map((e) => (
                        <option key={e} value={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      value={form.subject}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="messages">Messages *</label>
                    <textarea
                      name="message"
                      id="message"
                      value={form.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
              </form>
            </div>

            <aside className="contact-info">
              <h3>Contact Information</h3>
              <p>Prefer email or a quick call? Reach us directly below.</p>
              {contactInfo.map((info) => (
                <div key={info.title} className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className={`fa-solid ${info.icon}`}></i>
                  </div>
                  <div>
                    <strong>{info.title}</strong>
                    <p>{info.body}</p>
                  </div>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
