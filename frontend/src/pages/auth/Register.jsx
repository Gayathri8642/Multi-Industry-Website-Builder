
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserPlus,
  Mail,
  UserRound,
  ArrowRight,
} from "lucide-react";
import toast from "react-hot-toast";

import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/common/Input";
import PasswordInput from "../../components/common/PasswordInput";
import Button from "../../components/common/Button";
import { authAPI } from "../../services/api";

import {
  validateName,
  validateEmail,
  validatePassword,
} from "../../utils/validators";

import { ROUTES } from "../../utils/constants";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes and clear the corrected field error.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => {
      const updatedErrors = {
        ...previous,
        [name]: "",
      };

      // Recheck confirm password when either password changes.
      if (name === "password" || name === "confirmPassword") {
        updatedErrors.confirmPassword = "";
      }

      return updatedErrors;
    });
  };

  // Validate all registration fields.
  const validateForm = () => {
    const newErrors = {};

    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    if (nameError) {
      newErrors.name = nameError;
    }

    if (emailError) {
      newErrors.email = emailError;
    }

    if (passwordError) {
      newErrors.password = passwordError;
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Request OTP during registration.
  const handleSubmit = async (event) => {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      toast.error("Please correct the highlighted fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const registrationData = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };

      await authAPI.requestRegistrationOTP(registrationData);

      toast.success("OTP sent successfully. Check your email.");

      navigate("/verify-otp", {
        state: {
          email: registrationData.email,
        },
      });
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to send OTP. Please try again.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="GET STARTED"
      title="Create your account"
      description="Join BuildSpace and create a professional website for your business."
    >
      <div className="mb-7">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <UserPlus size={24} />
        </div>

        <h2 className="text-2xl font-bold text-[#14243A]">
          Create your account
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Enter your details to get started.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        {/* Full Name */}
        <Input
          label="Full Name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
          autoComplete="name"
          icon={<UserRound size={18} />}
        />

        {/* Email Address */}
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

        {/* Password */}
        <PasswordInput
          label="Password"
          name="password"
          placeholder="Create a strong password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          required
          autoComplete="new-password"
        />

        {/* Confirm Password */}
        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Re-enter your password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          required
          autoComplete="new-password"
        />

        {/* Password requirements */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="mb-1 text-xs font-semibold text-slate-700">
            Password requirements
          </p>

          <p className="text-xs leading-5 text-slate-500">
            At least 8 characters, including uppercase,
            lowercase, and one number.
          </p>
        </div>

        {/* Submit button */}
        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting}
          className="!mt-6"
        >
          Send Verification OTP
          <ArrowRight size={18} />
        </Button>
      </form>

      {/* Login link */}
      <p className="mt-7 text-center text-sm text-slate-500">
        Already have an account?{" "}

        <Link
          to={ROUTES.LOGIN}
          className="font-semibold text-teal-700 hover:text-teal-800"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
