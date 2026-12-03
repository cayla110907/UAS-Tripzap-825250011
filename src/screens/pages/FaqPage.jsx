import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../../components/shared/PageHeader.jsx";
import FilterTabs from "../../components/shared/FilterTabs.jsx";
import Accordion from "../../components/shared/Accordion.jsx";
import Appear from "../../components/Appear.jsx";
import HeadingBlock from "../../components/HeadingBlock.jsx";
import { pageBanners, faqCategories, faqEntries } from "../../content/pageData.js";

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleEntries = useMemo(
    () => (activeCategory === "All" ? faqEntries : faqEntries.filter((entry) => entry.category === activeCategory)),
    [activeCategory]
  );

  return (
    <>
      <PageHeader
        title="FAQ"
        subtitle="Quick answers before you book."
        bannerPicture={pageBanners.faq}
        breadcrumbTrail={[{ label: "FAQ" }]}
      />

      <section className="section">
        <div className="container">
          <Appear>
            <HeadingBlock script="Good To Know" title="Frequently Asked Questions" />
          </Appear>
          <div className="row gy-4 justify-content-center">
            <div className="col-lg-8">
              <FilterTabs options={faqCategories} activeOption={activeCategory} onChange={setActiveCategory} label="Filter questions" />
              <Accordion key={activeCategory} entries={visibleEntries} initiallyOpenId={visibleEntries[0]?.id} />
            </div>
            <Appear dir="right" className="col-lg-4">
              <div className="help-card">
                <i className="fa-solid fa-headset" />
                <h4>Still have questions?</h4>
                <p>Our team replies within one business day, and the chat button is always on.</p>
                <Link to="/contact" className="btn-primary-sea block">Contact Us</Link>
              </div>
            </Appear>
          </div>
        </div>
      </section>
    </>
  );
}
