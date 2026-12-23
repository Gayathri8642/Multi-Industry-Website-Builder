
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

  headers: {
    Accept: "application/json",
  },
});

/* ============================================
   REQUEST INTERCEPTOR
============================================ */

api.interceptors.request.use(
  (config) => {
    // Allow Axios/browser to set the correct
    // multipart boundary for FormData uploads.
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    } else if (config.data !== undefined) {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },

  (error) => Promise.reject(error)
);

/* ============================================
   RESPONSE INTERCEPTOR
============================================ */

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        console.warn("Authentication required.");
      } else if (status === 403) {
        console.warn("Access denied.");
      } else if (status >= 500) {
        console.error("Server error occurred.");
      }
    } else if (error.request) {
      console.error(
        "Unable to connect to the backend server."
      );
    } else {
      console.error(
        "API request configuration error."
      );
    }

    return Promise.reject(error);
  }
);

/* ============================================
   AUTHENTICATION API
============================================ */

export const authAPI = {
  register: (data) => api.post("/auth/register", data),

  login: (data) => api.post("/auth/login", data),

  logout: () => api.post("/auth/logout"),

  getCurrentUser: () => api.get("/auth/me"),
};

/* ============================================
   BUSINESS API
============================================ */

export const businessAPI = {
  getDetails: () => api.get("/business"),

  createDetails: (data) => api.post("/business", data),

  updateDetails: (data) => api.put("/business", data),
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
