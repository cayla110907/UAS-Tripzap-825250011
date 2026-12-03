import { useEffect } from "react";
import Picture from "./Picture.jsx";

// Pop-up foto besar untuk Gallery: Esc = tutup, panah kiri/kanan = ganti foto
export default function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  const totalItems = items.length;
  const activeItem = items[activeIndex];

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate((activeIndex + 1) % totalItems);
      if (event.key === "ArrowLeft") onNavigate((activeIndex - 1 + totalItems) % totalItems);
    };
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, totalItems, onClose, onNavigate]);

  if (!activeItem) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={activeItem.title} onClick={onClose}>
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close">
        <i className="fa-solid fa-xmark" />
      </button>
      <button
        type="button"
        className="arrow arrow-prev frosted"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate((activeIndex - 1 + totalItems) % totalItems);
        }}
        aria-label="Previous photo"
      >
        <i className="fa-solid fa-angle-left" />
      </button>
      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox-frame">
          <Picture key={activeItem.id} source={activeItem.picture} alt={activeItem.title} loading="eager" />
        </div>
        <figcaption>
          {activeItem.title} <span>({activeIndex + 1} / {totalItems})</span>
        </figcaption>
      </figure>
      <button
        type="button"
        className="arrow arrow-next frosted"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate((activeIndex + 1) % totalItems);
        }}
        aria-label="Next photo"
      >
        <i className="fa-solid fa-angle-right" />
      </button>
    </div>
  );
}
