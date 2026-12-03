import { Link } from "react-router-dom";
import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { ratePlans, planPerks } from "../../content/siteData.js";

// Section "Choose Your Pricing Plan" versi kartu (3 kolom), sesuai tampilan template.
// Data diambil dari siteData (sama dengan Home Two), tapi Home Two tetap memakai tabelnya sendiri.
export default function PricingPlans() {
  return (
    <section className="section bg-gray-soft">
      <div className="container">
        <Appear>
          <HeadingBlock script="Pricing Plan" title="Choose Your Pricing Plan" />
        </Appear>
        <div className="row gy-4">
          {ratePlans.map((plan, index) => (
            <Appear key={plan.name} delay={index * 120} className="col-lg-4 col-md-6">
              <div className="rate-plan pricing-card">
                <h4>{plan.name === "Deluxe Package" ? "Deluxe Package" : plan.name}</h4>
                <div className="rate-price">
                  <span className="currency">$</span>
                  <span className="amount">{plan.price}</span>
                  <small>/ Week</small>
                </div>
                <ul>
                  {planPerks.map((perk, perkIndex) => (
                    <li key={perk} className={plan.off.includes(perkIndex) ? "discount" : ""}>
                      <i className="fa-solid fa-arrow-right" /> {perk}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-outline-sea pricing-choose">
                  Choose Plan
                </Link>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
