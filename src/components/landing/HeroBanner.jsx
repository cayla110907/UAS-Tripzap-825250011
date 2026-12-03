import { useEffect, useState } from "react";
import Photo from "../Photo.jsx";
import { bannerSlides } from "../../content/siteData.js";

// Slider hero Home: auto-play 6 detik + panah kiri/kanan
export default function HeroBanner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % bannerSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setIndex((index - 1 + bannerSlides.length) % bannerSlides.length);
  const next = () => setIndex((index + 1) % bannerSlides.length);

  return (
    <section className="hero">
      {bannerSlides.map((s, i) => (
        <div key={s.title} className={`banner-slide ${i === index ? "active" : ""}`}>
          <Photo name={s.img} className="banner-bg" />
          <div className="banner-overlay" />
          <div className="banner-content">
            <h1>{s.title}</h1>
            <p>{s.text}</p>
            <a href="#" className="btn-outline-pale" onClick={(e) => e.preventDefault()}>
              Discover More
            </a>
          </div>
        </div>
      ))}
      <button className="arrow arrow-prev" onClick={prev} aria-label="Sebelumnya">
        <i className="fa-solid fa-angle-left" />
      </button>
      <button className="arrow arrow-next" onClick={next} aria-label="Berikutnya">
        <i className="fa-solid fa-angle-right" />
      </button>
    </section>
  );
}
