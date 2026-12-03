import { useState } from "react";

// Gambar dengan 3 lapis cadangan: foto remote (Unsplash) -> aset lokal /img -> gradient laut.
// Dengan begitu tidak pernah muncul ikon gambar rusak, walaupun link remote gagal dimuat.
// source = { remoteUrl, localName }
export default function Picture({ source, alt = "", className = "", loading = "lazy" }) {
  const candidateUrls = [source?.remoteUrl, source?.localName ? `/img/${source.localName}.jpg` : null].filter(Boolean);
  const [failedCount, setFailedCount] = useState(0);
  const currentUrl = candidateUrls[failedCount];

  // variasi gradient berdasarkan nama supaya tiap placeholder terlihat berbeda
  const gradientSeed = source?.localName || alt || "sea";
  const hueOffset = [...gradientSeed].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 40;

  return (
    <div
      className={`photo ${className}`}
      style={{
        background: `linear-gradient(135deg, hsl(${195 + hueOffset} 70% 32%), hsl(${210 + hueOffset} 75% 14%))`,
      }}
    >
      {currentUrl && (
        <img
          key={currentUrl}
          src={currentUrl}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailedCount((count) => count + 1)}
        />
      )}
    </div>
  );
}
