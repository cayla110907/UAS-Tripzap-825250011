import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import { aboutHighlights } from "../../content/siteData.js";

export default function AboutUs() {
  return (
    <section className="section about">
      <div className="container">
        <div className="row align-items-center gy-4">
          <Appear dir="left" className="col-lg-6">
            <div className="aboutus-img">
              {/* kotak biru di pojok kiri atas sudah menjadi bagian dari gambar about.jpg */}
              <Photo name="about" alt="Captain at the helm" />
            </div>
          </Appear>

          <Appear dir="right" className="col-lg-6">
            <div className="accent-line left">
              <span className="dash" />
              <span className="accent-script">About Us</span>
              <span className="dash" />
            </div>
            <h2 className="aboutus-title">Welcome to Amanus, the best yachting platform</h2>
            <p className="dim">
              Dimply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard
              dummy text ever since thewhen printer took this galleywhen an unknown printer took.
            </p>

            {aboutHighlights.map((p) => (
              <div key={p.title} className="aboutus-point">
                <h5>
                  <span className="round-arrow">
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                  {p.title}
                </h5>
                <p className="dim">{p.text}</p>
              </div>
            ))}

            <a href="#" className="btn-primary-sea" onClick={(e) => e.preventDefault()}>
              View More <i className="fa-solid fa-arrow-right" />
            </a>
          </Appear>
        </div>
      </div>
    </section>
  );
}
