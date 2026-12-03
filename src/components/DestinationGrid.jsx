import Photo from "./Photo.jsx";
import Appear from "./Appear.jsx";
import HeadingBlock from "./HeadingBlock.jsx";
import { placeList } from "../content/siteData.js";

// Dipakai di Home dan Home Two (grid "Places To Go")
export default function DestinationGrid({ grey = false }) {
  return (
    <section className={`section ${grey ? "bg-gray-soft" : ""}`}>
      <div className="container">
        <Appear>
          <HeadingBlock script="Places To Go" title="The Perfect Destinations" />
        </Appear>

        <div className="place-grid">
          {placeList.map((d, i) => (
            <Appear key={d.name} delay={i * 80} className={`place ${d.cls}`}>
              <div className="place-card">
                <Photo name={d.img} alt={d.name} />
                <h5>{d.name}</h5>
              </div>
            </Appear>
          ))}
        </div>

        <div className="text-center mt-5">
          <a href="#" className="btn-outline-sea" onClick={(e) => e.preventDefault()}>
            All Destinations
          </a>
        </div>
      </div>
    </section>
  );
}
