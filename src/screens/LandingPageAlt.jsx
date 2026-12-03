import HeroAlt from "../components/landing2/HeroAlt.jsx";
import BookingIntro from "../components/landing2/BookingIntro.jsx";
import DestinationGrid from "../components/DestinationGrid.jsx";
import ReviewsAlt from "../components/landing2/ReviewsAlt.jsx";
import Advantages from "../components/landing2/Advantages.jsx";
import SeasonPackages from "../components/landing2/SeasonPackages.jsx";
import PhotoShowcase from "../components/landing2/PhotoShowcase.jsx";
import CrewSection from "../components/CrewSection.jsx";
import RatePlans from "../components/landing2/RatePlans.jsx";
import ArticlesAlt from "../components/landing2/ArticlesAlt.jsx";

export default function LandingPageAlt() {
  return (
    <>
      <HeroAlt />
      <BookingIntro />
      <DestinationGrid grey />
      <ReviewsAlt />
      <Advantages />
      <SeasonPackages />
      <PhotoShowcase />
      <CrewSection />
      <RatePlans />
      <ArticlesAlt />
    </>
  );
}
