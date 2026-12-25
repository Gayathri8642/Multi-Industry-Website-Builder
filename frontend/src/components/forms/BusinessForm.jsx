
import { useState } from "react";
import {
  Building2,
  Palette,
  Layers3,
  BarChart3,
  MessageSquareQuote,
  ContactRound,
  ArrowLeft,
  ArrowRight,
  Save,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

import FormSection from "./FormSection";
import CompanyInfo from "./CompanyInfo";
import BrandingFounder from "./BrandingFounder";
import ServicesPortfolio from "./ServicesPortfolio";
import BusinessStats from "./BusinessStats";
import ReviewsLocation from "./ReviewsLocation";
import ContactDetails from "./ContactDetails";
import Button from "../common/Button";

import initialBusinessFormData from "../../utils/initialBusinessFormData";

const sections = [
  {
    id: "company",
    title: "Company Information",
    description: "Basic information about your business.",
    icon: Building2,
  },
  {
    id: "branding",
    title: "Branding & Founder",
    description: "Logo, founder photo and biography.",
    icon: Palette,
  },
  {
    id: "services",
    title: "Services & Portfolio",
    description: "Gallery images, services and projects.",
    icon: Layers3,
  },
  {
    id: "stats",
    title: "Business Statistics",
    description: "Projects completed and clients served.",
    icon: BarChart3,
  },
  {
    id: "reviews",
    title: "Reviews & Location",
    description: "Testimonials and Google Maps.",
    icon: MessageSquareQuote,
  },
  {
    id: "contact",
    title: "Contact Details",
    description: "Contact information and social links.",
    icon: ContactRound,
  },
];

function validateBusinessForm(formData) {
  const errors = {};

  // Company information
  if (!formData.companyName.trim()) {
    errors.companyName = "Company name is required.";
  }

  if (!formData.tagline.trim()) {
    errors.tagline = "Company tagline is required.";
  }

  if (!formData.industry) {
    errors.industry = "Please select an industry.";
  }

  if (!formData.aboutCompany.trim()) {
    errors.aboutCompany = "Company description is required.";
  }

  // Founder information
  if (!formData.aboutFounder.trim()) {
    errors.aboutFounder = "Founder biography is required.";
  }

  // Business statistics
  ["totalProjects", "totalClients"].forEach((field) => {
    const value = formData[field];

    if (
      value === "" ||
      !Number.isInteger(Number(value)) ||
      Number(value) < 0
    ) {
      errors[field] = "Enter a valid non-negative whole number.";
    }
  });

  // Google Maps
  if (!formData.googleMapsUrl.trim()) {
    errors.googleMapsUrl = "Business location is required.";
  }

  // Contact information
  if (!formData.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\+?[\d\s()-]{10,18}$/.test(formData.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!formData.businessEmail.trim()) {
    errors.businessEmail = "Business email is required.";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      formData.businessEmail.trim()
    )
  ) {
    errors.businessEmail = "Enter a valid email address.";
  }

  if (!formData.businessAddress.trim()) {
    errors.businessAddress = "Business address is required.";
  }

  // Optional website and social media URLs
  const urlFields = [
    "websiteUrl",
    "facebook",
    "instagram",
    "linkedin",
    "youtube",
  ];

  urlFields.forEach((field) => {
    const value = formData[field]?.trim();

    if (value) {
      try {
        const url = new URL(value);

        if (!["http:", "https:"].includes(url.protocol)) {
          errors[field] = "Enter a valid HTTP or HTTPS URL.";
        }
      } catch {
        errors[field] = "Enter a valid URL.";
      }
    }
  });

  return errors;
}

function BusinessForm({
  initialData = initialBusinessFormData,
  onSubmit,
  submitLabel = "Save Business Details",
  isSubmitting = false,
}) {
  // Initialize the form from the data supplied by the parent.
  const [formData, setFormData] = useState(() => ({
    ...initialBusinessFormData,
    ...initialData,
    galleryImages: initialData.galleryImages ?? [],
    services: initialData.services ?? [],
    projects: initialData.projects ?? [],
    reviews: initialData.reviews ?? [],
  }));

  const [errors, setErrors] = useState({});
  const [activeSection, setActiveSection] = useState(0);

  const currentSection = sections[activeSection];

  // Update form fields.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  // Validate the current section.
  const validateCurrentSection = () => {
    const allErrors = validateBusinessForm(formData);

    const sectionFields = {
      company: [
        "companyName",
        "tagline",
        "industry",
        "aboutCompany",
      ],
      branding: ["aboutFounder"],
      services: [],
      stats: ["totalProjects", "totalClients"],
      reviews: ["googleMapsUrl"],
      contact: [
        "phone",
        "businessEmail",
        "businessAddress",
        "websiteUrl",
        "facebook",
        "instagram",
        "linkedin",
        "youtube",
      ],
    };

    const fields = sectionFields[currentSection.id] ?? [];
    const currentErrors = {};

    fields.forEach((field) => {
      if (allErrors[field]) {
        currentErrors[field] = allErrors[field];
      }
    });

    setErrors((previous) => ({
      ...previous,
      ...currentErrors,
    }));

    return Object.keys(currentErrors).length === 0;
  };

  // Next section.
  const handleNext = () => {
    if (!validateCurrentSection()) {
      toast.error("Please correct the highlighted fields.");
      return;
    }

    setActiveSection((previous) =>
      Math.min(previous + 1, sections.length - 1)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Previous section.
  const handlePrevious = () => {
    setActiveSection((previous) =>
      Math.max(previous - 1, 0)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Save complete business information.
  const handleSave = async () => {
    const allErrors = validateBusinessForm(formData);

    setErrors(allErrors);

    if (Object.keys(allErrors).length > 0) {
      const sectionFields = {
        company: [
          "companyName",
          "tagline",
          "industry",
          "aboutCompany",
        ],
        branding: ["aboutFounder"],
        services: [],
        stats: ["totalProjects", "totalClients"],
        reviews: ["googleMapsUrl"],
        contact: [
          "phone",
          "businessEmail",
          "businessAddress",
          "websiteUrl",
          "facebook",
          "instagram",
          "linkedin",
          "youtube",
        ],
      };

      const firstInvalidSection = sections.findIndex((section) =>
        (sectionFields[section.id] ?? []).some(
          (field) => Boolean(allErrors[field])
        )
      );

      setActiveSection(
        firstInvalidSection >= 0 ? firstInvalidSection : 0
      );

      toast.error("Please complete the required fields.");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    if (typeof onSubmit !== "function") {
      toast.error("Form submission handler is not configured.");
      return;
    }

    await onSubmit({
      ...formData,
      totalProjects: Number(formData.totalProjects),
      totalClients: Number(formData.totalClients),
    });
  };

  // Render selected section.
  const renderCurrentSection = () => {
    switch (currentSection.id) {
      case "company":
        return (
          <CompanyInfo
            formData={formData}
            onChange={handleChange}
            errors={errors}
          />
        );

      case "branding":
        return (
          <BrandingFounder
            formData={formData}
            onChange={handleChange}
            errors={errors}
          />
        );

      case "services":
        return (
          <ServicesPortfolio
            formData={formData}
            onChange={handleChange}
            errors={errors}
          />
        );

      case "stats":
        return (
          <BusinessStats
            formData={formData}
            onChange={handleChange}
            errors={errors}
          />
        );

      case "reviews":
        return (
          <ReviewsLocation
            formData={formData}
            onChange={handleChange}
            errors={errors}
          />
        );

      case "contact":
        return (
          <ContactDetails
            formData={formData}
            onChange={handleChange}
            errors={errors}
          />
        );

      default:
        return null;
    }
  };

  const progress =
    ((activeSection + 1) / sections.length) * 100;

  return (
    <div>
      {/* Progress */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#14243A]">
              Profile Setup Progress
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Section {activeSection + 1} of {sections.length}
            </p>
          </div>

          <span className="text-sm font-bold text-teal-700">
            {Math.round(progress)}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-teal-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Section navigation */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {sections.map((section, index) => {
          const Icon = section.icon;
          const isActive = activeSection === index;
          const isCompleted = index < activeSection;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => {
                setActiveSection(index);
                setErrors({});

                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className={`flex min-h-24 flex-col items-start justify-center gap-2 rounded-xl border p-3 text-left transition ${
                isActive
                  ? "border-teal-500 bg-teal-50 text-teal-800"
                  : isCompleted
                    ? "border-teal-100 bg-white text-teal-700"
                    : "border-slate-200 bg-white text-slate-500 hover:border-teal-200"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <Icon size={20} />

                {isCompleted && (
                  <CheckCircle2 size={16} />
                )}
              </div>

              <span className="text-xs font-semibold leading-4">
                {section.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Current section */}
      <FormSection
        title={currentSection.title}
        description={currentSection.description}
        icon={currentSection.icon}
        step={activeSection + 1}
        isActive
      >
        {renderCurrentSection()}
      </FormSection>

      {/* Navigation buttons */}
      <div className="mt-6 flex flex-col-reverse justify-between gap-3 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          onClick={handlePrevious}
          disabled={activeSection === 0 || isSubmitting}
        >
          <ArrowLeft size={17} />
          <span className="ml-2">Previous</span>
        </Button>

        {activeSection < sections.length - 1 ? (
          <Button
            type="button"
            onClick={handleNext}
            disabled={isSubmitting}
          >
            Next Section
            <ArrowRight size={17} />
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleSave}
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            <Save size={17} />
            <span className="ml-2">{submitLabel}</span>
          </Button>
        )}
      </div>
    </div>
  );
}

export default BusinessForm;
