import { useState } from "react";
import { contactSubjects } from "../../content/pageData.js";
import {
  validateFullName,
  validateEmail,
  validatePhone,
  validateMessage,
  hasNoErrors,
} from "../../utils/formValidation.js";

const emptyFormValues = { fullName: "", email: "", phone: "", subject: contactSubjects[0], message: "" };

const validators = {
  fullName: validateFullName,
  email: validateEmail,
  phone: validatePhone,
  message: validateMessage,
};

// Form kontak dengan validasi per-kolom (saat blur & saat kirim) + notifikasi lewat onSubmitted
export default function ContactForm({ onSubmitted }) {
  const [formValues, setFormValues] = useState(emptyFormValues);
  const [fieldErrors, setFieldErrors] = useState({ fullName: "", email: "", phone: "", message: "" });
  const [touchedFields, setTouchedFields] = useState({});
  const [isSending, setIsSending] = useState(false);

  const updateField = (fieldName, fieldValue) => {
    setFormValues((current) => ({ ...current, [fieldName]: fieldValue }));
    // koreksi error langsung saat pengguna mengetik ulang
    if (touchedFields[fieldName] && validators[fieldName]) {
      setFieldErrors((current) => ({ ...current, [fieldName]: validators[fieldName](fieldValue) }));
    }
  };

  const markFieldTouched = (fieldName) => {
    setTouchedFields((current) => ({ ...current, [fieldName]: true }));
    if (validators[fieldName]) {
      setFieldErrors((current) => ({ ...current, [fieldName]: validators[fieldName](formValues[fieldName]) }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const allErrors = {
      fullName: validateFullName(formValues.fullName),
      email: validateEmail(formValues.email),
      phone: validatePhone(formValues.phone),
      message: validateMessage(formValues.message),
    };
    setFieldErrors(allErrors);
    setTouchedFields({ fullName: true, email: true, phone: true, message: true });

    if (!hasNoErrors(allErrors)) {
      onSubmitted("Please fix the highlighted fields and try again.", "error");
      return;
    }

    setIsSending(true);
    // simulasi pengiriman ke server
    setTimeout(() => {
      setIsSending(false);
      setFormValues(emptyFormValues);
      setTouchedFields({});
      setFieldErrors({ fullName: "", email: "", phone: "", message: "" });
      onSubmitted("Thank you! Your message has been sent. We will reply within one business day.", "success");
    }, 900);
  };

  const fieldClass = (fieldName) =>
    `form-control contact-input ${touchedFields[fieldName] && fieldErrors[fieldName] ? "is-invalid" : ""}`;

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="contactFullName" className="form-label">Full name</label>
          <input
            id="contactFullName"
            type="text"
            className={fieldClass("fullName")}
            placeholder="Your full name"
            value={formValues.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            onBlur={() => markFieldTouched("fullName")}
          />
          <div className="invalid-feedback">{fieldErrors.fullName}</div>
        </div>
        <div className="col-md-6">
          <label htmlFor="contactEmail" className="form-label">Email address</label>
          <input
            id="contactEmail"
            type="email"
            className={fieldClass("email")}
            placeholder="name@mail.com"
            value={formValues.email}
            onChange={(event) => updateField("email", event.target.value)}
            onBlur={() => markFieldTouched("email")}
          />
          <div className="invalid-feedback">{fieldErrors.email}</div>
        </div>
        <div className="col-md-6">
          <label htmlFor="contactPhone" className="form-label">Phone (optional)</label>
          <input
            id="contactPhone"
            type="tel"
            className={fieldClass("phone")}
            placeholder="+62 812 3456 7890"
            value={formValues.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            onBlur={() => markFieldTouched("phone")}
          />
          <div className="invalid-feedback">{fieldErrors.phone}</div>
        </div>
        <div className="col-md-6">
          <label htmlFor="contactSubject" className="form-label">Subject</label>
          <select
            id="contactSubject"
            className="form-select contact-input"
            value={formValues.subject}
            onChange={(event) => updateField("subject", event.target.value)}
          >
            {contactSubjects.map((subjectOption) => (
              <option key={subjectOption}>{subjectOption}</option>
            ))}
          </select>
        </div>
        <div className="col-12">
          <label htmlFor="contactMessage" className="form-label">Message</label>
          <textarea
            id="contactMessage"
            rows="5"
            className={fieldClass("message")}
            placeholder="Tell us about your trip: dates, group size and route ideas"
            value={formValues.message}
            onChange={(event) => updateField("message", event.target.value)}
            onBlur={() => markFieldTouched("message")}
          />
          <div className="invalid-feedback">{fieldErrors.message}</div>
        </div>
        <div className="col-12">
          <button type="submit" className="btn-primary-sea contact-submit" disabled={isSending}>
            {isSending ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" /> Sending...
              </>
            ) : (
              <>
                Send Message <i className="fa-solid fa-paper-plane ms-1" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
