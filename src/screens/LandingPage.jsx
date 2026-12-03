import HeroBanner from "../components/landing/HeroBanner.jsx";
import YachtFinder from "../components/landing/YachtFinder.jsx";
import AboutUs from "../components/landing/AboutUs.jsx";
import IntroSection from "../components/landing/IntroSection.jsx";
import YachtLineup from "../components/landing/YachtLineup.jsx";
import ServiceList from "../components/landing/ServiceList.jsx";
import DestinationGrid from "../components/DestinationGrid.jsx";
import PromoVideo from "../components/landing/PromoVideo.jsx";
import StatsRow from "../components/landing/StatsRow.jsx";
import KeyFeatures from "../components/landing/KeyFeatures.jsx";
import ReviewsMain from "../components/landing/ReviewsMain.jsx";
import CrewSection from "../components/CrewSection.jsx";
import LatestNews from "../components/landing/LatestNews.jsx";
import ContactCta from "../components/landing/ContactCta.jsx";

export default function LandingPage() {
  return (
    <>
      <HeroBanner />
      <YachtFinder />
      <AboutUs />
      <IntroSection />
      <YachtLineup />
      <ServiceList />
      <DestinationGrid />
      <PromoVideo />
      <StatsRow />
      <KeyFeatures />
      <ReviewsMain />
      <CrewSection />
      <LatestNews />
      <ContactCta />
    </>
  );
}
