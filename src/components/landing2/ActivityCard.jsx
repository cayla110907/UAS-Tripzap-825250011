import { useState } from "react";
import { vesselTypes } from "../../content/siteData.js";

// Kartu "Book For Activities" (dipakai 1x di samping Welcome dan 3x di baris bawah)
export default function ActivityCard() {
  const [boat, setBoat] = useState(vesselTypes[0]);
  const [done, setDone] = useState(false);

  const start = () => {
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  };

  return (
    <div className="activity-card">
      <h4>Book For Activities</h4>
      <select value={boat} onChange={(e) => setBoat(e.target.value)}>
        {vesselTypes.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <button className="btn-primary-sea block" onClick={start}>
        {done ? "Booking: " + boat : "Start Booking"}
      </button>
    </div>
  );
}
