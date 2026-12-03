import { useState } from "react";
import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { reviewsAlt, reviewBlurb } from "../../content/siteData.js";

// Slider testimoni: 2 kartu per slide, titik navigasi di bawah
export default function ReviewsAlt() {
  const pages = [reviewsAlt.slice(0, 2), reviewsAlt.slice(2, 4)];
  const [page, setPage] = useState(0);

  return (
    <section className="review-alt">
      <Photo name="testi-two-bg" className="review-bg" />
      <div className="review-shade deep-sea" />
      <div className="container review-inner">
        <Appear>
          <HeadingBlock script="Testimonial" title="What Are Customer Says?" light />
        </Appear>

        <div className="review-slider">
          {pages.map((group, p) => (
            <div key={p} className={`review-page ${p === page ? "active" : ""}`}>
              {group.map((t) => (
                <div key={t.name} className="review-card">
                  <div className="review-left">
                    <Photo name={t.img} className="review-photo" />
                    <div className="rating big">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className="fa-solid fa-star" />
                      ))}
                    </div>
                  </div>
                  <div className="review-right">
                    <p>{reviewBlurb}</p>
                    <h5>{t.name}</h5>
                    <small>{t.date}</small>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="dots">
          {pages.map((_, i) => (
            <button key={i} className={i === page ? "on" : ""} onClick={() => setPage(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
