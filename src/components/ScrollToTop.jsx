import { useEffect, useState } from "react";
import "../toTop.css";

// Tombol scroll-up: lingkaran gelap dengan segitiga putih, muncul setelah halaman discroll
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="to-top-box">
      <button
        type="button"
        className="btn-to-top"
        aria-label="Kembali ke atas"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ▲
      </button>
    </div>
  );
}
