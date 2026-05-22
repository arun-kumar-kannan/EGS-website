import "./Gallery.css";
import { Link } from "react-router-dom";
import "./Gallery.css";

import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.png";
import img7 from "../assets/img7.jpeg";
import img8 from "../assets/img8.jpeg";
import { useState } from "react";

const gallery = [
  { id: "1", src: img1, alt: "office" },
  { id: "2", src: img2, alt: "Team" },
  { id: "3", src: img3, alt: "Design" },
  { id: "4", src: img4, alt: "Project" },
  { id: "5", src: img5, alt: "Development" },
  { id: "6", src: img6, alt: "Company" },
  { id: "7", src: img7, alt: "Company" },
  { id: "8", src: img8, alt: "Company" },
];

function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Gallery</h1>
          <p>A glimpse into our workspace, team and the work we love.</p>
          <nav className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Gallery</span>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-grid" data-aos="fade-up">
            {gallery.map((img) => (
              <button
                key={img.id}
                className="gallery-item"
                onClick={() => setLightbox(img)}
              >
                <div className="gallery-placeholder">
                  <i className="fa-regular fa-image"></i>
                  <span>{img.alt}</span>
                </div>
                <img src={img.src} alt={img.alt} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>
            ×
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          ></img>
          <p>{lightbox.alt}</p>
        </div>
      )}
    </>
  );
}

export default Gallery;
