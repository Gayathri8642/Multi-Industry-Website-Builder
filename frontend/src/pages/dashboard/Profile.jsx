
import { useState } from "react";
import toast from "react-hot-toast";
import {
  UserRound,
  Mail,
  Phone,
  Camera,
  Save,
  X,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import useAuth from "../../hooks/useAuth";

function Profile() {
  const { user } = useAuth();

  const [isEditing, setIsEditing] = useState(false);

  // Get the registered user's information.
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  // Existing profile photo.
  const [savedImage, setSavedImage] = useState(
    user?.profileImage || ""
  );

  // Image displayed in the preview.
  const [previewImage, setPreviewImage] = useState(
    user?.profileImage || ""
  );

  const [selectedFile, setSelectedFile] = useState(null);

  // Generate user initials.
  const getInitials = (name) => {
    return (
      name
        ?.trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("") || "U"
    );
  };

  // Update profile fields.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfileData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Upload and preview profile photo.
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error(
        "Only JPG, PNG and WEBP images are allowed."
      );
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be below 5 MB.");
      event.target.value = "";
      return;
    }

    // Release the previous temporary preview.
    if (
      previewImage &&
      previewImage.startsWith("blob:")
    ) {
      URL.revokeObjectURL(previewImage);
    }

    const imageUrl = URL.createObjectURL(file);

    setPreviewImage(imageUrl);
    setSelectedFile(file);

    toast.success("Profile photo selected successfully.");
  };

  // Cancel editing and restore saved information.
  const handleCancel = () => {
    if (
      previewImage &&
      previewImage.startsWith("blob:")
    ) {
      URL.revokeObjectURL(previewImage);
    }

    setProfileData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
    });

    setPreviewImage(savedImage);
    setSelectedFile(null);
    setIsEditing(false);
  };

  // Save profile changes.
  const handleSave = (event) => {
    event.preventDefault();

    if (!profileData.name.trim()) {
      toast.error("Please enter your full name.");
      return;
    }

    if (!profileData.email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    // Frontend preview only.
    // Permanent saving requires the backend profile API.

    if (selectedFile) {
      setSavedImage(previewImage);
    }

    toast.success(
      "Profile preview updated. Backend integration is required for permanent saving."
    );

    setIsEditing(false);
    setSelectedFile(null);
  };

  // Account information from backend when available.
  const accountType = user?.role || "Business Owner";
  const accountStatus = user?.status || "Not verified";

  const statusStyles = {
    active: "bg-teal-50 text-teal-700",
    inactive: "bg-slate-100 text-slate-600",
    suspended: "bg-red-50 text-red-700",
    "not verified": "bg-amber-50 text-amber-700",
  };

  const statusClass =
    statusStyles[accountStatus.toLowerCase()] ||
    "bg-slate-100 text-slate-600";

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="ACCOUNT"
        title="My Profile"
        description="View and manage your personal information."
      />

      <div className="mx-auto max-w-4xl space-y-6">

        {/* Personal Information Card */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-6 py-5">
            <h3 className="text-lg font-bold text-[#14243A]">
              Personal Information
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Manage your basic account information.
            </p>
          </div>

          <div className="p-6">

            {/* Profile Photo */}

            <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row">

              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-teal-50 text-3xl font-bold text-teal-700">

                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  getInitials(profileData.name)
                )}

              </div>

              <div>
                <h4 className="font-semibold text-[#14243A]">
                  Profile Photo
                </h4>

                <p className="mt-1 text-sm text-slate-500">
                  Upload a profile picture. Maximum size: 5 MB.
                </p>

                {/* First-time photo upload */}

                {!previewImage && !isEditing && (
                  <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-teal-200 px-3 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-50">
                    <Camera size={16} />
                    Upload Photo

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}

                {/* Change existing photo while editing */}

                {isEditing && (
                  <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-teal-200 px-3 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-50">
                    <Camera size={16} />
                    Change Photo

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Profile Form */}

            <form onSubmit={handleSave}>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <Input
                  label="Full Name"
                  name="name"
                  value={profileData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  icon={UserRound}
                  disabled={!isEditing}
                  required
                />

                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={profileData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  icon={Mail}
                  disabled={!isEditing}
                  required
                />

                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={profileData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  icon={Phone}
                  disabled={!isEditing}
                />

              </div>

              {/* Action Buttons */}

              <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">

                {isEditing ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancel}
                    >
                      <X size={17} />
                      Cancel
                    </Button>

                    <Button type="submit">
                      <Save size={17} />
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    onClick={() => setIsEditing(true)}
                  >
                    <UserRound size={17} />
                    Edit Profile
                  </Button>
                )}

              </div>
            </form>
          </div>
        </div>

        {/* Account Information */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <h3 className="text-lg font-bold text-[#14243A]">
            Account Information
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Information associated with your account.
          </p>

          <div className="mt-5 space-y-4">

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">
                Account Type
              </span>

              <span className="text-sm font-semibold text-[#14243A]">
                {accountType}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-500">
                Account Status
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}
              >
                {accountStatus}
              </span>
            </div>

          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default Profile;
