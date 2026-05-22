import { Link } from "react-router-dom";
import logo from "../assets/egs-software-logo.png";
import "./Footer.css";

const serviceLinks = [
  { to: "/services/website-design", label: "Website Design" },
  { to: "/services/application-dev", label: "Application Development" },
  { to: "/services/ecommerce", label: "eCommerce Solutions" },
  { to: "/services/matrimony", label: "Matrimony Applications" },
  { to: "/services/digital-marketing", label: "Digital Marketing" },
  { to: "/services/media-design", label: "Media Design" },
  { to: "/services/career-training", label: "Career Training" },
  { to: "/services/ai-solutions", label: "AI Solutions" },
];

const companyLinks = [
  { to: "/about", label: "About Us" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/blog", label: "Blog" },
  { to: "/career", label: "Career" },
  { to: "/contact", label: "Contact" },
];

function Footer() {
  const handleNewsletter = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    e.target.rest();
  };
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <Link to="/" className="brand brand-footer">
              <img src={logo} alt="EGS Software Solutions"></img>
              {/* <span className="brand-text" style={{ display: "none" }}>
                EGS Software Solutions
              </span> */}
            </Link>
            <p className="footer-tagline">
              We deliver smart, scalable and result-driven IT solutions that
              help businesses grow in the digital era.
            </p>
            <form className="newsletter" onSubmit={handleNewsletter}>
              <label htmlFor="newsletter-email" className="visually-hidden">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Your Email"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul className="footer-link">
              {serviceLinks.map((e) => (
                <li key={e.to}>
                  <Link to={e.to}>{e.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul className="footer-links">
              {companyLinks.map((c) => (
                <li key={c.to}>
                  <Link to={c.to}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Get In Touch</h4>
            <ul className="footer-contact">
              <li>
                <strong>Phone</strong>
                <br />
                +91 822 000 1005 <br />
                +91 786 7878 231
              </li>
              <li>
                <strong>Email</strong>
                <br />
                info@egssoftwaresolutions.com
              </li>
              <li>
                <strong>Web</strong>
                <br />
                www.egssoftwaresolutions.com
                <br />
                www.liveprojectinternship.com
              </li>
              <li>
                <strong>Address</strong>
                <br /> First floor, Dukes Complex,
                <br />
                Varun Coworking Spaces, 120, Bharathiar Salai,
                <br />
                Opp. RC School, Melapudur,
                <br />
                Cantonment, Tiruchirappalli, Tamil Nadu 620001
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>
              © {new Date().getFullYear()} EGS Software Solutions. All rights
              reserved.
            </p>
            <p>Crafted with care · Innovate. Transform. Grow.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
