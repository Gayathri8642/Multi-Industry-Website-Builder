
import axios from "axios";

/* ============================================
   API BASE CONFIGURATION
============================================ */

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

/* ============================================
   CREATE AXIOS INSTANCE
============================================ */

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
});

/* ============================================
   REQUEST INTERCEPTOR
============================================ */

api.interceptors.request.use(
  (config) => {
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
  (response) => response,

  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (
        status === 401 &&
        error.config?.url !== "/auth/me"
      ) {
        console.warn("Authentication required.");
      }

      if (status === 403) {
        console.warn("Access denied.");
      }

      if (status === 404) {
        console.warn("Requested API endpoint not found.");
      }

      if (status >= 500) {
        console.error(
          "Server error occurred:",
          error.response.data
        );
      }
    } else if (error.request) {
      console.error(
        "Unable to connect to the backend server."
      );
    } else {
      console.error(
        "API request configuration error:",
        error.message
      );
    }

    return Promise.reject(error);
  }
);

/* ============================================
   AUTHENTICATION API
============================================ */

export const authAPI = {
  // Register user
  register: (data) =>
    api.post("/auth/register", data),

  // Request registration OTP
  requestRegistrationOTP: (data) =>
    api.post("/auth/register/request-otp", data),

  // Verify registration OTP
  verifyRegistrationOTP: (data) =>
    api.post("/auth/register/verify-otp", data),

  // Resend registration OTP
  resendRegistrationOTP: (data) =>
    api.post("/auth/register/resend-otp", data),

  // Login
  login: (data) =>
    api.post("/auth/login", data),

  // Logout
  logout: () =>
    api.post("/auth/logout"),

  // Get current logged-in user
  getCurrentUser: () =>
    api.get("/auth/me"),

  // Change account password
  changePassword: (data) =>
    api.post("/auth/change-password", data),
};

/* ============================================
   BUSINESS API
============================================ */

export const businessAPI = {
  getDetails: () =>
    api.get("/business"),

  createDetails: (data) =>
    api.post("/business", data),

  updateDetails: (data) =>
    api.put("/business", data),
};

/* ============================================
   PUBLIC WEBSITE API
============================================ */

export const publicAPI = {
  getWebsite: (slug) =>
    api.get(`/public/${slug}`),
};

/* ============================================
   RAZORPAY PAYMENT API
============================================ */

export const razorpayAPI = {
  getStatus: () =>
    api.get("/razorpay/status"),

  createOrder: (data) =>
    api.post("/razorpay/create-order", data),

  verifyPayment: (data) =>
    api.post("/razorpay/verify", data),

  downloadReceipt: (checkoutId) =>
    api.get(`/razorpay/receipt/${checkoutId}`, {
      responseType: "blob",
    }),
};

/* ============================================
   NOTIFICATIONS API
============================================ */

export const notificationsAPI = {
  // Get all notifications for logged-in user
  getAll: () =>
    api.get("/notifications"),

  // Get unread notification count for Navbar badge
  getUnreadCount: () =>
    api.get("/notifications/unread-count"),

  // Mark one notification as read
  markAsRead: (notificationId) =>
    api.patch(`/notifications/${notificationId}/read`),

  // Mark all notifications as read
  markAllAsRead: () =>
    api.patch("/notifications/read-all"),

  // Delete one notification
  deleteOne: (notificationId) =>
    api.delete(`/notifications/${notificationId}`),

  // Delete all notifications
  deleteAll: () =>
    api.delete("/notifications"),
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
