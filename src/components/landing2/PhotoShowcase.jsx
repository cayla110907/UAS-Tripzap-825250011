import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import { showcaseImgs } from "../../content/siteData.js";

export default function PhotoShowcase() {
  return (
    <section className="showcase">
      <div className="container">
        <Appear>
          <div className="byline light">
            Latest Model <span />
          </div>
          <h2 className="show-title">Explore the beauty of our exhibition.</h2>
        </Appear>
        <div className="show-grid">
          {showcaseImgs.map((img, i) => (
            <Appear key={img} dir="zoom" delay={i * 100} className={`show-item show-${i + 1}`}>
              <Photo name={img} />
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
