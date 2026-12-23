
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./routes/ProtectedRoute";

// Authentication pages
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// Dashboard pages
import Dashboard from "./pages/dashboard/Dashboard";
import BusinessDetails from "./pages/dashboard/BusinessDetails";
import EditBusiness from "./pages/dashboard/EditBusiness";
import Profile from "./pages/dashboard/Profile";
import AccountSettings from "./pages/dashboard/AccountSettings";
import Notifications from "./pages/dashboard/Notifications";

import NotFound from "./pages/dashboard/NotFound";

// Application routes
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/dashboard/business-details"
          element={<BusinessDetails />}
        />

        <Route
          path="/dashboard/edit-business"
          element={<EditBusiness />}
        />

        <Route
          path="/dashboard/profile"
          element={<Profile />}
        />

        <Route
          path="/dashboard/settings"
          element={<AccountSettings />}
        />

        <Route
          path="/dashboard/notifications"
          element={<Notifications />}
        />
      </Route>

      {/* Not found route */}
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
};

// Main application
const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
