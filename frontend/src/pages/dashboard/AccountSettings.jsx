
import { useState } from "react";
import toast from "react-hot-toast";
import {
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  MonitorSmartphone,
  Save,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import useAuth from "../../hooks/useAuth";
import { authAPI } from "../../services/api";

function AccountSettings() {
  const { user } = useAuth();

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setPasswordData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ============================================
  // CHANGE PASSWORD
  // ============================================

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      toast.error("Please complete all password fields.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      toast.error(
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      toast.error("New passwords do not match.");
      return;
    }

    if (
      passwordData.currentPassword ===
      passwordData.newPassword
    ) {
      toast.error(
        "New password must be different from the current password."
      );
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await authAPI.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      toast.success(
        response.data.message || "Password changed successfully!"
      );

      // Clear form after successful password change
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setShowCurrentPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);

    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Unable to change password. Please try again.";

      toast.error(message);

    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // RESET PASSWORD FORM
  // ============================================

  const handleReset = () => {
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  // ============================================
  // ACCOUNT STATUS
  // ============================================

  const accountStatus = user?.status || "Not verified";

  const statusClass =
    accountStatus.toLowerCase() === "active"
      ? "bg-teal-50 text-teal-700"
      : accountStatus.toLowerCase() === "suspended"
        ? "bg-red-50 text-red-700"
        : "bg-slate-100 text-slate-600";

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="ACCOUNT"
        title="Account Settings"
        description="Manage your account security and preferences."
      />

      <div className="mx-auto max-w-4xl space-y-6">

        {/* Security Settings */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <LockKeyhole size={22} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#14243A]">
                  Security Settings
                </h3>

                <p className="text-sm text-slate-500">
                  Update your account password.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handlePasswordSubmit}
            className="space-y-5 p-6"
          >

            {/* Current Password */}

            <div className="relative">
              <Input
                label="Current Password"
                name="currentPassword"
                type={
                  showCurrentPassword ? "text" : "password"
                }
                value={passwordData.currentPassword}
                onChange={handleChange}
                placeholder="Enter current password"
                icon={LockKeyhole}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowCurrentPassword((previous) => !previous)
                }
                aria-label="Toggle current password visibility"
                className="absolute right-3 top-[38px] rounded-md p-1 text-slate-400 hover:text-slate-700"
              >
                {showCurrentPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {/* New Password */}

            <div className="relative">
              <Input
                label="New Password"
                name="newPassword"
                type={
                  showNewPassword ? "text" : "password"
                }
                value={passwordData.newPassword}
                onChange={handleChange}
                placeholder="Enter new password"
                icon={LockKeyhole}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowNewPassword((previous) => !previous)
                }
                aria-label="Toggle new password visibility"
                className="absolute right-3 top-[38px] rounded-md p-1 text-slate-400 hover:text-slate-700"
              >
                {showNewPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {/* Confirm New Password */}

            <div className="relative">
              <Input
                label="Confirm New Password"
                name="confirmPassword"
                type={
                  showConfirmPassword ? "text" : "password"
                }
                value={passwordData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your new password"
                icon={LockKeyhole}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((previous) => !previous)
                }
                aria-label="Toggle confirm password visibility"
                className="absolute right-3 top-[38px] rounded-md p-1 text-slate-400 hover:text-slate-700"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Use at least 8 characters for your new password.
            </p>

            {/* Action Buttons */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">

              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
              >
                Clear
              </Button>

              <Button
                type="submit"
                disabled={isSubmitting}
              >
                <Save size={17} />
                {isSubmitting
                  ? "Updating..."
                  : "Update Password"}
              </Button>

            </div>

          </form>
        </section>

        {/* Account Information */}

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#14243A]">
                Account Information
              </h3>

              <p className="text-sm text-slate-500">
                Your current account details.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">
                Account Name
              </span>

              <span className="text-sm font-semibold text-[#14243A]">
                {user?.name || "Client"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">
                Email Address
              </span>

              <span className="break-all text-right text-sm font-semibold text-[#14243A]">
                {user?.email || "Not available"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">
                Account Status
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}
              >
                {accountStatus}
              </span>
            </div>

          </div>
        </section>

        {/* Session Information */}

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <MonitorSmartphone size={22} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#14243A]">
                Session Management
              </h3>

              <p className="text-sm text-slate-500">
                Manage your current account session.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-[#14243A]">
              Current session
            </p>

            <p className="mt-1 text-sm text-slate-500">
              You are currently signed in to your BuildSpace account.
            </p>
          </div>

        </section>

      </div>
    </DashboardLayout>
  );
}

export default AccountSettings;
