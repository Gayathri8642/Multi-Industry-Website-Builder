import { ArrowRight } from "lucide-react";

const SectionHeader = ({
  title,
  description,
  eyebrow,
  icon: Icon,
  actionLabel,
  onAction,
  className = "",
}) => {
  return (
    <div
      className={`
        flex flex-col gap-4 sm:flex-row
        sm:items-center sm:justify-between
        ${className}
      `}
    >

      {/* Heading content */}

      <div className="flex items-start gap-3">

        {/* Optional icon */}

        {Icon && (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Icon size={21} />
          </div>
        )}

        <div className="space-y-1">

          {/* Eyebrow text */}

          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
              {eyebrow}
            </p>
          )}

          {/* Main title */}

          <h2 className="text-xl font-bold tracking-tight text-[#14243A] sm:text-2xl">
            {title}
          </h2>

          {/* Description */}

          {description && (
            <p className="max-w-2xl text-sm leading-6 text-slate-500">
              {description}
            </p>
          )}

        </div>
      </div>


      {/* Optional action button */}

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-teal-700 transition hover:text-teal-800 sm:self-center"
        >
          {actionLabel}
          <ArrowRight size={16} />
        </button>
      )}

    </div>
  );
};

export default SectionHeader;
