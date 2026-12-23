import { useState } from "react";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  AlertCircle,
} from "lucide-react";

const PasswordInput = ({
  label = "Password",
  name = "password",
  placeholder = "Enter your password",
  value,
  onChange,
  onBlur,
  required = false,
  disabled = false,
  error = "",
  helperText = "",
  autoComplete = "current-password",
}) => {

  const [showPassword, setShowPassword] = useState(false);


  return (
    <div className="w-full space-y-1.5">

      {/* Password label */}

      <label
        htmlFor={name}
        className="block text-sm font-semibold text-slate-700"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>


      {/* Password input wrapper */}

      <div className="relative">

        {/* Lock icon */}

        <LockKeyhole
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />


        {/* Password input */}

        <input
          id={name}
          name={name}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : undefined
          }
          className={`
            w-full rounded-xl border bg-white
            py-3 pl-11 pr-12 text-sm text-slate-800
            outline-none transition-all duration-200
            placeholder:text-slate-400

            disabled:cursor-not-allowed
            disabled:bg-slate-100

            ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50"
                : "border-slate-200 focus:border-teal-600 focus:ring-4 focus:ring-teal-50"
            }
          `}
        />


        {/* Show / Hide password button */}

        <button
          type="button"
          onClick={() =>
            setShowPassword((previous) => !previous)
          }
          disabled={disabled}
          aria-label={
            showPassword ? "Hide password" : "Show password"
          }
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-600 disabled:cursor-not-allowed"
        >
          {showPassword ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>

      </div>


      {/* Error message */}

      {error && (
        <p
          id={`${name}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600"
        >
          <AlertCircle size={14} />
          {error}
        </p>
      )}


      {/* Helper text */}

      {!error && helperText && (
        <p className="text-xs text-slate-500">
          {helperText}
        </p>
      )}

    </div>
  );
};

export default PasswordInput;
