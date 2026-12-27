import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_SIZE,
  MAX_GALLERY_IMAGES,
} from "./constants";

import { validateImage } from "./validators";

export const resolveImageUrl = (value) => {
  if (typeof value !== "string" || !value) {
    return "";
  }

  if (/^(https?:|data:|blob:)/i.test(value)) {
    return value;
  }

  const apiBaseUrl =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  const apiOrigin = new URL(apiBaseUrl, window.location.origin).origin;

  return new URL(value, apiOrigin).href;
};


/* ============================================
   CHECK IMAGE FILE
============================================ */

export const isValidImage = (file) => {
  return validateImage(file).valid;
};


/* ============================================
   GET IMAGE VALIDATION ERROR
============================================ */

export const getImageError = (file) => {
  const result = validateImage(file);

  return result.valid ? "" : result.message;
};


/* ============================================
   CREATE IMAGE PREVIEW
============================================ */

export const createImagePreview = (file) => {
  if (!file) {
    return "";
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "";
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return "";
  }

  return URL.createObjectURL(file);
};


/* ============================================
   REMOVE IMAGE PREVIEW
============================================ */

export const revokeImagePreview = (previewUrl) => {
  if (
    typeof previewUrl === "string" &&
    previewUrl.startsWith("blob:")
  ) {
    URL.revokeObjectURL(previewUrl);
  }
};


/* ============================================
   VALIDATE MULTIPLE GALLERY IMAGES
============================================ */

export const validateGalleryImages = (files) => {
  const selectedFiles = Array.from(files || []);

  const errors = [];

  if (selectedFiles.length > MAX_GALLERY_IMAGES) {
    errors.push(
      `You can upload a maximum of ${MAX_GALLERY_IMAGES} gallery images.`
    );
  }

  selectedFiles.forEach((file, index) => {
    const result = validateImage(file);

    if (!result.valid) {
      errors.push(
        `Image ${index + 1}: ${result.message}`
      );
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
};


/* ============================================
   CREATE MULTIPLE IMAGE PREVIEWS
============================================ */

export const createGalleryPreviews = (files) => {
  const selectedFiles = Array.from(files || []);

  const validation = validateGalleryImages(selectedFiles);

  if (!validation.valid) {
    return {
      previews: [],
      errors: validation.errors,
    };
  }

  const previews = selectedFiles.map((file) => ({
    file,
    previewUrl: URL.createObjectURL(file),
    name: file.name,
  }));

  return {
    previews,
    errors: [],
  };
};


/* ============================================
   FORMAT IMAGE FILE SIZE
============================================ */

export const formatImageSize = (bytes) => {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return "0 KB";
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};
