import { Link } from "react-router-dom";
import Picture from "./Picture.jsx";

// Kartu yacht (halaman Our Yachts): foto besar dengan bintang di pojok kanan atas,
// lalu kotak info (lokasi, rating, nama, spesifikasi, harga per minggu).
export default function YachtCard({ yacht }) {
  return (
    <div className="tour-card">
      <Link to={`/yachts/${yacht.slug}`} className="tour-card-photo" aria-label={`View ${yacht.name}`}>
        <Picture source={yacht.picture} alt={yacht.name} />
        <i className="fa-solid fa-star tour-card-star" aria-hidden="true" />
      </Link>
      <div className="tour-card-body">
        <div className="tour-card-top">
          <small>{yacht.location}</small>
          <span>4.5/5</span>
        </div>
        <h5>
          <Link to={`/yachts/${yacht.slug}`}>{yacht.name}</Link>
        </h5>
        <p>
          {yacht.guests} Guests . {yacht.beds} Beds . {yacht.cabins} Cabins . {yacht.bathrooms} Bathroom
        </p>
        <strong className="tour-card-price">${yacht.pricePerWeek} / week</strong>
      </div>
    </div>
  );
}
