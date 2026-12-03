import { useState } from "react";
import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import { altArticles } from "../../content/siteData.js";

// Carousel blog: tampil 3 kartu, geser 1 kartu setiap klik titik / otomatis
export default function ArticlesAlt() {
  const [start, setStart] = useState(0);
  const maxStart = altArticles.length - 3;
  const visible = altArticles.slice(start, start + 3);

  return (
    <section className="section">
      <div className="container">
        <Appear>
          <div className="byline">
            Latest Blog <span />
          </div>
          <h2 className="post-alt-title">Recent blog &amp; articles</h2>
        </Appear>

        <div className="row gy-4">
          {visible.map((b) => (
            <div key={b.title} className="col-lg-4 col-md-6 post-fade">
              <div className="post-card">
                <div className="post-img">
                  <Photo name={b.img} alt={b.title} />
                </div>
                <div className="post-body">
                  <span className="post-tag">tripzap</span>
                  <h5>{b.title}</h5>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Read More <i className="fa-solid fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="dots dark">
          {Array.from({ length: maxStart + 1 }).map((_, i) => (
            <button key={i} className={i === start ? "on" : ""} onClick={() => setStart(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
