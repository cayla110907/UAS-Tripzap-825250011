import { Link } from "react-router-dom";
import Picture from "./Picture.jsx";

// Kartu destinasi: foto rasio seragam + overlay gradient (gaya .place-card di Home)
export default function DestinationCard({ destination }) {
  return (
    <Link to={`/destinations/${destination.slug}`} className="destination-tile" aria-label={destination.name}>
      <div className="place-card">
        <Picture source={destination.picture} alt={destination.name} />
        <div className="destination-tile-text">
          <h5>{destination.name}</h5>
          <small>{destination.region} &middot; from ${destination.startingPrice}</small>
        </div>
      </div>
    </Link>
  );
}
