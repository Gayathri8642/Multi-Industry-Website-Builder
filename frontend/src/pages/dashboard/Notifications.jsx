
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  Bell,
  CheckCheck,
  Trash2,
  UserCheck,
  Building2,
  Globe,
  CreditCard,
  Info,
  CheckCircle2,
  Inbox,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";

import { notificationsAPI } from "../../services/api";

/* ============================================
   NOTIFICATION CATEGORY ICONS
============================================ */

const getNotificationIcon = (category) => {
  const icons = {
    Account: UserCheck,
    Business: Building2,
    Website: Globe,
    Payment: CreditCard,
    General: Info,
  };

  return icons[category] || Bell;
};

/* ============================================
   FORMAT DATE
============================================ */

const formatDate = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

/* ============================================
   NOTIFICATIONS COMPONENT
============================================ */

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  /* ============================================
     FETCH NOTIFICATIONS
     No synchronous loading state update here.
  ============================================ */

  useEffect(() => {
    let ignore = false;

    const loadNotifications = async () => {
      try {
        setError(false);

        const response = await notificationsAPI.getAll();

        if (!ignore) {
          setNotifications(
            response.data.notifications || []
          );
        }
      } catch (err) {
        console.error("Fetch notifications error:", err);

        if (!ignore) {
          setError(true);

          toast.error(
            err.response?.data?.message ||
              "Unable to fetch notifications."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadNotifications();

    return () => {
      ignore = true;
    };
  }, [refreshKey]);

  /* ============================================
     REFRESH NOTIFICATIONS
  ============================================ */

  const handleRefresh = () => {
    setLoading(true);
    setRefreshKey((previous) => previous + 1);
  };

  /* ============================================
     NOTIFICATION COUNTS
  ============================================ */

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  const readCount = notifications.length - unreadCount;

  /* ============================================
     FILTER NOTIFICATIONS
  ============================================ */

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (activeFilter === "Unread") {
        return !notification.is_read;
      }

      if (activeFilter === "Read") {
        return notification.is_read;
      }

      return true;
    }
  );

  /* ============================================
     MARK ONE AS READ
  ============================================ */

  const handleMarkAsRead = async (id) => {
    try {
      await notificationsAPI.markAsRead(id);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === id
            ? { ...notification, is_read: true }
            : notification
        )
      );

      toast.success("Notification marked as read.");
    } catch (err) {
      console.error("Mark as read error:", err);

      toast.error(
        err.response?.data?.message ||
          "Unable to update notification."
      );
    }
  };

  /* ============================================
     MARK ALL AS READ
  ============================================ */

  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0) {
      toast("All notifications are already read.");
      return;
    }

    try {
      await notificationsAPI.markAllAsRead();

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          is_read: true,
        }))
      );

      toast.success("All notifications marked as read.");
    } catch (err) {
      console.error("Mark all as read error:", err);

      toast.error(
        err.response?.data?.message ||
          "Unable to update notifications."
      );
    }
  };

  /* ============================================
     DELETE ONE NOTIFICATION
  ============================================ */

  const handleDelete = async (id) => {
    try {
      await notificationsAPI.deleteOne(id);

      setNotifications((previous) =>
        previous.filter(
          (notification) => notification.id !== id
        )
      );

      toast.success("Notification deleted.");
    } catch (err) {
      console.error("Delete notification error:", err);

      toast.error(
        err.response?.data?.message ||
          "Unable to delete notification."
      );
    }
  };

  /* ============================================
     DELETE ALL NOTIFICATIONS
  ============================================ */

  const handleClearAll = async () => {
    if (notifications.length === 0) {
      toast("There are no notifications to clear.");
      return;
    }

    try {
      await notificationsAPI.deleteAll();

      setNotifications([]);

      toast.success("All notifications cleared.");
    } catch (err) {
      console.error("Clear all error:", err);

      toast.error(
        err.response?.data?.message ||
          "Unable to clear notifications."
      );
    }
  };

  /* ============================================
     UI
  ============================================ */

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="ACTIVITY"
        title="Notifications"
        description="Stay updated with your account, business and website activities."
      />

      <div className="mx-auto max-w-5xl space-y-6">

        {/* NOTIFICATION SUMMARY */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* TOTAL */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Notifications
              </p>

              <Bell className="text-teal-600" size={21} />
            </div>

            <h3 className="mt-3 text-3xl font-bold text-[#14243A]">
              {notifications.length}
            </h3>
          </div>

          {/* UNREAD */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Unread
              </p>

              <Inbox className="text-amber-600" size={21} />
            </div>

            <h3 className="mt-3 text-3xl font-bold text-[#14243A]">
              {unreadCount}
            </h3>
          </div>

          {/* READ */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Read
              </p>

              <CheckCircle2 className="text-green-600" size={21} />
            </div>

            <h3 className="mt-3 text-3xl font-bold text-[#14243A]">
              {readCount}
            </h3>
          </div>

        </div>

        {/* NOTIFICATION LIST */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* HEADER */}

          <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

            <div>
              <h3 className="text-lg font-bold text-[#14243A]">
                All Notifications
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                You have {unreadCount} unread notifications.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleMarkAllAsRead}
                disabled={unreadCount === 0 || loading}
              >
                <CheckCheck size={16} />
                Mark all as read
              </Button>

              <Button
                type="button"
                variant="outline"
                color="danger"
                size="sm"
                onClick={handleClearAll}
                disabled={notifications.length === 0 || loading}
              >
                <Trash2 size={16} />
                Clear all
              </Button>

            </div>
          </div>

          {/* FILTERS */}

          <div className="flex flex-wrap gap-2 border-b border-slate-100 px-5 py-4 sm:px-6">

            {["All", "Unread", "Read"].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="ml-auto flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200 disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

          </div>

          {/* NOTIFICATION ITEMS */}

          <div className="divide-y divide-slate-100">

            {loading ? (
              <div className="flex items-center justify-center gap-3 py-16 text-slate-500">
                <LoaderCircle
                  className="animate-spin"
                  size={22}
                />
                Loading notifications...
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <Inbox size={32} className="text-red-400" />

                <h3 className="mt-4 text-lg font-bold text-[#14243A]">
                  Unable to load notifications
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Please check your connection and try again.
                </p>

                <button
                  type="button"
                  onClick={handleRefresh}
                  className="mt-5 rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700"
                >
                  Try Again
                </button>
              </div>
            ) : filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => {
                const Icon = getNotificationIcon(
                  notification.category
                );

                return (
                  <div
                    key={notification.id}
                    className={`flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-start sm:px-6 ${
                      !notification.is_read
                        ? "bg-teal-50/30"
                        : "bg-white"
                    }`}
                  >

                    {/* ICON */}

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Icon size={21} />
                    </div>

                    {/* CONTENT */}

                    <div className="min-w-0 flex-1">

                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-bold text-[#14243A]">
                          {notification.title}
                        </h4>

                        {!notification.is_read && (
                          <span className="h-2 w-2 rounded-full bg-teal-600" />
                        )}

                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {notification.category || "General"}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {notification.message}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {formatDate(notification.created_at)}
                      </p>

                    </div>

                    {/* ACTIONS */}

                    <div className="flex shrink-0 items-center gap-2">

                      {!notification.is_read && (
                        <button
                          type="button"
                          onClick={() =>
                            handleMarkAsRead(notification.id)
                          }
                          title="Mark as read"
                          aria-label={`Mark ${notification.title} as read`}
                          className="rounded-lg p-2 text-teal-700 transition hover:bg-teal-50"
                        >
                          <CheckCheck size={18} />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          handleDelete(notification.id)
                        }
                        title="Delete notification"
                        aria-label={`Delete ${notification.title}`}
                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <Inbox size={30} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#14243A]">
                  No notifications found
                </h3>

                <p className="mt-2 max-w-sm text-sm text-slate-500">
                  {activeFilter === "Unread"
                    ? "You're all caught up! There are no unread notifications."
                    : activeFilter === "Read"
                      ? "You don't have any read notifications."
                      : "You don't have any notifications right now."}
                </p>

              </div>
            )}

          </div>

        </section>
      </div>
    </DashboardLayout>
  );
}

export default Notifications;
