import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  Mail,
  ShieldCheck,
  ArrowRight,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/common/Button";
import { authAPI } from "../../services/api";
import { ROUTES } from "../../utils/constants";

function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  // Email is passed from the registration page.
  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errors, setErrors] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);

  // Redirect if the user opens this page without an email.
  useEffect(() => {
    if (!email) {
      toast.error("Please register before verifying your email.");
      navigate(ROUTES.REGISTER, { replace: true });
    }
  }, [email, navigate]);

  // OTP resend countdown.
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Handle OTP input.
  const handleOTPChange = (event) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 6);

    setOtp(value);
    setErrors("");
  };

  // Verify OTP.
  const handleVerify = async (event) => {
    event.preventDefault();

    if (otp.length !== 6) {
      setErrors("Please enter the complete 6-digit OTP.");
      return;
    }

    setIsVerifying(true);
    setErrors("");

    try {
      await authAPI.verifyRegistrationOTP({
        email,
        otp,
      });

      toast.success("Email verified and registration completed!");

      navigate(ROUTES.LOGIN, {
        replace: true,
      });
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Invalid or expired OTP. Please try again.";

      setErrors(message);
      toast.error(message);
    } finally {
      setIsVerifying(false);
    }
  };

  // Resend OTP.
  const handleResendOTP = async () => {
    if (timeLeft > 0 || isResending) return;

    setIsResending(true);
    setErrors("");

    try {
      await authAPI.resendRegistrationOTP({
        email,
      });

      setOtp("");
      setTimeLeft(60);

      toast.success("A new OTP has been sent to your email.");
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Unable to resend OTP. Please try again.";

      setErrors(message);
      toast.error(message);
    } finally {
      setIsResending(false);
    }
  };

  const formatTime = (seconds) => {
    return `00:${String(seconds).padStart(2, "0")}`;
  };

  if (!email) {
    return null;
  }

  return (
    <AuthLayout
      eyebrow="EMAIL VERIFICATION"
      title="Verify your email"
      description="One more step to get started with BuildSpace."
    >
      {/* Heading */}
      <div className="mb-7">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <ShieldCheck size={25} />
        </div>

        <h2 className="text-2xl font-bold text-[#14243A]">
          Enter verification code
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          We have sent a 6-digit verification code to
        </p>

        <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#14243A]">
          <Mail size={16} className="text-teal-700" />
          <span className="break-all">{email}</span>
        </div>
      </div>

      {/* OTP Form */}
      <form onSubmit={handleVerify} noValidate>
        <label
          htmlFor="otp"
          className="mb-3 block text-sm font-semibold text-slate-700"
        >
          Verification Code
        </label>

        <input
          id="otp"
          name="otp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="000000"
          value={otp}
          onChange={handleOTPChange}
          disabled={isVerifying}
          aria-label="Six digit email verification code"
          aria-invalid={Boolean(errors)}
          className={`w-full rounded-xl border bg-white px-4 py-4 text-center text-3xl font-bold tracking-[0.6em] text-[#14243A] outline-none transition placeholder:text-slate-300 focus:border-teal-600 focus:ring-4 focus:ring-teal-100 ${
            errors
              ? "border-red-400"
              : "border-slate-200"
          }`}
        />

        {errors && (
          <p className="mt-2 text-sm text-red-600" role="alert">
            {errors}
          </p>
        )}

        <p className="mt-3 text-xs text-slate-500">
          Enter the 6-digit code sent to your registered email address.
        </p>

        {/* Verify Button */}
        <Button
          type="submit"
          fullWidth
          loading={isVerifying}
          disabled={isVerifying || otp.length !== 6}
          className="!mt-6"
        >
          Verify Email
          <ArrowRight size={18} />
        </Button>
      </form>

      {/* Resend OTP */}
      <div className="mt-7 text-center">
        <p className="text-sm text-slate-500">
          Didn't receive the verification code?
        </p>

        <div className="mt-3">
          {timeLeft > 0 ? (
            <p className="text-sm font-medium text-slate-500">
              Resend OTP in{" "}
              <span className="font-bold text-teal-700">
                {formatTime(timeLeft)}
              </span>
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResendOTP}
              disabled={isResending}
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition hover:text-teal-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={isResending ? "animate-spin" : ""}
              />
              {isResending ? "Sending OTP..." : "Resend OTP"}
            </button>
          )}
        </div>
      </div>

      {/* Back to Registration */}
      <div className="mt-8 border-t border-slate-100 pt-5 text-center">
        <Link
          to={ROUTES.REGISTER}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-teal-700"
        >
          <ArrowLeft size={16} />
          Back to registration
        </Link>
      </div>
    </AuthLayout>
  );
}

export default VerifyOTP;