import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { yachtList } from "../../content/siteData.js";

export default function YachtLineup() {
  return (
    <section className="section">
      <div className="container">
        <Appear>
          <HeadingBlock script="For Sale & Rent" title="Fleet of Luxury Boats" />
        </Appear>

        <div className="row gy-4 justify-content-center">
          {yachtList.map((boat, i) => (
            <Appear key={boat.name} delay={i * 120} className="col-lg-4 col-md-6">
              <div className="yacht-card">
                <div className="yacht-img">
                  <Photo name={boat.img} alt={boat.name} />
                </div>
                <div className="yacht-body">
                  <h4>{boat.name}</h4>
                  <div className="rating">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <i key={n} className="fa-solid fa-star" />
                    ))}
                    <span> (5.00 Rating)</span>
                  </div>
                  <div className="yacht-foot">
                    <div>
                      <small>From</small>
                      <div className="price">$10 - $300</div>
                    </div>
                    <a href="#" className="btn-reserve" onClick={(e) => e.preventDefault()}>
                      Book Now <i className="fa-solid fa-arrow-right" />
                    </a>
                  </div>
                </div>
              </div>
            </Appear>
          ))}
        </div>

        <div className="text-center mt-5">
          <a href="#" className="btn-outline-sea" onClick={(e) => e.preventDefault()}>
            View All Yachts
          </a>
        </div>
      </div>
    </section>
  );
}
