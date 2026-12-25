
import { useState } from "react";
import {
  Menu,
  Bell,
  ChevronDown,
  UserRound,
  LogOut,
  Settings,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import { ROUTES } from "../../utils/constants";

function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  };

  const handleNavigation = (path) => {
    setIsProfileOpen(false);
    navigate(path);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate(ROUTES.LOGIN, { replace: true });
    } catch {
      // AuthContext handles logout errors.
    }
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-3 sm:h-20 sm:px-6 lg:px-8">

      {/* Left section */}
      <div className="flex min-w-0 items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div className="min-w-0">
          <p className="hidden text-xs font-medium text-slate-500 sm:block">
            Client Workspace
          </p>

          <h2 className="truncate text-base font-bold text-[#14243A] sm:text-lg">
            Welcome back, {user?.name?.split(" ")[0] || "Client"}!
          </h2>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3 sm:gap-5">

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          title="Notifications"
          onClick={() => handleNavigation("/dashboard/notifications")}
          className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-[#14243A]"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-teal-500" />
        </button>

        {/* Profile dropdown */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setIsProfileOpen((previous) => !previous)}
            aria-expanded={isProfileOpen}
            aria-label="Open profile menu"
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-100 sm:gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-700">
              {getInitials(user?.name)}
            </div>

            <div className="hidden text-left sm:block">
              <p className="max-w-32 truncate text-sm font-semibold text-[#14243A]">
                {user?.name || "Client"}
              </p>

              <p className="text-xs text-slate-500">
                Business Owner
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-400 transition-transform sm:block ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isProfileOpen && (
            <>
              <button
                type="button"
                aria-label="Close profile menu"
                onClick={() => setIsProfileOpen(false)}
                className="fixed inset-0 z-30 cursor-default"
              />

              <div className="absolute right-0 top-full z-40 mt-3 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">

                <div className="border-b border-slate-100 px-4 py-3">
                  <p className="truncate text-sm font-semibold text-[#14243A]">
                    {user?.name || "Client"}
                  </p>

                  <p className="truncate text-xs text-slate-500">
                    {user?.email || "Client Account"}
                  </p>
                </div>

                {/* My Profile */}
                <button
                  type="button"
                  onClick={() =>
                    handleNavigation("/dashboard/profile")
                  }
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <UserRound size={17} />
                  My Profile
                </button>

                {/* Account Settings */}
                <button
                  type="button"
                  onClick={() =>
                    handleNavigation("/dashboard/settings")
                  }
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                >
                  <Settings size={17} />
                  Account Settings
                </button>

                <div className="my-1 border-t border-slate-100" />

                {/* Logout */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>

              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
