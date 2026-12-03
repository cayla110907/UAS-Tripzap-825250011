import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { advantageList } from "../../content/siteData.js";

export default function Advantages() {
  return (
    <section className="section">
      <div className="container">
        <Appear>
          <HeadingBlock script="What We Do" title="Whay Choose US" />
        </Appear>
        <div className="row gy-3">
          {advantageList.map((w, i) => (
            <Appear key={w.title + i} delay={(i % 3) * 100} className="col-lg-4 col-md-6">
              <div className="merit-card">
                <span className="merit-icon">
                  <i className={`fa-solid ${w.icon}`} />
                </span>
                <div>
                  <h5>{w.title}</h5>
                  <p>Perfectly simple &amp; easy to in our hour, when our ...</p>
                </div>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
