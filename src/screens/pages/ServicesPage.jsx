import PageHeader from "../../components/shared/PageHeader.jsx";
import CallToActionBand from "../../components/shared/CallToActionBand.jsx";
import Appear from "../../components/Appear.jsx";
import HeadingBlock from "../../components/HeadingBlock.jsx";
import PricingPlans from "../../components/shared/PricingPlans.jsx";
import { pageBanners, serviceOffers, processSteps } from "../../content/pageData.js";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Everything you need for a day or a month on the water."
        bannerPicture={pageBanners.services}
        breadcrumbTrail={[{ label: "Services" }]}
      />

      <section className="section">
        <div className="container">
          <Appear>
            <HeadingBlock script="What We Offer" title="Services Built Around You" />
          </Appear>
          <div className="row gy-4">
            {serviceOffers.map((service, index) => (
              <Appear key={service.title} delay={(index % 3) * 120} className="col-lg-4 col-md-6">
                <div className="perk-card">
                  <span className="perk-corner" />
                  <i className={`fa-solid ${service.icon} perk-icon`} />
                  <h4>{service.title}</h4>
                  <p className="dim">{service.text}</p>
                </div>
              </Appear>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sea-soft">
        <div className="container">
          <Appear>
            <HeadingBlock script="How It Works" title="Four Steps To Set Sail" />
          </Appear>
          <div className="row gy-4">
            {processSteps.map((step, index) => (
              <Appear key={step.title} delay={index * 100} className="col-lg-3 col-md-6">
                <div className="step-card">
                  <span className="step-number">{index + 1}</span>
                  <h5>{step.title}</h5>
                  <p className="dim">{step.text}</p>
                </div>
              </Appear>
            ))}
          </div>
        </div>
      </section>

      <PricingPlans />
      <CallToActionBand
        title="Not sure which service fits?"
        text="Our team will build a plan around your group, dates and budget."
        buttonLabel="Talk To Us"
        buttonTo="/contact"
      />
    </>
  );
}
