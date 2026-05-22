import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/egs-software-logo.png";
import "./Header.css";

const services = [
  {
    href: "/services/website-design",
    label: "Website Design",
    desc: "Modern, responsive websites for your brand",
    color: "pink",
  },
  {
    href: "/services/application-dev",
    label: "Application Development",
    desc: "Custom web and mobile applications",
    color: "blue",
  },
  {
    href: "/services/ecommerce",
    label: "eCommerce Solutions",
    desc: "Powerful online store platforms",
    color: "pink",
  },
  {
    href: "/services/matrimony",
    label: "Matrimony Applications",
    desc: "Feature-rich matchmaking platforms",
    color: "blue",
  },
  {
    href: "/services/digital-marketing",
    label: "Digital Marketing",
    desc: "Result-driven brand growth",
    color: "pink",
  },
  {
    href: "/services/media-design",
    label: "Media Design",
    desc: "Creative designs that leave a lasting impression",
    color: "blue",
  },
  {
    href: "/services/ai-solutions",
    label: "AI Solutions",
    desc: "Intelligent automation solutions",
    color: "pink",
  },
  {
    href: "/services/career-training",
    label: "Career Training",
    desc: "Freshers to Experience Career Program",
    color: "blue",
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const closeMenu = () => {
    setMenuOpen(false);
    setMegaOpen(false);
  };

  return (
    <>
      <header
        className={`site-header ${scrolled ? "is-scrolled" : ""}`}
        id="site-header"
      >
        <div className="container header-inner">
          <Link to="/" className="brand" onClick={closeMenu}>
            <img src={logo} alt="" />
          </Link>

          <button
            className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
            id="nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav
            className={`primary-nav ${menuOpen ? "is-open" : ""}`}
            id="primary-nav"
          >
            <ul>
              <li>
                <NavLink to="/" onClick={closeMenu}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" onClick={closeMenu}>
                  About
                </NavLink>
              </li>

              <li className={`has-mega ${megaOpen ? "is-open-sub" : ""}`}>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    setMegaOpen(!megaOpen);
                  }}
                >
                  Services <span>▾</span>
                </a>

                <div className="mega-menu">
                  {services.map((e) => (
                    <Link key={e.href} to={e.href} onClick={closeMenu}>
                      <span className={`mega-icon mega-${e.color}`}>
                        <svg
                          viewBox="0 0 24 24"
                          stroke="white"
                          strokeWidth="2"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="3" width="7" height="7" />
                          <rect x="14" y="3" width="7" height="7" />
                          <rect x="3" y="14" width="7" height="7" />
                          <rect x="14" y="14" width="7" height="7" />
                        </svg>
                      </span>
                      <span>
                        <strong>{e.label}</strong>
                        <em>{e.desc}</em>
                      </span>
                    </Link>
                  ))}
                </div>
              </li>
              <li>
                <NavLink to="/portfolio" onClick={closeMenu}>
                  Portfolio
                </NavLink>
              </li>
              <li>
                <NavLink to="/blog" onClick={closeMenu}>
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink to="/career" onClick={closeMenu}>
                  Career
                </NavLink>
              </li>
              <li>
                <NavLink to="/gallery" onClick={closeMenu}>
                  Gallery
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" onClick={closeMenu}>
                  Contact
                </NavLink>
              </li>
              <li className="nav-cta-li">
                <NavLink to="/contact" className="nav-cta" onClick={closeMenu}>
                  Get a Quote
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
export default Header;
