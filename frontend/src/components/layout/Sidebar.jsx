
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Building2,
  Globe,
  LogOut,
  Layers3,
  ChevronLeft,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import { DASHBOARD_MENU, ROUTES } from "../../utils/constants";
import Button from "../common/Button";

const iconMap = {
  LayoutDashboard,
  Building2,
  Globe,
};

function Sidebar({ isOpen = true, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate(ROUTES.LOGIN, { replace: true });
    } catch {
      // AuthContext handles logout errors.
    }
  };

  const handleExplorePlans = () => {
    navigate("/dashboard/website-plans");
    onClose?.();
  };

  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[min(18rem,calc(100vw-2rem))] flex-col overflow-y-auto border-r border-white/10 bg-[#14243A] text-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-white">
              <Layers3 size={23} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                BuildSpace
              </h1>
              <p className="text-xs text-slate-400">
                Website Builder
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <ChevronLeft size={20} />
          </button>
        </div>

        {/* Workspace */}
        <div className="px-6 pb-3 pt-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Workspace
          </p>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-2 px-4">
          {DASHBOARD_MENU.map((item) => {
            const Icon = iconMap[item.icon] || LayoutDashboard;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-teal-500 text-white shadow-lg shadow-teal-950/20"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Explore website plans */}
        <button
          type="button"
          onClick={handleExplorePlans}
          className="group mx-4 mb-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition-all duration-200 hover:border-teal-400/40 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-teal-400"
        >
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles
                size={17}
                className="text-teal-300"
              />

              <p className="text-sm font-semibold text-white">
                Build your brand
              </p>
            </div>

            <ArrowUpRight
              size={16}
              className="text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300"
            />
          </div>

          <p className="mb-3 text-xs leading-5 text-slate-400">
            Create a professional website for your business with our
            customizable themes.
          </p>

          <span className="text-xs font-semibold text-teal-300">
            Explore website plans →
          </span>
        </button>

        {/* Logged-in user information */}
        <div className="border-t border-white/10 p-4">
          <div className="mb-4 flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-500/20 text-sm font-bold text-teal-300">
              {getInitials(user?.name)}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name || "Client"}
              </p>

              <p className="truncate text-xs text-slate-400">
                {user?.email || "Client Account"}
              </p>
            </div>
          </div>

          <Button
            variant="ghost"
            fullWidth
            onClick={handleLogout}
            className="!justify-start !text-slate-300 hover:!bg-red-500/10 hover:!text-red-300"
          >
            <LogOut size={17} />
            <span className="ml-2">Logout</span>
          </Button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
