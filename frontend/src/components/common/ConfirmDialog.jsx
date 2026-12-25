import {
  AlertTriangle,
  X,
  LoaderCircle,
} from "lucide-react";


const ConfirmDialog = ({
  isOpen = false,
  title = "Are you sure?",
  message = "Please confirm that you want to continue.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  loading = false,
  onConfirm,
  onCancel,
}) => {

  if (!isOpen) {
    return null;
  }


  const confirmStyles = {
    danger: "bg-red-600 hover:bg-red-700 focus:ring-red-100",
    primary: "bg-teal-600 hover:bg-teal-700 focus:ring-teal-100",
  };

  const buttonStyle =
    confirmStyles[variant] || confirmStyles.danger;


  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel?.();
        }
      }}
    >

      {/* Dialog card */}

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="relative w-full max-w-md rounded-2xl border border-slate-100 bg-white p-6 shadow-2xl sm:p-7"
      >

        {/* Close button */}

        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          aria-label="Close confirmation dialog"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
        >
          <X size={18} />
        </button>


        {/* Warning icon */}

        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <AlertTriangle size={24} />
        </div>


        {/* Title and message */}

        <h2
          id="confirm-dialog-title"
          className="text-xl font-bold text-[#14243A]"
        >
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {message}
        </p>


        {/* Action buttons */}

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            {cancelText}
          </button>


          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`
              inline-flex items-center justify-center gap-2
              rounded-xl px-5 py-2.5 text-sm font-semibold
              text-white transition focus:outline-none
              focus:ring-4 disabled:cursor-not-allowed
              disabled:opacity-60
              ${buttonStyle}
            `}
          >

            {loading && (
              <LoaderCircle
                size={17}
                className="animate-spin"
              />
            )}

            {loading ? "Please wait..." : confirmText}

          </button>

        </div>

      </div>

    </div>
  );
};


export default ConfirmDialog;
