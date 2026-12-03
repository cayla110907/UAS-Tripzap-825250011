import { Link } from "react-router-dom";
import Appear from "../Appear.jsx";

// Banner ajakan di bagian bawah halaman (judul + teks + satu tombol)
export default function CallToActionBand({ title, text, buttonLabel, buttonTo }) {
  return (
    <section className="cta-band">
      <div className="container">
        <Appear className="cta-band-inner">
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
          <Link to={buttonTo} className="btn-primary-sea cta-band-button">
            {buttonLabel} <i className="fa-solid fa-arrow-right" />
          </Link>
        </Appear>
      </div>
    </section>
  );
}
