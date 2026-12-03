import { Link } from "react-router-dom";
import PageHeader from "../../components/shared/PageHeader.jsx";
import { pageBanners } from "../../content/pageData.js";

export default function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page Not Found" bannerPicture={pageBanners.notFound} breadcrumbTrail={[{ label: "404" }]} />
      <section className="section">
        <div className="container text-center not-found">
          <div className="not-found-code">404</div>
          <h3>We couldn't find that page</h3>
          <p className="dim">The link may be old, or the page may have moved. Head back to open water.</p>
          <div className="not-found-actions">
            <Link to="/" className="btn-primary-sea">Back To Home</Link>
            <Link to="/yachts" className="btn-outline-sea">Browse Yachts</Link>
          </div>
        </div>
      </section>
    </>
  );
}
