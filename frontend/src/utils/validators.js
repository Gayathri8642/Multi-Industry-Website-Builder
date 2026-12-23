
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_SIZE,
} from "./constants";

/* ============================================
   REQUIRED FIELD VALIDATION
============================================ */

export const validateRequired = (value) => {
  return (
    typeof value === "string" &&
    value.trim().length > 0
  );
};

/* ============================================
   NAME VALIDATION
============================================ */

export const validateName = (name) => {
  if (!validateRequired(name)) {
    return "Full name is required.";
  }

  if (!/^[A-Za-z][A-Za-z\s.'-]{1,49}$/.test(name.trim())) {
    return "Please enter a valid name (2–50 characters).";
  }

  return "";
};

/* ============================================
   EMAIL VALIDATION
============================================ */

export const validateEmail = (email) => {
  if (!validateRequired(email)) {
    return "Email address is required.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!emailRegex.test(email.trim())) {
    return "Please enter a valid email address.";
  }

  return "";
};

/* ============================================
   PASSWORD VALIDATION
============================================ */

export const validatePassword = (password) => {
  if (!validateRequired(password)) {
    return "Password is required.";
  }

  if (password.length < 8) {
    return "Password must contain at least 8 characters.";
  }

  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }

  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }

  return "";
};

/* ============================================
   PHONE NUMBER VALIDATION
============================================ */

export const validatePhone = (phone) => {
  if (typeof phone !== "string") return false;

  const cleanedPhone = phone.replace(/[\s()-]/g, "");

  return /^\+?[0-9]{10,15}$/.test(cleanedPhone);
};

/* ============================================
   NON-NEGATIVE INTEGER VALIDATION
============================================ */

export const validateNonNegativeInteger = (value) => {
  if (value === "" || value === null || value === undefined) {
    return false;
  }

  const number = Number(value);

  return Number.isInteger(number) && number >= 0;
};

/* ============================================
   IMAGE VALIDATION
============================================ */

export const validateImage = (file) => {
  if (!file) {
    return {
      valid: false,
      message: "Please select an image.",
    };
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      message: "Only PNG, JPG and WebP images are allowed.",
    };
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return {
      valid: false,
      message: "Image size must not exceed 5 MB.",
    };
  }

  return {
    valid: true,
    message: "Image is valid.",
  };
};

/* ============================================
   GOOGLE MAPS URL VALIDATION
============================================ */

export const validateGoogleMapsUrl = (url) => {
  if (!url || typeof url !== "string") return false;

  try {
    const parsedUrl = new URL(url.trim());
    const hostname = parsedUrl.hostname.toLowerCase();

    return (
      parsedUrl.protocol === "https:" &&
      (
        hostname === "google.com" ||
        hostname.endsWith(".google.com") ||
        hostname === "maps.app.goo.gl" ||
        hostname === "goo.gl"
      ) &&
      (
        hostname !== "goo.gl" ||
        parsedUrl.pathname.startsWith("/maps")
      )
    );
  } catch {
    return false;
  }
};

/* ============================================
   GENERAL URL VALIDATION
============================================ */

export const validateURL = (url) => {
  if (!url || typeof url !== "string") return false;

  try {
    const parsedUrl = new URL(url.trim());

    return (
      ["https:", "http:"].includes(parsedUrl.protocol) &&
      Boolean(parsedUrl.hostname)
    );
  } catch {
    return false;
  }
};

/* ============================================
   BUSINESS FORM VALIDATION
============================================ */

export const validateCompanyInfo = (data) => {
  const errors = {};

  if (!validateRequired(data.companyName)) {
    errors.companyName = "Company name is required.";
  }

  if (!validateRequired(data.tagline)) {
    errors.tagline = "Company tagline is required.";
  }

  if (!validateRequired(data.industry)) {
    errors.industry = "Please select an industry.";
  }

  if (!validateRequired(data.description)) {
    errors.description = "Company description is required.";
  }

  return errors;
};

/* ============================================
   CONTACT DETAILS VALIDATION
============================================ */

export const validateContactDetails = (data) => {
  const errors = {};

  if (!validateEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!validatePhone(data.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!validateRequired(data.address)) {
    errors.address = "Business address is required.";
  }

  return errors;
};

/* ============================================
   BUSINESS STATISTICS VALIDATION
============================================ */

export const validateBusinessStats = (data) => {
  const errors = {};

  if (!validateNonNegativeInteger(data.totalProjects)) {
    errors.totalProjects =
      "Enter a valid non-negative whole number.";
  }

  if (!validateNonNegativeInteger(data.totalClients)) {
    errors.totalClients =
      "Enter a valid non-negative whole number.";
  }

  return errors;
};
