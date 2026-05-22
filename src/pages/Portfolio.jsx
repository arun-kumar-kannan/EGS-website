import { Link } from "react-router-dom";
import { portfolioItems } from "../Data/siteData";
import "./Portfolio.css";
import { useState } from "react";

const region = ["All", ...new Set(portfolioItems.map((e) => e.region))];
function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? portfolioItems
      : portfolioItems.filter((e) => e.region === filter);
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Our Portfolio</h1>
          <p>
            A selection of the work we're most proud of — from MVPs to
            enterprise platforms.
          </p>
          <nav className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Portfolio</span>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="portfolio-filters">
            {region.map((e) => (
              <button
                key={e}
                className={`filter-btn ${filter === e ? "active" : ""}`}
                onClick={() => setFilter(e)}
              >
                {e}
              </button>
            ))}
          </div>

          <div className="portfolio-grid">
            {filtered.map((e) => (
              <article key={e.id} className="portfolio-card">
                <div className="portfolio-card-body">
                  <span className="post-cat">{e.region}</span>
                  <h3>{e.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner" data-aos="fade-up">
            <h2>Imagine your project here next</h2>
            <p>Let's build something you'll be proud to show off.</p>
            <Link to="/contact" className="btn btn-light">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Portfolio;
