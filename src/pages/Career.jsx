import { Link } from "react-router-dom";
import { careerJobs } from "../Data/siteData";
import "./Career.css";

function Career() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Career</h1>
          <p>We're growing fast. Come build the future of digital with us.</p>
          <nav className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Career</span>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <span className="section-eyebrow">Open Position</span>
            <h2>Find Your Role</h2>
            <p>
              We look for curious, passionate people who care about great work.
            </p>
          </div>
          <div className="jobs-list">
            {careerJobs.map((job) => (
              <div key={job.id} className="job-card" data-aos="fade-up">
                <div className="job-info">
                  <h3>{job.title}</h3>
                  <div className="job-tags">
                    <span className="job-tag">{job.type}</span>
                    <span className="job-tag">{job.exp}</span>
                    <span className="job-tag location">
                      <i className="fa-solid fa-location-dot"></i>{" "}
                      {job.location}
                    </span>
                  </div>
                </div>
                <Link to="/contact" className="btn btn-primary">
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
          <div className="career-note" data-aos="fade-up">
            <i className="fa-solid fa-envelope"></i>
            <p>
              Don't see your role? Send your CV to{" "}
              <strong>info@egssoftwaresolutions.com</strong> and we'll keep it
              on file.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-banner" data-aos="fade-up">
            <h2>We'd love to have you on board</h2>
            <p>
              Great work culture, real projects, real learning. Apply today.
            </p>
            <Link to="/contact" className="btn btn-light">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Career;
