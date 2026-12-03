// Fungsi validasi form (dipakai Contact & panel booking). Setiap fungsi mengembalikan pesan error atau "".
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[+]?[0-9\s-]{7,16}$/;

export const validateFullName = (value) => {
  if (!value.trim()) return "Please enter your full name.";
  if (value.trim().length < 3) return "Name must be at least 3 characters.";
  return "";
};

export const validateEmail = (value) => {
  if (!value.trim()) return "Please enter your email address.";
  if (!emailPattern.test(value.trim())) return "Enter a valid email, for example name@mail.com.";
  return "";
};

export const validatePhone = (value) => {
  if (!value.trim()) return "";
  if (!phonePattern.test(value.trim())) return "Use 7 to 16 digits; +, spaces and dashes are allowed.";
  return "";
};

export const validateMessage = (value) => {
  if (!value.trim()) return "Please write your message.";
  if (value.trim().length < 15) return "Message must be at least 15 characters.";
  return "";
};

export const validateFutureDate = (value) => {
  if (!value) return "Choose a departure date.";
  const selectedDate = new Date(`${value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (selectedDate < today) return "Departure date cannot be in the past.";
  return "";
};

// kembalikan true jika tidak ada satu pun pesan error
export const hasNoErrors = (errors) => Object.values(errors).every((message) => message === "");
