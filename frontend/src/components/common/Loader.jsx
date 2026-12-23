import { LoaderCircle } from "lucide-react";

const Loader = ({
  message = "Please wait...",
  size = "medium",
  fullScreen = false,
  overlay = false,
}) => {

  const sizes = {
    small: "h-5 w-5",
    medium: "h-8 w-8",
    large: "h-12 w-12",
  };

  const loaderSize = sizes[size] || sizes.medium;


  const loaderContent = (
    <div className="flex flex-col items-center justify-center gap-3">

      <LoaderCircle
        className={`${loaderSize} animate-spin text-teal-600`}
        strokeWidth={2.5}
      />

      {message && (
        <p className="text-sm font-medium text-slate-500">
          {message}
        </p>
      )}

    </div>
  );


  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        {loaderContent}
      </div>
    );
  }


  if (overlay) {
    return (
      <div className="absolute inset-0 z-50 flex items-center justify-center rounded-xl bg-white/80 backdrop-blur-sm">
        {loaderContent}
      </div>
    );
  }


  return (
    <div className="flex w-full items-center justify-center py-10">
      {loaderContent}
    </div>
  );
};

export default Loader;
