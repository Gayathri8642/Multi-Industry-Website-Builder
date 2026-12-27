
import { useEffect, useRef, useState } from "react";

import {
  UploadCloud,
  Image as ImageIcon,
  X,
  AlertCircle,
} from "lucide-react";

import {
  createImagePreview,
  getImageError,
  revokeImagePreview,
  resolveImageUrl,
} from "../../utils/imageHelpers";


const ImageUpload = ({
  label = "Upload Image",
  value = null,
  onChange,
  error = "",
  helperText = "PNG, JPG or WebP. Maximum size 5 MB.",
  disabled = false,
  required = false,
}) => {
  const inputRef = useRef(null);

  const [localPreview, setLocalPreview] = useState("");
  const [localError, setLocalError] = useState("");


  /* ============================================
     DISPLAY EXISTING OR NEW IMAGE
  ============================================ */

  const preview =
    localPreview ||
    resolveImageUrl(value);


  /* ============================================
     CLEAN UP TEMPORARY IMAGE PREVIEW
  ============================================ */

  useEffect(() => {
    return () => {
      revokeImagePreview(localPreview);
    };
  }, [localPreview]);


  /* ============================================
     HANDLE IMAGE SELECTION
  ============================================ */

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    // Validate selected image
    const validationError = getImageError(file);

    if (validationError) {
      setLocalError(validationError);
      event.target.value = "";
      return;
    }

    // Create temporary preview
    const newPreview = createImagePreview(file);

    if (!newPreview) {
      setLocalError("Unable to preview this image.");
      event.target.value = "";
      return;
    }

    setLocalError("");
    setLocalPreview(newPreview);

    // Send selected file to parent component
    if (onChange) {
      onChange(file);
    }
  };


  /* ============================================
     REMOVE SELECTED IMAGE
  ============================================ */

  const handleRemove = () => {
    setLocalPreview("");
    setLocalError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    if (onChange) {
      onChange(null);
    }
  };


  /* ============================================
     DISPLAY ERROR
  ============================================ */

  const displayedError = error || localError;


  /* ============================================
     IMAGE UPLOAD UI
  ============================================ */

  return (
    <div className="w-full space-y-2">

      {/* Upload label */}

      <label className="block text-sm font-semibold text-slate-700">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </label>


      {/* Image preview */}

      {preview ? (

        <div className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4">

          <img
            src={preview}
            alt="Selected image preview"
            className="max-h-48 max-w-full rounded-lg object-contain"
          />

          <button
            type="button"
            onClick={handleRemove}
            disabled={disabled}
            aria-label="Remove selected image"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-red-500 shadow hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={17} />
          </button>

        </div>

      ) : (

        /* Upload area */

        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className={`
            flex min-h-48 w-full flex-col items-center
            justify-center rounded-xl border-2 border-dashed
            bg-slate-50 p-6 text-center transition-all duration-200

            ${
              displayedError
                ? "border-red-300 hover:bg-red-50"
                : "border-slate-200 hover:border-teal-500 hover:bg-teal-50"
            }

            disabled:cursor-not-allowed disabled:opacity-60
          `}
        >

          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
            <UploadCloud size={27} />
          </div>

          <p className="text-sm font-semibold text-slate-700">
            Click to upload your image
          </p>

          <p className="mt-1 text-xs text-slate-500">
            PNG, JPG or WebP
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Maximum file size: 5 MB
          </p>

        </button>
      )}


      {/* Hidden file input */}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        disabled={disabled}
        className="hidden"
      />


      {/* Helper text */}

      {!displayedError && (
        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          <ImageIcon size={14} />
          {helperText}
        </p>
      )}


      {/* Error message */}

      {displayedError && (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600"
        >
          <AlertCircle size={14} />
          {displayedError}
        </p>
      )}

    </div>
  );
};


export default ImageUpload;
