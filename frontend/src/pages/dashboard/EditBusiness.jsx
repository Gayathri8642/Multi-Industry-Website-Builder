
import { useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/layout/PageHeader";
import BusinessForm from "../../components/forms/BusinessForm";
import Loader from "../../components/common/Loader";

import { businessAPI } from "../../services/api";
import initialBusinessFormData from "../../utils/initialBusinessFormData";

function EditBusiness() {
  const [businessData, setBusinessData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  // Load existing business details.
  useEffect(() => {
    let isMounted = true;

    const fetchBusinessDetails = async () => {
      try {
        setIsLoading(true);
        setLoadError("");

        const response = await businessAPI.getDetails();

        const data =
          response?.data?.business ??
          response?.data?.data ??
          response?.data;

        if (!data || typeof data !== "object") {
          throw new Error("Invalid business details received.");
        }

        if (isMounted) {
          setBusinessData({
            ...initialBusinessFormData,
            ...data,
            galleryImages: data.galleryImages ?? [],
            services: data.services ?? [],
            projects: data.projects ?? [],
            reviews: data.reviews ?? [],
          });
        }
      } catch (error) {
        if (isMounted) {
          const message =
            error?.response?.data?.message ||
            error?.message ||
            "Unable to load business details.";

          setLoadError(message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchBusinessDetails();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save updated business information.
  const handleUpdate = async (formData) => {
    setIsSaving(true);

    try {
      const payload = new FormData();

      const updatedBusinessData = {
        ...formData,
        companyLogo: undefined,
        founderPhoto: undefined,
        galleryImages: undefined,
        projects: (formData.projects || []).map((project) => ({
          ...project,
          imageUrl:
            typeof project.imageUrl === "string" ? project.imageUrl : null,
        })),
        totalProjects: Number(formData.totalProjects),
        totalClients: Number(formData.totalClients),
      };

      payload.append(
        "businessData",
        JSON.stringify(updatedBusinessData)
      );

      if (formData.companyLogo instanceof File) {
        payload.append("companyLogo", formData.companyLogo);
      }

      if (formData.founderPhoto instanceof File) {
        payload.append("founderPhoto", formData.founderPhoto);
      }

      formData.galleryImages.forEach((image) => {
        if (image instanceof File) {
          payload.append("galleryImages", image);
        }
      });

      formData.projects.forEach((project, index) => {
        if (project.imageUrl instanceof File) {
          payload.append(`projectImage_${index}`, project.imageUrl);
        }
      });

      await businessAPI.updateDetails(payload);

      toast.success("Business details updated successfully!");

      // Refresh the saved details.
      const response = await businessAPI.getDetails();

      const data =
        response?.data?.business ??
        response?.data?.data ??
        response?.data;

      if (data && typeof data === "object") {
        setBusinessData({
          ...initialBusinessFormData,
          ...data,
          galleryImages: data.galleryImages ?? [],
          services: data.services ?? [],
          projects: data.projects ?? [],
          reviews: data.reviews ?? [],
        });
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Unable to update business details. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="WEBSITE MANAGEMENT"
        title="Edit Business Details"
        description="Update your company information, branding, services, portfolio and contact details."
      />

      {isLoading && (
        <Loader
          message="Loading your business information..."
          size="large"
        />
      )}

      {!isLoading && loadError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-1 shrink-0 text-red-600" />

            <div>
              <h3 className="font-semibold text-red-800">
                Unable to load business details
              </h3>

              <p className="mt-1 text-sm text-red-700">
                {loadError}
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          </div>
        </div>
      )}

      {!isLoading && !loadError && businessData && (
        <BusinessForm
          key="edit-business-form"
          initialData={businessData}
          onSubmit={handleUpdate}
          submitLabel="Save Changes"
          isSubmitting={isSaving}
        />
      )}

      {!isLoading && !loadError && !businessData && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <p className="font-semibold text-slate-700">
            No business information found.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Create your business profile before editing it.
          </p>
        </div>
      )}
    </DashboardLayout>
  );
}

export default EditBusiness;
