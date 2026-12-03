// Judul section: tulisan script biru di atas + judul serif tebal
export default function HeadingBlock({ script, title, light = false, left = false }) {
  return (
    <div className={`heading-block ${light ? "light" : ""} ${left ? "left" : ""}`}>
      <div className="accent-line">
        <span className="dash" />
        <span className="accent-script">{script}</span>
        <span className="dash" />
      </div>
      <h2>{title}</h2>
    </div>
  );
}
