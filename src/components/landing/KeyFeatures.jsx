import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { featureItems } from "../../content/siteData.js";

export default function KeyFeatures() {
  return (
    <section className="section">
      <div className="container">
        <Appear>
          <HeadingBlock script="Basic Features" title="Our Way to Success" />
        </Appear>
        <div className="row gy-4 perk-row">
          {featureItems.map((f, i) => (
            <Appear key={f.title} delay={(i % 3) * 120} className="col-lg-4 col-md-6">
              <div className="perk-card">
                <span className="perk-corner" />
                <i className={`fa-solid ${f.icon} perk-icon`} />
                <h4>{f.title}</h4>
                <p className="dim">{f.text}</p>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
