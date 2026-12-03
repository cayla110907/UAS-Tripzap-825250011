import { useState } from "react";
import { validateFutureDate, validateEmail } from "../../utils/formValidation.js";

const durationOptions = [
  { label: "1 week", weeks: 1 },
  { label: "2 weeks", weeks: 2 },
  { label: "3 weeks", weeks: 3 },
];

// Panel pemesanan di halaman detail yacht: hitung estimasi harga + validasi + notifikasi
export default function BookingPanel({ yacht, onSubmitted }) {
  const [departureDate, setDepartureDate] = useState("");
  const [durationWeeks, setDurationWeeks] = useState(durationOptions[0].weeks);
  const [guestCount, setGuestCount] = useState(2);
  const [contactEmail, setContactEmail] = useState("");
  const [errors, setErrors] = useState({ departureDate: "", contactEmail: "" });

  const estimatedTotal = yacht.pricePerWeek * durationWeeks;

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {
      departureDate: validateFutureDate(departureDate),
      contactEmail: validateEmail(contactEmail),
    };
    setErrors(nextErrors);
    if (nextErrors.departureDate || nextErrors.contactEmail) {
      onSubmitted("Please complete the booking details.", "error");
      return;
    }
    onSubmitted(`Request sent for ${yacht.name} on ${departureDate}. Estimated total $${estimatedTotal}.`, "success");
    setDepartureDate("");
    setContactEmail("");
  };

  return (
    <form className="booking-panel" onSubmit={handleSubmit} noValidate>
      <h4>Book This Yacht</h4>
      <p className="booking-price">
        <strong>${yacht.pricePerWeek}</strong> <small>/ week</small>
      </p>

      <label htmlFor="bookingDate" className="form-label">Departure date</label>
      <input
        id="bookingDate"
        type="date"
        className={`form-control contact-input ${errors.departureDate ? "is-invalid" : ""}`}
        value={departureDate}
        onChange={(event) => setDepartureDate(event.target.value)}
      />
      <div className="invalid-feedback">{errors.departureDate}</div>

      <label htmlFor="bookingDuration" className="form-label mt-3">Duration</label>
      <select
        id="bookingDuration"
        className="form-select contact-input"
        value={durationWeeks}
        onChange={(event) => setDurationWeeks(Number(event.target.value))}
      >
        {durationOptions.map((option) => (
          <option key={option.label} value={option.weeks}>{option.label}</option>
        ))}
      </select>

      <label htmlFor="bookingGuests" className="form-label mt-3">Guests (max {yacht.guests})</label>
      <input
        id="bookingGuests"
        type="number"
        min="1"
        max={yacht.guests}
        className="form-control contact-input"
        value={guestCount}
        onChange={(event) => setGuestCount(Math.min(yacht.guests, Math.max(1, Number(event.target.value) || 1)))}
      />

      <label htmlFor="bookingEmail" className="form-label mt-3">Your email</label>
      <input
        id="bookingEmail"
        type="email"
        placeholder="name@mail.com"
        className={`form-control contact-input ${errors.contactEmail ? "is-invalid" : ""}`}
        value={contactEmail}
        onChange={(event) => setContactEmail(event.target.value)}
      />
      <div className="invalid-feedback">{errors.contactEmail}</div>

      <div className="booking-total">
        <span>Estimated total</span>
        <strong>${estimatedTotal}</strong>
      </div>
      <button type="submit" className="btn-primary-sea block">Request Booking</button>
    </form>
  );
}
