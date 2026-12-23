import { ArrowLeft } from "lucide-react";
import Button from "../common/Button";

function PageHeader({
  title,
  description,
  eyebrow,
  showBackButton = false,
  backLabel = "Go Back",
  onBack,
  actionLabel,
  onAction,
  actionIcon,
  children,
}) {
  return (
    <div className="mb-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        {/* Heading section */}
        <div className="min-w-0">
          {eyebrow && (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-600">
              {eyebrow}
            </p>
          )}

          <h1 className="text-2xl font-bold tracking-tight text-[#14243A] sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              {description}
            </p>
          )}
        </div>

        {/* Action buttons */}
        {(showBackButton || actionLabel || children) && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {showBackButton && (
              <Button
                variant="outline"
                onClick={onBack}
                className="!border-slate-200 !text-slate-600"
              >
                <ArrowLeft size={16} />
                <span className="ml-2">{backLabel}</span>
              </Button>
            )}

            {actionLabel && (
              <Button onClick={onAction}>
                {actionIcon}
                <span className={actionIcon ? "ml-2" : ""}>
                  {actionLabel}
                </span>
              </Button>
            )}

            {children}
          </div>
        )}
      </div>
    </div>
  );
}

export default PageHeader;
