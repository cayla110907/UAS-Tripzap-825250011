import Photo from "../Photo.jsx";
import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { reviewsMain } from "../../content/siteData.js";

export default function ReviewsMain() {
  return (
    <section className="review-main">
      <Photo name="review-bg" className="review-bg" />
      <div className="review-shade light" />
      <div className="container review-inner">
        <Appear>
          <HeadingBlock script="Testimonials" title="The Best Days Are Spent" light />
        </Appear>
        <div className="row gy-4">
          {reviewsMain.map((t, i) => (
            <Appear key={t.name} delay={i * 120} className="col-md-4">
              <div className="review-item">
                <p>Your appreciation means the world to us, and we're delighted that you enjoyed your charter</p>
                <Photo name={t.img} className="review-avatar" />
                <h5>{t.name}</h5>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
