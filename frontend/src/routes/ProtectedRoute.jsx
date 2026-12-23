import { Navigate, Outlet, useLocation } from "react-router-dom";

import useAuth from "../hooks/useAuth";


/* ============================================
   PROTECTED ROUTE
============================================ */

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  const location = useLocation();


  /* ============================================
     SHOW LOADING SCREEN
  ============================================ */

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">

          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600"></div>

          <p className="text-sm font-medium text-slate-500">
            Checking your authentication...
          </p>

        </div>
      </div>
    );
  }


  /* ============================================
     REDIRECT UNAUTHENTICATED USERS
  ============================================ */

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }


  /* ============================================
     ALLOW AUTHENTICATED USERS
  ============================================ */

  return <Outlet />;
};


export default ProtectedRoute;
