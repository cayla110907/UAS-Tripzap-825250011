// Tombol filter kategori (Yachts, Gallery, Blog, Destinations, FAQ)
export default function FilterTabs({ options, activeOption, onChange, label = "Filter" }) {
  return (
    <div className="filter-tabs" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={`filter-tab ${option === activeOption ? "active" : ""}`}
          aria-pressed={option === activeOption}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
