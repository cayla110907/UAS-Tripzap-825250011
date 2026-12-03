import { useEffect, useState } from "react";
import Photo from "../Photo.jsx";
import { bannerSlidesAlt } from "../../content/siteData.js";

// Hero Home Two: judul besar kiri-bawah, tombol Discover More + tombol play berputus-putus
export default function HeroAlt() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % bannerSlidesAlt.length), 6000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setIndex((index - 1 + bannerSlidesAlt.length) % bannerSlidesAlt.length);
  const next = () => setIndex((index + 1) % bannerSlidesAlt.length);

  return (
    <section className="hero banner-alt">
      {bannerSlidesAlt.map((s, i) => (
        <div key={s.img} className={`banner-slide ${i === index ? "active" : ""}`}>
          <Photo name={s.img} className="banner-bg" />
          <div className="banner-overlay soft" />
          <div className="container banner-alt-content">
            <h1>{s.title}</h1>
            <p>
              Yachting is one of life's greatest pleasures! We help create unforgettable yacht charters from start to
              finish.
            </p>
            <div className="banner-alt-actions">
              <a href="#" className="btn-clear" onClick={(e) => e.preventDefault()}>
                Discover More
              </a>
              <button className="dash-pulse" aria-label="Play video">
                <i className="fa-solid fa-play" />
              </button>
            </div>
          </div>
        </div>
      ))}
      <button className="arrow arrow-prev frosted" onClick={prev} aria-label="Sebelumnya">
        <i className="fa-solid fa-angle-left" />
      </button>
      <button className="arrow arrow-next frosted" onClick={next} aria-label="Berikutnya">
        <i className="fa-solid fa-angle-right" />
      </button>
    </section>
  );
}
