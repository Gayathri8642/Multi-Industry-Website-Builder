import { useState } from "react";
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
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";

// Temporary notification data for frontend testing.
const initialNotifications = [
  {
    id: 1,
    title: "Welcome to BuildSpace!",
    message:
      "Your account has been created successfully. Welcome to our website builder platform.",
    category: "Account",
    icon: UserCheck,
    date: "Today",
    time: "10:30 AM",
    isRead: false,
  },
  {
    id: 2,
    title: "Complete your business profile",
    message:
      "Add your company information, logo and services to continue building your website.",
    category: "Business",
    icon: Building2,
    date: "Today",
    time: "09:45 AM",
    isRead: false,
  },
  {
    id: 3,
    title: "Website information updated",
    message:
      "Your business information has been successfully updated.",
    category: "Website",
    icon: Globe,
    date: "Yesterday",
    time: "04:20 PM",
    isRead: true,
  },
  {
    id: 4,
    title: "Account security reminder",
    message:
      "Keep your account secure by using a strong and unique password.",
    category: "Account",
    icon: Info,
    date: "Yesterday",
    time: "11:15 AM",
    isRead: true,
  },
  {
    id: 5,
    title: "Payment information",
    message:
      "Your selected website plan and payment information will appear here.",
    category: "Payment",
    icon: CreditCard,
    date: "20 Dec 2026",
    time: "02:00 PM",
    isRead: true,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [activeFilter, setActiveFilter] = useState("All");

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (activeFilter === "Unread") {
        return !notification.isRead;
      }

      if (activeFilter === "Read") {
        return notification.isRead;
      }

      return true;
    }
  );

  // Mark one notification as read.
  const handleMarkAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  // Mark all notifications as read.
  const handleMarkAllAsRead = () => {
    if (unreadCount === 0) {
      toast("All notifications are already read.");
      return;
    }

    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );

    toast.success("All notifications marked as read.");
  };

  // Delete one notification.
  const handleDelete = (id) => {
    setNotifications((previous) =>
      previous.filter(
        (notification) => notification.id !== id
      )
    );

    toast.success("Notification deleted.");
  };

  // Clear all notifications.
  const handleClearAll = () => {
    if (notifications.length === 0) {
      toast("There are no notifications to clear.");
      return;
    }

    setNotifications([]);
    toast.success("All notifications cleared.");
  };

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="ACTIVITY"
        title="Notifications"
        description="Stay updated with your account, business and website activities."
      />

      <div className="mx-auto max-w-5xl space-y-6">

        {/* Notification Summary */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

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

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Read
              </p>

              <CheckCircle2 className="text-green-600" size={21} />
            </div>

            <h3 className="mt-3 text-3xl font-bold text-[#14243A]">
              {notifications.length - unreadCount}
            </h3>
          </div>

        </div>

        {/* Notification List */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Header */}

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
              >
                <Trash2 size={16} />
                Clear all
              </Button>

            </div>
          </div>

          {/* Filters */}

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

          </div>

          {/* Notification Items */}

          <div className="divide-y divide-slate-100">

            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => {
                const Icon = notification.icon;

                return (
                  <div
                    key={notification.id}
                    className={`flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-start sm:px-6 ${
                      !notification.isRead
                        ? "bg-teal-50/30"
                        : "bg-white"
                    }`}
                  >

                    {/* Icon */}

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Icon size={21} />
                    </div>

                    {/* Content */}

                    <div className="min-w-0 flex-1">

                      <div className="flex flex-wrap items-center gap-2">

                        <h4 className="text-sm font-bold text-[#14243A]">
                          {notification.title}
                        </h4>

                        {!notification.isRead && (
                          <span className="h-2 w-2 rounded-full bg-teal-600" />
                        )}

                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {notification.category}
                        </span>

                      </div>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {notification.message}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {notification.date} at {notification.time}
                      </p>

                    </div>

                    {/* Actions */}

                    <div className="flex shrink-0 items-center gap-2">

                      {!notification.isRead && (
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
