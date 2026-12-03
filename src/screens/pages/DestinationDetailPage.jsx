import { useParams } from "react-router-dom";
import PageHeader from "../../components/shared/PageHeader.jsx";
import SeasonPackages from "../../components/landing2/SeasonPackages.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import { pageBanners, destinations } from "../../content/pageData.js";

// Halaman "Destinations Details" mengikuti template: banner + breadcrumb,
// lalu daftar "Yacht & Boats For All Seasons" (komponen SeasonPackages dari Home Two).
export default function DestinationDetailPage() {
  const { destinationSlug } = useParams();
  const destinationExists = destinations.some((place) => place.slug === destinationSlug);

  if (!destinationExists) return <NotFoundPage />;

  return (
    <>
      <PageHeader
        title="Destinations Details"
        bannerPicture={pageBanners.destinationDetails}
        breadcrumbTrail={[{ label: "Destinations Details" }]}
      />
      <SeasonPackages />
    </>
  );
}
