import { Link } from "react-router-dom";
import { blogPosts } from "../Data/siteData";
import "./Blog.css";

function Blog() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Blog</h1>
          <p>
            Insights, tips and stories from our team on web, mobile, growth and
            design.
          </p>
          <nav className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Blog</span>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards-grid">
            {blogPosts.map((blog) => (
              <article key={blog.id} className="post-card">
                <Link to={`/blog/${blog.slug}`} className="post-thumb">
                  <img src={blog.image} alt={blog.title} />
                </Link>

                <div className="post-body">
                  <span className="post-cat">{blog.cat}</span>
                  <h3>
                    <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
                  </h3>
                  <p>{blog.excerpt}</p>
                  <div className="post-meta">
                    <span>{blog.date}</span>
                    <span>{blog.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
5;

export default Blog;
