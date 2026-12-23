import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { validateEmail } from "../../utils/validators";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle email input.
  const handleChange = (event) => {
    setEmail(event.target.value);
    setError("");
    setIsSubmitted(false);
  };

  // Validate email.
  const validateForm = () => {
    const emailError = validateEmail(email);

    if (emailError) {
      setError(emailError);
      return false;
    }

    setError("");
    return true;
  };

  // Submit forgot password request.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      /*
        Backend integration will be added after
        Member 3 provides the forgot password API.
      */

      // Temporary frontend preview.
      await new Promise((resolve) => setTimeout(resolve, 800));

      setIsSubmitted(true);

      toast.success("Password reset request submitted.");

    } catch (submitError) {
      const message =
        submitError?.response?.data?.message ||
        "Unable to process your request. Please try again.";

      toast.error(message);

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="ACCOUNT RECOVERY"
      title="Forgot your password?"
      description="Don't worry. Enter your registered email address and we'll help you recover access to your account."
    >
      <div className="mb-7">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          {isSubmitted ? (
            <CheckCircle size={24} />
          ) : (
            <Mail size={24} />
          )}
        </div>

        <h2 className="text-2xl font-bold text-[#14243A]">
          {isSubmitted
            ? "Check your email"
            : "Reset your password"}
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {isSubmitted
            ? "If an account exists with this email address, password reset instructions can be sent to it."
            : "Enter the email address associated with your BuildSpace account. We'll help you reset your password."}
        </p>
      </div>

      {!isSubmitted ? (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          <Input
            label="Registered Email Address"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={handleChange}
            error={error}
            required
            autoComplete="email"
            icon={<Mail size={18} />}
          />

          <Button
            type="submit"
            fullWidth
            loading={isSubmitting}
            disabled={isSubmitting}
            className="!mt-6"
          >
            Send Reset Link
            <ArrowRight size={18} />
          </Button>
        </form>
      ) : (
        <div className="rounded-xl border border-teal-100 bg-teal-50 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle
              size={20}
              className="mt-0.5 shrink-0 text-teal-600"
            />

            <div>
              <p className="text-sm font-semibold text-teal-900">
                Request submitted
              </p>

              <p className="mt-1 break-all text-sm text-teal-700">
                Email entered: {email}
              </p>

              <p className="mt-2 text-xs leading-5 text-teal-700">
                This is currently a frontend preview. Actual email
                delivery requires backend integration.
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            fullWidth
            onClick={() => setIsSubmitted(false)}
            className="!mt-4"
          >
            Try another email
          </Button>
        </div>
      )}

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
        <ShieldCheck size={15} className="text-teal-600" />
        Your account information is kept secure.
      </div>

      <Link
        to="/login"
        className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
      >
        <ArrowLeft size={16} />
        Back to Login
      </Link>
    </AuthLayout>
  );
}

export default ForgotPassword;
