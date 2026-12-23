import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  ShieldCheck,
  CheckCircle,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/common/Button";
import { validatePassword } from "../../utils/validators";

function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Token is supplied through the password reset email link.
  const token = searchParams.get("token");

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle input changes.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  // Calculate password strength.
  const getPasswordStrength = (password) => {
    if (!password) {
      return {
        score: 0,
        label: "Not entered",
      };
    }

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
      return { score, label: "Weak" };
    }

    if (score <= 4) {
      return { score, label: "Medium" };
    }

    return { score, label: "Strong" };
  };

  const strength = getPasswordStrength(formData.newPassword);

  // Validate reset password form.
  const validateForm = () => {
    const newErrors = {};

    const passwordError = validatePassword(formData.newPassword);

    if (passwordError) {
      newErrors.newPassword = passwordError;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your new password.";
    } else if (
      formData.newPassword !== formData.confirmPassword
    ) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (
      formData.newPassword &&
      formData.confirmPassword &&
      formData.newPassword === formData.confirmPassword
    ) {
      // Matching passwords are valid at this stage.
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit reset password request.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!token) {
      toast.error("Invalid or missing password reset link.");
      return;
    }

    if (!validateForm()) {
      toast.error("Please correct the highlighted errors.");
      return;
    }

    setIsSubmitting(true);

    try {
      /*
        Backend integration pending.

        Member 3 must provide an API that:
        1. Verifies the reset token.
        2. Checks token expiry and single-use status.
        3. Securely hashes the new password.
        4. Updates the user's password.
        5. Invalidates the reset token.
      */

      await new Promise((resolve) => setTimeout(resolve, 800));

      setIsSubmitted(true);

      toast.success("Password reset preview completed.");

    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Unable to reset your password. Please try again.";

      toast.error(message);

    } finally {
      setIsSubmitting(false);
    }
  };

  // Success screen.
  if (isSubmitted) {
    return (
      <AuthLayout
        eyebrow="PASSWORD UPDATED"
        title="You're all set!"
        description="Your password reset preview has been completed."
      >
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
            <CheckCircle size={34} />
          </div>

          <h2 className="text-2xl font-bold text-[#14243A]">
            Password reset successful
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            This is currently a frontend preview. Your actual
            password will only change after backend integration.
          </p>

          <Button
            fullWidth
            className="!mt-7"
            onClick={() => navigate("/login", { replace: true })}
          >
            Continue to Login
            <ArrowRight size={18} />
          </Button>
        </div>
      </AuthLayout>
    );
  }

  // Missing token screen.
  if (!token) {
    return (
      <AuthLayout
        eyebrow="ACCOUNT RECOVERY"
        title="Invalid reset link"
        description="A valid password reset link is required to continue."
      >
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm leading-6 text-amber-800">
            Please request a new password reset link using your
            registered email address.
          </p>
        </div>

        <Button
          fullWidth
          className="!mt-6"
          onClick={() => navigate("/forgot-password")}
        >
          Request New Reset Link
        </Button>

        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      eyebrow="ACCOUNT RECOVERY"
      title="Create a new password"
      description="Choose a strong password to protect your BuildSpace account."
    >
      <div className="mb-7">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <KeyRound size={24} />
        </div>

        <h2 className="text-2xl font-bold text-[#14243A]">
          Reset your password
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Enter your new password below and confirm it.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        {/* New password */}
        <div>
          <label
            htmlFor="newPassword"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            New Password
            <span className="ml-1 text-red-500">*</span>
          </label>

          <div className="relative">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <LockKeyhole size={18} />
            </div>

            <input
              id="newPassword"
              name="newPassword"
              type={showPassword ? "text" : "password"}
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="Enter your new password"
              autoComplete="new-password"
              className={`w-full rounded-xl border bg-white py-3 pl-10 pr-12 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 ${
                errors.newPassword
                  ? "border-red-400"
                  : "border-slate-200"
              }`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-700"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          {errors.newPassword && (
            <p className="mt-1 text-xs text-red-500">
              {errors.newPassword}
            </p>
          )}

          {/* Password strength */}
          {formData.newPassword && (
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-slate-500">
                  Password strength
                </span>

                <span
                  className={`font-semibold ${
                    strength.label === "Strong"
                      ? "text-green-600"
                      : strength.label === "Medium"
                        ? "text-amber-600"
                        : "text-red-500"
                  }`}
                >
                  {strength.label}
                </span>
              </div>

              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`h-1.5 flex-1 rounded-full ${
                      level <= strength.score
                        ? strength.label === "Strong"
                          ? "bg-green-500"
                          : strength.label === "Medium"
                            ? "bg-amber-500"
                            : "bg-red-500"
                        : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Confirm New Password
            <span className="ml-1 text-red-500">*</span>
          </label>

          <div className="relative">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <LockKeyhole size={18} />
            </div>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your new password"
              autoComplete="new-password"
              className={`w-full rounded-xl border bg-white py-3 pl-10 pr-12 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 ${
                errors.confirmPassword
                  ? "border-red-400"
                  : "border-slate-200"
              }`}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={
                showConfirmPassword
                  ? "Hide password confirmation"
                  : "Show password confirmation"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-700"
            >
              {showConfirmPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-red-500">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Password requirements */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-slate-700">
            Password requirements
          </p>

          <ul className="space-y-1.5 text-xs text-slate-500">
            <li>• At least 8 characters</li>
            <li>• Include uppercase and lowercase letters</li>
            <li>• Include at least one number</li>
            <li>• Include a special character for a stronger password</li>
            <li>• Both password fields must match</li>
          </ul>
        </div>

        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting}
          className="!mt-6"
        >
          Reset Password
          <ArrowRight size={18} />
        </Button>
      </form>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
        <ShieldCheck size={15} className="text-teal-600" />
        Your password is protected by secure authentication.
      </div>

      <Link
        to="/login"
        className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
      >
        <ArrowLeft size={16} />
        Back to Login
      </Link>
    </AuthLayout>
  );
}

export default ResetPassword;
