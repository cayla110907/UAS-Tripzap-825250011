import PageHeader from "../../components/shared/PageHeader.jsx";
import DestinationCard from "../../components/shared/DestinationCard.jsx";
import CallToActionBand from "../../components/shared/CallToActionBand.jsx";
import Appear from "../../components/Appear.jsx";
import HeadingBlock from "../../components/HeadingBlock.jsx";
import { pageBanners, destinations } from "../../content/pageData.js";

export default function DestinationsPage() {
  return (
    <>
      <PageHeader
        title="Popular Destinations"
        subtitle="From alpine lakes to desert coastlines, pick where the water takes you."
        bannerPicture={pageBanners.destinations}
        breadcrumbTrail={[{ label: "Destinations" }, { label: "Popular Destinations" }]}
      />

      <section className="section">
        <div className="container">
          <Appear>
            <HeadingBlock script="Places To Go" title="The Perfect Destinations" />
          </Appear>
          <div className="row gy-4">
            {destinations.map((destination, index) => (
              <Appear key={destination.slug} delay={(index % 3) * 100} className="col-lg-4 col-md-6">
                <DestinationCard destination={destination} />
              </Appear>
            ))}
          </div>
        </div>
      </section>

      <CallToActionBand
        title="Can't find your destination?"
        text="We plan custom routes in more than 120 places. Tell us where you want to go."
        buttonLabel="Plan A Custom Trip"
        buttonTo="/contact"
      />
    </>
  );
}
