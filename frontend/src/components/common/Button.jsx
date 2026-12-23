import { LoaderCircle } from "lucide-react";

const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "medium",
  loading = false,
  disabled = false,
  fullWidth = false,
  onClick,
  className = "",
}) => {

  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60";

  const variants = {
    primary:
      "bg-teal-600 text-white hover:bg-teal-700 focus:ring-teal-100 shadow-sm",

    secondary:
      "bg-[#14243A] text-white hover:bg-[#203751] focus:ring-slate-200",

    outline:
      "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-100",

    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-100",

    ghost:
      "bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-100",
  };

  const sizes = {
    small: "px-3 py-2 text-xs",
    medium: "px-5 py-2.5 text-sm",
    large: "px-6 py-3.5 text-base",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseStyles}
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.medium}
        ${widthStyle}
        ${className}
      `}
    >
      {loading && (
        <LoaderCircle
          size={18}
          className="animate-spin"
        />
      )}

      {children}
    </button>
  );
};

export default Button;
