import { Link } from "react-router-dom";
import PageHeader from "../../components/shared/PageHeader.jsx";
import Picture from "../../components/shared/Picture.jsx";
import CallToActionBand from "../../components/shared/CallToActionBand.jsx";
import Appear from "../../components/Appear.jsx";
import HeadingBlock from "../../components/HeadingBlock.jsx";
import StatsRow from "../../components/landing/StatsRow.jsx";
import KeyFeatures from "../../components/landing/KeyFeatures.jsx";
import CrewSection from "../../components/CrewSection.jsx";
import ReviewsMain from "../../components/landing/ReviewsMain.jsx";
import { pageBanners, aboutMilestones, aboutValues } from "../../content/pageData.js";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Thirteen years of putting guests on the water with people who love it."
        bannerPicture={pageBanners.about}
        breadcrumbTrail={[{ label: "About Us" }]}
      />

      <section className="section">
        <div className="container">
          <div className="row align-items-center gy-4">
            <Appear dir="left" className="col-lg-6">
              <div className="aboutus-img">
                <Picture source={{ localName: "about" }} alt="Captain at the helm" />
              </div>
            </Appear>
            <Appear dir="right" className="col-lg-6">
              <div className="accent-line left">
                <span className="dash" />
                <span className="accent-script">Our Story</span>
                <span className="dash" />
              </div>
              <h2 className="aboutus-title">We help you travel the world by water</h2>
              <p className="dim">
                TripZap started with one sailing yacht and a captain who wanted to share his coast. Today our platform
                connects guests with more than 900 vessels, each checked by our team and crewed by licensed
                professionals.
              </p>
              <ul className="check-list">
                {aboutValues.map((valueText) => (
                  <li key={valueText}>
                    <span className="round-arrow"><i className="fa-solid fa-check" /></span>
                    {valueText}
                  </li>
                ))}
              </ul>
              <Link to="/yachts" className="btn-primary-sea">
                Browse Our Yachts <i className="fa-solid fa-arrow-right" />
              </Link>
            </Appear>
          </div>
        </div>
      </section>

      <StatsRow />

      <section className="section bg-gray-soft">
        <div className="container">
          <Appear>
            <HeadingBlock script="Our Journey" title="How We Got Here" />
          </Appear>
          <div className="timeline">
            {aboutMilestones.map((milestone, index) => (
              <Appear key={milestone.year} delay={index * 100} dir={index % 2 === 0 ? "left" : "right"} className="timeline-entry">
                <span className="timeline-year">{milestone.year}</span>
                <div className="timeline-card">
                  <h5>{milestone.title}</h5>
                  <p className="dim">{milestone.text}</p>
                </div>
              </Appear>
            ))}
          </div>
        </div>
      </section>

      <KeyFeatures />
      <CrewSection />
      <ReviewsMain />
      <CallToActionBand
        title="Ready for your next voyage?"
        text="Tell us where you want to go and we will find the right yacht."
        buttonLabel="Contact Us"
        buttonTo="/contact"
      />
    </>
  );
}
