import { Link } from "react-router-dom";

export default function Brand({ light = false }) {
  return (
    <Link to="/" className={`brand ${light ? "brand-light" : ""}`}>
      <i className="fa-solid fa-dharmachakra" />
      <span>
        Trip<em>Zap</em>
      </span>
    </Link>
  );
}
