
import { useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/layout/PageHeader";
import BusinessForm from "../../components/forms/BusinessForm";
import { businessAPI } from "../../services/api";

function BusinessDetails() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (formData) => {
    setIsSaving(true);

    try {
      const payload = new FormData();

      const businessData = {
        ...formData,
        companyLogo: undefined,
        founderPhoto: undefined,
        galleryImages: undefined,
      };

      payload.append(
        "businessData",
        JSON.stringify(businessData)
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

      await businessAPI.createDetails(payload);

      toast.success("Business details saved successfully!");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Unable to save business details. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="BUSINESS PROFILE"
        title="Business Details"
        description="Complete your business information to create your professional website."
      />

      <BusinessForm
        onSubmit={handleSave}
        submitLabel="Save Business Details"
        isSubmitting={isSaving}
      />
    </DashboardLayout>
  );
}

export default BusinessDetails;
