import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { authAPI } from "../services/api";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

const PREVIEW_MODE =
  import.meta.env.DEV &&
  import.meta.env.VITE_ENABLE_PREVIEW_MODE === "true";

const previewUser = {
  id: "preview-user",
  name: "Demo Client",
  email: "demo@example.com",
};

const extractUser = (payload) =>
  payload?.user ?? payload?.data?.user ?? payload?.data ?? null;

const extractToken = (payload) =>
  payload?.token ??
  payload?.accessToken ??
  payload?.data?.token ??
  payload?.data?.accessToken ??
  null;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const authEpochRef = useRef(0);

  const applyTokenIfPresent = (payload) => {
    const token = extractToken(payload);
    if (token && typeof authAPI.setAuthToken === "function") {
      authAPI.setAuthToken(token);
    }
  };

  const checkAuth = useCallback(async () => {
    const epoch = ++authEpochRef.current;
    setLoading(true);

    try {
      const response = await authAPI.getCurrentUser();
      if (epoch !== authEpochRef.current) return false;

      const currentUser = extractUser(response?.data);
      if (
        !currentUser ||
        typeof currentUser !== "object" ||
        !currentUser.email
      ) {
        throw new Error("User information unavailable.");
      }

      setUser(currentUser);
      setIsAuthenticated(true);
      setError(null);
      return true;
    } catch (err) {
      if (epoch !== authEpochRef.current) return false;

      if (PREVIEW_MODE) {
        setUser(previewUser);
        setIsAuthenticated(true);
        setError(null);
        return true;
      }

      const status = err?.response?.status;
      setUser(null);
      setIsAuthenticated(false);
      setError(
        status === 401
          ? null
          : err?.response?.data?.message ||
            err?.message ||
            "Unable to verify authentication."
      );
      return false;
    } finally {
      if (epoch === authEpochRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    checkAuth();
    return () => {
      authEpochRef.current += 1;
    };
  }, [checkAuth]);

  const register = async (userData) => {
    const epoch = ++authEpochRef.current;
    setLoading(true);
    setError(null);

    try {
      const response = await authAPI.register(userData);
      if (epoch !== authEpochRef.current) {
        return { success: false, message: "Request cancelled." };
      }

      applyTokenIfPresent(response?.data);

      return {
        success: true,
        data: response.data,
        message: response.data?.message || "Registration successful.",
      };
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Registration failed. Please try again.";
      if (epoch === authEpochRef.current) {
        setError(message);
      }
      return { success: false, message };
    } finally {
      if (epoch === authEpochRef.current) {
        setLoading(false);
      }
    }
  };

  const login = async (credentials) => {
    const epoch = ++authEpochRef.current;
    setLoading(true);
    setError(null);

    try {
      const response = await authAPI.login(credentials);
      if (epoch !== authEpochRef.current) {
        return { success: false, message: "Request cancelled." };
      }

      applyTokenIfPresent(response?.data);

      const loggedInUser = extractUser(response?.data);
      if (
        !loggedInUser ||
        typeof loggedInUser !== "object" ||
        !loggedInUser.email
      ) {
        throw new Error(
          "Login response does not contain valid user information."
        );
      }

      setUser(loggedInUser);
      setIsAuthenticated(true);

      return {
        success: true,
        user: loggedInUser,
        message: response.data?.message || "Login successful.",
      };
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed. Please check your credentials.";
      if (epoch === authEpochRef.current) {
        setError(message);
        setUser(null);
        setIsAuthenticated(false);
      }
      return { success: false, message };
    } finally {
      if (epoch === authEpochRef.current) {
        setLoading(false);
      }
    }
  };

  const logout = async () => {
    authEpochRef.current += 1;

    if (!PREVIEW_MODE) {
      try {
        await authAPI.logout();
      } catch (err) {
        console.error("Logout request failed:", err?.message);
      }
    }

    if (typeof authAPI.clearAuthToken === "function") {
      authAPI.clearAuthToken();
    }

    setUser(null);
    setIsAuthenticated(false);
    setError(null);
    setLoading(false);
  };

  const contextValue = {
    user,
    isAuthenticated,
    loading,
    error,
    register,
    login,
    logout,
    checkAuth,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};