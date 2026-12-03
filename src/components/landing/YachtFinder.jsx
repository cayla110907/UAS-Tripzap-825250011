import { useState } from "react";

// Kotak pencarian putih yang menumpuk di bawah hero
export default function YachtFinder() {
  const [rentalDuration, setRentalDuration] = useState("");
  const rentalDurations = ["Half Day (4 jam)", "Full Day (8 jam)", "Sunset Cruise (3 jam)", "Overnight (2 hari)"];

  return (
    <div className="container finder-wrap">
      <form className="finder-box" onSubmit={(e) => e.preventDefault()}>
        <div className="input-box">
          <label>Pick - Up Date:</label>
          <input type="date" />
        </div>
        <div className="input-box">
          <label>Rental Duration</label>
          <div className="dropdown duration">
            <button
              className="form-select duration-toggle"
              type="button"
              id="durationSelect"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              {rentalDuration || "Select duration"}
            </button>
            <ul className="dropdown-menu w-100" aria-labelledby="durationSelect">
              {rentalDurations.map((duration) => (
                <li key={duration}>
                  <button className="dropdown-item" type="button" onClick={() => setRentalDuration(duration)}>
                    {duration}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="input-box">
          <label>Select Make</label>
          <select defaultValue="">
            <option value="">All Makes</option>
            <option>Sailing Yacht</option>
            <option>Motor Yacht</option>
            <option>Catamaran</option>
          </select>
        </div>
        <button className="btn-primary-sea">Search</button>
      </form>
    </div>
  );
}
