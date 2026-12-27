
import axios from "axios";

/* ============================================
   API BASE CONFIGURATION
============================================ */


/* ============================================
   API BASE CONFIGURATION
============================================ */

 
const configuredAPIURL =
  import.meta.env.VITE_API_URL ||
  "https://multi-industry-website-builder-91k6.onrender.com";

const cleanAPIURL = configuredAPIURL.replace(/\/+$/, "");

const API_BASE_URL = cleanAPIURL.endsWith("/api")
  ? cleanAPIURL
  : `${cleanAPIURL}/api`;

/* ============================================
   CREATE AXIOS INSTANCE
============================================ */

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,

  // Allows secure authentication cookies.
  withCredentials: true,
});

/* ============================================
   REQUEST INTERCEPTOR
============================================ */

api.interceptors.request.use(
  (config) => {
    // Authentication uses the backend's
    // secure cookie/session mechanism.
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/* ============================================
   RESPONSE INTERCEPTOR
============================================ */

api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401 && error.config?.url !== "/auth/me") {
        console.warn("Authentication required.");
      }

      if (status === 403) {
        console.warn("Access denied.");
      }

      if (status >= 500) {
        console.error("Server error occurred.");
      }
    } else if (error.request) {
      console.error(
        "Unable to connect to the backend server."
      );
    } else {
      console.error("API request configuration error.");
    }

    return Promise.reject(error);
  }
);

/* ============================================
   AUTHENTICATION API
============================================ */

export const authAPI = {
  // Existing registration API
  register: (data) => {
    return api.post("/auth/register", data);
  },

  // Request OTP during registration
  requestRegistrationOTP: (data) => {
    return api.post("/auth/register/request-otp", data);
  },

  // Verify registration OTP
  verifyRegistrationOTP: (data) => {
    return api.post("/auth/register/verify-otp", data);
  },

  // Resend registration OTP
  resendRegistrationOTP: (data) => {
    return api.post("/auth/register/resend-otp", data);
  },

  // Existing login API
  login: (data) => {
    return api.post("/auth/login", data);
  },

  // Existing logout API
  logout: () => {
    return api.post("/auth/logout");
  },

  // Get authenticated user
  getCurrentUser: () => {
    return api.get("/auth/me");
  },
};

/* ============================================
   BUSINESS API
============================================ */

export const businessAPI = {
  getDetails: () => {
    return api.get("/business");
  },

  createDetails: (data) => {
    return api.post("/business", data);
  },

  updateDetails: (data) => {
    return api.put("/business", data);
  },
};

/* ============================================
   PUBLIC WEBSITE API
============================================ */

export const publicAPI = {
  getWebsite: (slug) => {
    return api.get(`/public/${slug}`);
  },
};

/* ============================================
   RAZORPAY PAYMENT API
============================================ */

export const razorpayAPI = {
  getStatus: () => api.get("/razorpay/status"),
  createOrder: (data) => api.post("/razorpay/create-order", data),
  verifyPayment: (data) => api.post("/razorpay/verify", data),
  downloadReceipt: (checkoutId) =>
    api.get(`/razorpay/receipt/${checkoutId}`, { responseType: "blob" }),
};

/* ============================================
   IMAGE UPLOAD API
============================================ */

export const uploadAPI = {
  uploadImage: (file) => {
    const formData = new FormData();

    formData.append("image", file);

    return api.post("/media/upload", formData);
  },

  uploadMultipleImages: (files) => {
    const formData = new FormData();

    Array.from(files).forEach((file) => {
      formData.append("images", file);
    });

    return api.post("/media/upload-multiple", formData);
  },
};

/* ============================================
   EXPORT AXIOS INSTANCE
============================================ */

export default api;
