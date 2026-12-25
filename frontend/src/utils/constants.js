/* ============================================
   APPLICATION CONFIGURATION
============================================ */

export const APP_NAME = "Multi-Industry Website Builder";

export const APP_DESCRIPTION =
  "Create your professional business website with ease.";

export const APP_VERSION = "1.0.0";


/* ============================================
   INDUSTRY OPTIONS
============================================ */

export const INDUSTRIES = [
  {
    value: "healthcare",
    label: "Hospital / Healthcare",
  },
  {
    value: "it-software",
    label: "IT & Software",
  },
  {
    value: "real-estate",
    label: "Real Estate",
  },
  {
    value: "restaurant",
    label: "Restaurant",
  },
  {
    value: "education",
    label: "Education",
  },
  {
    value: "retail",
    label: "Retail & Shopping",
  },
  {
    value: "finance",
    label: "Finance & Banking",
  },
  {
    value: "manufacturing",
    label: "Manufacturing",
  },
  {
    value: "consulting",
    label: "Consulting",
  },
  {
    value: "other",
    label: "Other",
  },
];


/* ============================================
   BUSINESS FORM SECTIONS
============================================ */

export const BUSINESS_FORM_SECTIONS = [
  {
    id: "company",
    title: "Company Information",
    description: "Tell us about your business.",
    step: 1,
  },
  {
    id: "branding",
    title: "Branding & Founder",
    description: "Add your company branding and founder details.",
    step: 2,
  },
  {
    id: "services",
    title: "Services & Portfolio",
    description: "Showcase your services and completed projects.",
    step: 3,
  },
  {
    id: "stats",
    title: "Business Statistics",
    description: "Highlight your business achievements.",
    step: 4,
  },
  {
    id: "reviews",
    title: "Reviews & Location",
    description: "Add testimonials and your Google Maps location.",
    step: 5,
  },
  {
    id: "contact",
    title: "Contact Details",
    description: "Provide your business contact information.",
    step: 6,
  },
];


/* ============================================
   IMAGE UPLOAD CONFIGURATION
============================================ */

export const ALLOWED_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
];

export const ALLOWED_IMAGE_EXTENSIONS = [
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
];

// Maximum individual image size: 5 MB
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

// Maximum gallery image count
export const MAX_GALLERY_IMAGES = 10;


/* ============================================
   DASHBOARD NAVIGATION
============================================ */

export const DASHBOARD_MENU = [
  {
    label: "Overview",
    path: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    label: "Business Details",
    path: "/dashboard/business-details",
    icon: "Building2",
  },
  {
    label: "Edit Website",
    path: "/dashboard/edit-business",
    icon: "Pencil",
  },
];


/* ============================================
   FORM VALIDATION MESSAGES
============================================ */

export const VALIDATION_MESSAGES = {
  required: "This field is required.",
  invalidEmail: "Please enter a valid email address.",
  invalidPhone: "Please enter a valid phone number.",
  invalidImage: "Only PNG, JPG and WebP images are allowed.",
  imageTooLarge: "Image size must not exceed 5 MB.",
  invalidNumber: "Please enter a valid non-negative number.",
};


/* ============================================
   APPLICATION ROUTES
============================================ */

export const ROUTES = {
  REGISTER: "/register",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  BUSINESS_DETAILS: "/dashboard/business-details",
  EDIT_BUSINESS: "/dashboard/edit-business",
};


/* ============================================
   BUSINESS WEBSITE PRICING
============================================ */

export const WEBSITE_PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: 999,
  },
  {
    id: "standard",
    name: "Standard",
    price: 1999,
  },
  {
    id: "premium",
    name: "Premium",
    price: 2999,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 3999,
  },
];
