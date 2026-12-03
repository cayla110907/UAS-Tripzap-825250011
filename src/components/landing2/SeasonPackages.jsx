import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { seasonDeals } from "../../content/siteData.js";

export default function SeasonPackages() {
  return (
    <section className="section bg-sea-soft">
      <div className="container">
        <Appear>
          <HeadingBlock script="Book Today" title="Yacht & Boats For All Seasons" />
        </Appear>
        <div className="row gy-3">
          {seasonDeals.map((s, i) => (
            <Appear key={s.name} delay={(i % 2) * 120} className="col-lg-6">
              <div className="pack-card">
                <div className="pack-img">
                  <Photo name={s.img} alt={s.name} />
                  <button className="love-ico" aria-label="Favorit">
                    <i className="fa-regular fa-heart" />
                  </button>
                </div>
                <div className="pack-body">
                  <div className="pack-top">
                    <small>{s.place}</small>
                    <span>
                      <i className="fa-solid fa-star" /> 4.5/5
                    </span>
                  </div>
                  <h5>{s.name}</h5>
                  <p>12 Guests . 6 Beds . 2 Cabins . 1 Bathroom</p>
                  <div className="pack-foot">
                    <strong>${s.price} / week</strong>
                    <a href="#" className="btn-primary-sea small" onClick={(e) => e.preventDefault()}>
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
