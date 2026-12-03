import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../../components/shared/PageHeader.jsx";
import Picture from "../../components/shared/Picture.jsx";
import YachtCard from "../../components/shared/YachtCard.jsx";
import ToastNotice from "../../components/shared/ToastNotice.jsx";
import Appear from "../../components/Appear.jsx";
import HeadingBlock from "../../components/HeadingBlock.jsx";
import BookingPanel from "../../components/forms/BookingPanel.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import { pageBanners, yachts, yachtAmenities } from "../../content/pageData.js";

export default function YachtDetailPage() {
  const { yachtSlug } = useParams();
  const yacht = yachts.find((item) => item.slug === yachtSlug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [toastState, setToastState] = useState({ message: "", variant: "success" });

  if (!yacht) return <NotFoundPage />;

  const allImages = [yacht.picture, ...yacht.gallery];
  const relatedYachts = yachts.filter((item) => item.slug !== yacht.slug).slice(0, 3);
  const specificationRows = [
    ["Length", `${yacht.lengthInMeters} m`],
    ["Guests", yacht.guests],
    ["Beds", yacht.beds],
    ["Cabins", yacht.cabins],
    ["Bathrooms", yacht.bathrooms],
    ["Crew", yacht.crewCount],
    ["Top speed", `${yacht.topSpeedInKnots} knots`],
    ["Built", yacht.builtYear],
    ["Location", yacht.location],
  ];

  return (
    <>
      <PageHeader
        title={yacht.name}
        bannerPicture={pageBanners.yachts}
        breadcrumbTrail={[{ label: "Our Yachts", to: "/yachts" }, { label: yacht.name }]}
      />

      <section className="section">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-8">
              <Appear>
                <div className="detail-photo">
                  <Picture key={activeImageIndex} source={allImages[activeImageIndex]} alt={yacht.name} loading="eager" />
                </div>
                <div className="detail-thumbs">
                  {allImages.map((imageSource, index) => (
                    <button
                      key={index}
                      type="button"
                      className={index === activeImageIndex ? "active" : ""}
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`Show photo ${index + 1}`}
                    >
                      <Picture source={imageSource} alt="" />
                    </button>
                  ))}
                </div>
              </Appear>

              <Appear>
                <h2 className="detail-title">{yacht.name}</h2>
                <div className="rating">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <i key={starNumber} className="fa-solid fa-star" />
                  ))}
                  <span> (5.00 Rating)</span>
                </div>
                <p className="dim">
                  Based in {yacht.location}, the {yacht.name} sleeps up to {yacht.guests} guests across {yacht.cabins}{" "}
                  cabins and is crewed by {yacht.crewCount} professionals. Fuel, crew and insurance are included in
                  every charter; catering and water toys can be added when you book.
                </p>
              </Appear>

              <Appear>
                <h4 className="detail-subtitle">Specifications</h4>
                <div className="table-responsive">
                  <table className="table table-striped detail-spec-table">
                    <tbody>
                      {specificationRows.map(([specLabel, specValue]) => (
                        <tr key={specLabel}>
                          <th scope="row">{specLabel}</th>
                          <td>{specValue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Appear>

              <Appear>
                <h4 className="detail-subtitle">Amenities</h4>
                <div className="row g-3">
                  {yachtAmenities.map((amenity) => (
                    <div key={amenity.label} className="col-sm-6 col-md-4">
                      <div className="merit-card amenity-card">
                        <span className="merit-icon"><i className={`fa-solid ${amenity.icon}`} /></span>
                        <h5>{amenity.label}</h5>
                      </div>
                    </div>
                  ))}
                </div>
              </Appear>
            </div>

            <div className="col-lg-4">
              <div className="booking-sticky">
                <BookingPanel
                  yacht={yacht}
                  onSubmitted={(message, variant) => setToastState({ message, variant })}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedYachts.length > 0 && (
        <section className="section bg-gray-soft">
          <div className="container">
            <Appear>
              <HeadingBlock script="You May Also Like" title="Similar Yachts" />
            </Appear>
            <div className="row gy-4 justify-content-center">
              {relatedYachts.map((relatedYacht, index) => (
                <Appear key={relatedYacht.slug} delay={index * 100} className="col-lg-4 col-md-6">
                  <YachtCard yacht={relatedYacht} />
                </Appear>
              ))}
            </div>
            <div className="text-center mt-5">
              <Link to="/yachts" className="btn-outline-sea">All Yachts</Link>
            </div>
          </div>
        </section>
      )}

      <ToastNotice
        message={toastState.message}
        variant={toastState.variant}
        onClose={() => setToastState((current) => ({ ...current, message: "" }))}
      />
    </>
  );
}
