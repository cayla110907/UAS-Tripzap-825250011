import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { serviceItems } from "../../content/siteData.js";

export default function ServiceList() {
  return (
    <section className="service">
      <Photo name="service" className="service-bg" />
      <div className="service-shade" />
      <div className="container service-inner">
        <Appear>
          <HeadingBlock script="Explore" title="What We Offer" light />
        </Appear>
        <div className="service-rings">
          {serviceItems.map((o, i) => (
            <Appear key={o.name} dir="zoom" delay={i * 120}>
              <div className="service-item">
                <div className="service-ring">
                  <i className={`fa-solid ${o.icon}`} />
                </div>
                <h5>{o.name}</h5>
              </div>
            </Appear>
          ))}
        </div>
        <a href="#" className="btn-primary-sea" onClick={(e) => e.preventDefault()}>
          Learn More
        </a>
      </div>
    </section>
  );
}
