
import { isValidElement } from "react";
import { AlertCircle } from "lucide-react";

const Input = ({
  label,
  name,
  type = "text",
  placeholder = "",
  value,
  onChange,
  onBlur,
  required = false,
  disabled = false,
  error = "",
  helperText = "",
  icon: Icon,
  className = "",
  autoComplete,
}) => {
  // Support both icon={Mail} and icon={<Mail />}
  const iconElement = isValidElement(Icon)
    ? Icon
    : Icon
      ? <Icon size={18} />
      : null;

  const errorId = `${name}-error`;
  const helperId = `${name}-helper`;

  const describedBy = [
    error ? errorId : null,
    helperText && !error ? helperId : null,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className="w-full space-y-1.5">

      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-semibold text-slate-700"
        >
          {label}

          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative">

        {/* Left icon */}
        {iconElement && (
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3.5 text-slate-400">
            {iconElement}
          </div>
        )}

        {/* Input field */}
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`
            w-full rounded-xl border bg-white
            ${iconElement ? "pl-11 pr-4" : "px-4"}
            py-3 text-sm text-slate-800
            outline-none transition-all duration-200
            placeholder:text-slate-400
            disabled:cursor-not-allowed
            disabled:bg-slate-100

            ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50"
                : "border-slate-200 focus:border-teal-600 focus:ring-4 focus:ring-teal-50"
            }

            ${className}
          `}
        />
      </div>

      {/* Field-specific error message */}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600"
        >
          <AlertCircle size={14} className="shrink-0" />
          <span>{error}</span>
        </p>
      )}

      {/* Helper text */}
      {!error && helperText && (
        <p
          id={helperId}
          className="text-xs text-slate-500"
        >
          {helperText}
        </p>
      )}

    </div>
  );
};

export default Input;
