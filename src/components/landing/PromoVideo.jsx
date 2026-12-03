import { useState } from "react";
import Photo from "../Photo.jsx";

// Banner besar dengan tombol "Play" berdenyut + parallax ringan
export default function PromoVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="promo-video">
      <Photo name="video" className="clip-bg" />
      <button className="play-button" onClick={() => setPlaying(true)} aria-label="Play video">
        <span className="ring" />
        <span className="play-core">Play</span>
      </button>

      {playing && (
        <div className="clip-modal" onClick={() => setPlaying(false)}>
          <div className="clip-box" onClick={(e) => e.stopPropagation()}>
            <button className="clip-close" onClick={() => setPlaying(false)}>
              <i className="fa-solid fa-xmark" />
            </button>
            <iframe
              title="TripZap video"
              src="https://youtu.be/cm40e1ChozE?si=Kks__RcXy6fP-CLc"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
