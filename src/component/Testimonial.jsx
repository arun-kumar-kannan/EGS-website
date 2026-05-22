import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Testimonial.css";
import { testimonials } from "../Data/siteData";

function Testimonials() {
  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">What Clients Say</span>

          <h2>Real Stories, Real Results</h2>
        </div>
        <div className="testimonial-carousel">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            loop={true}
            spaceBetween={30}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="testimonial-card">
                  <p className="testimonial-quote">"{t.quote}"</p>

                  <div className="testimonial-rating">
                    {"★".repeat(t.rating)}
                  </div>

                  <h3 className="testimonial-name">{t.name}</h3>

                  <span className="testimonial-role">{t.role}</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
