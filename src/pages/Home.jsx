import Testimonials from "../component/Testimonial";
import { Link } from "react-router-dom";
import { services, stats, blogPosts } from "../Data/siteData";
import "./Home.css";

const features = [
  {
    icon: "fa-bolt",
    title: "Fast Delivery",
    desc: "Most projects live within 2–4 weeks.",
  },
  {
    icon: "fa-shield-halved",
    title: "Secure & Scalable",
    desc: "Built with security and future growth in mind.",
  },
  {
    icon: "fa-headset",
    title: "24/7 Support",
    desc: "We're reachable when you need us most.",
  },
  {
    icon: "fa-chart-line",
    title: "Results Driven",
    desc: "We measure success by your business outcomes.",
  },
];

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="section-eyebrow">
              IT Solutions · Trichy & Beyond
            </span>
            <h1 className="hero-title">
              Innovate.
              <br />
              <span className="hero-highlight">Transform.</span>
              <br />
              Grow.
            </h1>
            <p className="hero-desc">
              EGS Software Solutions delivers smart, scalable, result-driven IT
              solutions — web design, app development, eCommerce, digital
              marketing and more.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start a Project
              </Link>
              <Link to="/portfolio" className="btn btn-outline">
                See Our Work
              </Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden>
            <div className="hero-blob">
              <span>
                200+
                <br />
                Projects
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <span className="section-eyebrow">What We Do</span>
            <h2>Services Built for Real Business Growth</h2>
            <p>
              From first idea to live product — we cover every digital
              touchpoint your business needs.
            </p>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <Link key={s.id} to={s.href} className="service-card">
                <span className={`service-icon service-icon-${s.color}`}>
                  <i className={`fa-solid ${s.icon}`}></i>
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="service-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="container stats-inner">
          {stats.map((s) => (
            <div key={s.label} className="stat-item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-soft">
        <div className="container why-grid">
          <div className="why-text" data-aos="fade-up">
            <span className="section-eyebrow">Why EGS?</span>
            <h2>Your Vision, Our Execution</h2>
            <p>
              We don't just build websites — we build growth engines. Every
              project starts with understanding your business goals, not
              templates.
            </p>
            <ul className="why-list">
              <li>
                <i className="fa-solid fa-check"></i> Dedicated project manager
                from day one
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Clean, documented,
                handover-ready code
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Post-launch support and
                maintenance
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Transparent pricing — no
                hidden costs
              </li>
            </ul>
            <Link
              to="/about"
              className="btn btn-dark"
              style={{ marginTop: "24px" }}
            >
              Learn About Us
            </Link>
          </div>

          <div className="why-features" data-aos="fade-up">
            {features.map((f) => (
              <div className="features-pill" key={f.title}>
                <i className={`fa-solid ${f.icon}`}></i>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="section">
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <span className="section-eyebrow">From The Blog</span>
            <h2>Insights, Tips &amp; Stories</h2>
            <p>
              Long-form thinking from our team on web, mobile, growth and
              design.
            </p>
          </div>
          <div className="cards-grid">
            {blogPosts.map((post) => (
              <article key={post.id} className="post-card reveal">
                <Link to={`/blog/${post.slug}`} className="post-thumb">
                  <img
                    src={post.image}
                    alt={post.title}
                    onError={(e) => {
                      e.target.style.background = "var(--c-soft)";
                      e.target.style.height = "180px";
                    }}
                  />
                </Link>
                <div className="post-body">
                  <span className="post-cat">{post.cat}</span>
                  <h3>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="post-meta">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <Link to="/blog" className="btn btn-dark">
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner" data-aos="fade-up">
            <h2>Ready to grow your business in the digital era?</h2>
            <p>
              Tell us about your idea and we'll get back within one working day
              with a clear plan and a fair quote.
            </p>
            <Link to="/contact" className="btn btn-light">
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
