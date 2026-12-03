import Appear from "../Appear.jsx";
import HeadingBlock from "../HeadingBlock.jsx";
import { ratePlans, planPerks } from "../../content/siteData.js";

export default function RatePlans() {
  return (
    <section className="section bg-gray-soft">
      <div className="container">
        <Appear>
          <HeadingBlock script="Pricing Plan" title="Choose Your Pricing Plan" />
        </Appear>
        <div className="table-responsive rate-table-scroll mt-4">
          <table className="table table-bordered table-striped table-hover align-middle rate-table mb-0">
            <thead className="table-dark">
              <tr>
                <th scope="col">Package</th>
                <th scope="col">Price</th>
                <th scope="col">Facilities</th>
                <th scope="col">Choose Plan</th>
              </tr>
            </thead>
            <tbody>
              {ratePlans.map((p) => (
                <tr key={p.name} className={p.dark ? "table-primary" : ""}>
                  <th scope="row">{p.name}</th>
                  <td className="rate-table-cost">${p.price}<small> / Week</small></td>
                  <td>
                    <ul className="rate-table-perks">
                      {planPerks.map((f, idx) => (
                        <li key={f} className={p.off.includes(idx) ? "discount" : ""}>
                          <i className="fa-solid fa-arrow-right" /> {f === "Delicious dinar" ? "Delicious dinner" : f}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <a href="#" className={p.dark ? "btn-primary-sea rate-table-action" : "btn-outline-sea rate-table-action"} onClick={(e) => e.preventDefault()}>
                      Choose Plan
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
