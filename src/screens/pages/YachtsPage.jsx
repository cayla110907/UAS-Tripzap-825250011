import PageHeader from "../../components/shared/PageHeader.jsx";
import YachtCard from "../../components/shared/YachtCard.jsx";
import Appear from "../../components/Appear.jsx";
import { pageBanners, yachts } from "../../content/pageData.js";

// Our Yachts: banner + panel abu-abu berisi 6 kartu (3 kolom x 2 baris), sesuai template
export default function YachtsPage() {
  return (
    <>
      <PageHeader title="Our Yachts" bannerPicture={pageBanners.yachts} breadcrumbTrail={[{ label: "Our Yachts" }]} />

      <section className="section">
        <div className="container">
          <div className="tour-panel">
            <div className="row gy-5">
              {yachts.map((yacht, index) => (
                <Appear key={yacht.slug} delay={(index % 3) * 100} className="col-lg-4 col-md-6">
                  <YachtCard yacht={yacht} />
                </Appear>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
