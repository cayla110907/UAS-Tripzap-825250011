import { useEffect } from "react";

// Notifikasi kecil di pojok kanan atas (sukses / error), hilang otomatis setelah 5 detik
export default function ToastNotice({ message, variant = "success", onClose }) {
  useEffect(() => {
    if (!message) return undefined;
    const hideTimer = setTimeout(onClose, 5000);
    return () => clearTimeout(hideTimer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className={`toast-notice toast-${variant}`} role="status" aria-live="polite">
      <i className={`fa-solid ${variant === "success" ? "fa-circle-check" : "fa-circle-exclamation"}`} />
      <span>{message}</span>
      <button type="button" onClick={onClose} aria-label="Close notification">
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  );
}
