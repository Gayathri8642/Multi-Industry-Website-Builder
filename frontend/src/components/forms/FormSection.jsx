import { CheckCircle2, Circle } from "lucide-react";

function FormSection({
  title,
  description,
  icon: Icon,
  step,
  isActive = false,
  isCompleted = false,
  children,
  className = "",
}) {
  return (
    <section
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-all ${
        isActive
          ? "border-teal-300 ring-2 ring-teal-500/10"
          : "border-slate-200"
      } ${className}`}
    >
      {/* Section heading */}
      <div className="flex items-start gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
        {/* Step indicator */}
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
            isCompleted
              ? "bg-teal-50 text-teal-700"
              : isActive
                ? "bg-teal-600 text-white"
                : "bg-slate-100 text-slate-500"
          }`}
        >
          {isCompleted ? (
            <CheckCircle2 size={21} />
          ) : Icon ? (
            <Icon size={21} />
          ) : (
            <span className="text-sm font-bold">{step}</span>
          )}
        </div>

        {/* Title and description */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-[#14243A] sm:text-lg">
              {title}
            </h3>

            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-1 text-[10px] font-bold text-teal-700">
                <CheckCircle2 size={12} />
                Completed
              </span>
            )}

            {isActive && !isCompleted && (
              <span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-700">
                In Progress
              </span>
            )}
          </div>

          {description && (
            <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
              {description}
            </p>
          )}
        </div>

        {!isCompleted && !isActive && (
          <Circle
            size={19}
            className="mt-1 shrink-0 text-slate-300"
          />
        )}
      </div>

      {/* Section content */}
      <div className="px-5 py-6 sm:px-6">
        {children}
      </div>
    </section>
  );
}

export default FormSection;
