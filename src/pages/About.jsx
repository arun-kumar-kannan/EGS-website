import { Link } from "react-router-dom";
import { stats } from "../Data/siteData";
import "./About.css";

const aside = [
  {
    icon: "fa-bullseye",
    title: "Mission",
    desc: "Deliver smart, scalable IT solutions that create measurable business impact.",
  },
  {
    icon: "fa-eye",
    title: "Vision",
    desc: "To be the most trusted digital partner for businesses across South India.",
  },
  {
    icon: "fa-gem",
    title: "Values",
    desc: "Transparency, quality craftsmanship, and long-term client relationships.",
  },
];

function About() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>About EGS Software Solutions</h1>
          <p>
            We are a team of designers, developers and digital strategists
            passionate about helping businesses grow online.
          </p>
          <nav className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About</span>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="body" data-aos="fade-up">
            <span className="section-eyebrow">Our Story</span>
            <h2>Built for Businesses That Mean Business</h2>
            <p>
              EGS Software Solutions was founded with a single mission — to make
              enterprise-grade digital solutions accessible to every business,
              regardless of size. From startups to established enterprises in
              Trichy and beyond, we've delivered over 200 projects across
              industries.
            </p>
            <p>
              Our strength lies in combining great design with robust
              engineering. Every line of code we write, every pixel we design,
              serves your business goal.
            </p>
            <Link
              to="/contact"
              className="btn btn-primary"
              style={{ marginTop: "24px" }}
            >
              Work With Us
            </Link>
          </div>

          <div className="about-values" data-aos="fade-up">
            {aside.map((e) => (
              <div key={e.title} className="value-card">
                <i className={`fa-solid ${e.icon}`}></i>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <span className="section-eyebrow">By The Numbers</span>
            <h2>Results We're Proud Of</h2>
          </div>
          <div className="about-stats">
            {stats.map((s) => (
              <div key={s.label} className="about-stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner" data-aos="fade-up">
            <h2>Ready to start your digital journey?</h2>
            <p>
              Let's have a conversation about your goals — no hard sell, just
              honest advice.
            </p>
            <Link to="/contact" className="btn btn-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
export default About;
