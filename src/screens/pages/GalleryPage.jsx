import { useMemo, useState } from "react";
import PageHeader from "../../components/shared/PageHeader.jsx";
import Picture from "../../components/shared/Picture.jsx";
import FilterTabs from "../../components/shared/FilterTabs.jsx";
import Lightbox from "../../components/shared/Lightbox.jsx";
import Appear from "../../components/Appear.jsx";
import HeadingBlock from "../../components/HeadingBlock.jsx";
import { pageBanners, galleryCategories, galleryItems } from "../../content/pageData.js";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openPhotoIndex, setOpenPhotoIndex] = useState(null);

  const visibleItems = useMemo(
    () => (activeCategory === "All" ? galleryItems : galleryItems.filter((item) => item.category === activeCategory)),
    [activeCategory]
  );

  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="Moments from our guests, crews and destinations."
        bannerPicture={pageBanners.gallery}
        breadcrumbTrail={[{ label: "Gallery" }]}
      />

      <section className="section">
        <div className="container">
          <Appear>
            <HeadingBlock script="Our Portfolio" title="Life On The Water" />
          </Appear>
          <FilterTabs options={galleryCategories} activeOption={activeCategory} onChange={setActiveCategory} label="Filter gallery" />

          {/* key = kategori aktif, supaya animasi muncul ulang tiap filter berganti */}
          <div className="gallery-grid" key={activeCategory}>
            {visibleItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="gallery-tile"
                style={{ animationDelay: `${index * 60}ms` }}
                onClick={() => setOpenPhotoIndex(index)}
                aria-label={`Open photo: ${item.title}`}
              >
                <Picture source={item.picture} alt={item.title} />
                <span className="gallery-tile-overlay">
                  <i className="fa-solid fa-magnifying-glass-plus" />
                  <strong>{item.title}</strong>
                  <small>{item.category}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {openPhotoIndex !== null && (
        <Lightbox
          items={visibleItems}
          activeIndex={openPhotoIndex}
          onClose={() => setOpenPhotoIndex(null)}
          onNavigate={setOpenPhotoIndex}
        />
      )}
    </>
  );
}
