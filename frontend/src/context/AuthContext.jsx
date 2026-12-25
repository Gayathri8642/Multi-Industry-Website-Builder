
import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";

import { authAPI } from "../services/api";

// Authentication context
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

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check current user session
  const checkAuth = useCallback(async () => {
    try {
      const response = await authAPI.getCurrentUser();

      const currentUser =
        response.data?.user ??
        response.data?.data?.user ??
        response.data?.data;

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
      if (PREVIEW_MODE) {
        setUser(previewUser);
        setIsAuthenticated(true);
        setError(null);

        return true;
      }

      setUser(null);
      setIsAuthenticated(false);

      setError(
        err?.response?.status === 401
          ? null
          : err?.response?.data?.message ||
            err?.message ||
            "Unable to verify authentication."
      );

      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Check session when application starts
  useEffect(() => {
    const timer = setTimeout(() => {
      checkAuth();
    }, 0);

    return () => clearTimeout(timer);
  }, [checkAuth]);

  // Register client
  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.register(userData);

      return {
        success: true,
        data: response.data,
        message:
          response.data?.message ||
          "Registration successful.",
      };
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Registration failed. Please try again.";

      setError(message);

      return {
        success: false,
        message,
      };
    } finally {
      setLoading(false);
    }
  };

  // Login client
  const login = async (credentials) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.login(credentials);

      const loggedInUser =
        response.data?.user ??
        response.data?.data?.user ??
        response.data?.data;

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
        message:
          response.data?.message ||
          "Login successful.",
      };
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed. Please check your credentials.";

      setError(message);
      setUser(null);
      setIsAuthenticated(false);

      return {
        success: false,
        message,
      };
    } finally {
      setLoading(false);
    }
  };

  // Logout client
  const logout = async () => {
    if (PREVIEW_MODE) {
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
      return;
    }

    try {
      await authAPI.logout();
    } catch (err) {
      console.error(
        "Logout request failed:",
        err?.message
      );
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
    }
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
