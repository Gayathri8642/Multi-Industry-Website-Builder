
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LogIn,
  Mail,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/common/Input";
import PasswordInput from "../../components/common/PasswordInput";
import Button from "../../components/common/Button";
import useAuth from "../../hooks/useAuth";
import { validateEmail } from "../../utils/validators";
import { ROUTES } from "../../utils/constants";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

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

  // Validate login form.
  const validateForm = () => {
    const newErrors = {};

    const emailError = validateEmail(formData.email);

    if (emailError) {
      newErrors.email = emailError;
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit login form.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      toast.error("Please enter valid login details.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await login({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        rememberMe,
      });

      if (!result?.success) {
        toast.error(
          result?.message || "Login failed. Please try again."
        );
        return;
      }

      toast.success("Login successful. Welcome back!");

      const redirectPath = location.state?.from?.pathname;

      navigate(
        redirectPath?.startsWith("/dashboard")
          ? redirectPath
          : ROUTES.DASHBOARD,
        { replace: true }
      );

    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Invalid email or password. Please try again.";

      toast.error(message);

    } finally {
      setIsSubmitting(false);
    }
  };

  // Navigate to Forgot Password page.
  const handleForgotPassword = () => {
    navigate("/forgot-password");
  };

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      title="Sign in to your account"
      description="Access your business workspace and continue building your professional website."
    >
      <div className="mb-7">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <LogIn size={24} />
        </div>

        <h2 className="text-2xl font-bold text-[#14243A]">
          Welcome back!
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Enter your credentials to access your dashboard.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
          autoComplete="email"
          icon={<Mail size={18} />}
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          required
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) =>
                setRememberMe(event.target.checked)
              }
              className="h-4 w-4 rounded border-slate-300 accent-teal-600"
            />
            Remember me
          </label>

          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting}
          className="!mt-6"
        >
          Sign In
          <ArrowRight size={18} />
        </Button>
      </form>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
        <ShieldCheck size={15} className="text-teal-600" />
        Your account is protected by secure authentication.
      </div>

      <p className="mt-7 text-center text-sm text-slate-500">
        Don't have an account?{" "}

        <Link
          to={ROUTES.REGISTER}
          className="font-semibold text-teal-700 hover:text-teal-800"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
