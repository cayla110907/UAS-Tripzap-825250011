import Photo from "./Photo.jsx";
import Appear from "./Appear.jsx";
import HeadingBlock from "./HeadingBlock.jsx";
import { crewMembers } from "../content/siteData.js";

// Dipakai di Home dan Home Two
export default function CrewSection() {
  return (
    <section className="section">
      <div className="container">
        <Appear>
          <HeadingBlock script="Our Team" title="Meet Our Excellent Guides" />
        </Appear>
        <div className="row gy-4">
          {crewMembers.map((m, i) => (
            <Appear key={m.name} delay={i * 100} className="col-lg-3 col-md-6">
              <div className="crew-card">
                <div className="crew-img">
                  <Photo name={m.img} alt={m.name} />
                  <span className="crew-tint" />
                  <button className="share-button" aria-label="Share">
                    <i className="fa-solid fa-share-nodes" />
                  </button>
                </div>
                <div className="crew-info">
                  <h5>{m.name}</h5>
                  <small>{m.role}</small>
                </div>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
