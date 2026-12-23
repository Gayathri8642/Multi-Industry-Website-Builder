import { Palette, UserRound, Image as ImageIcon } from "lucide-react";

import SectionHeader from "../common/SectionHeader";
import ImageUpload from "../common/ImageUpload";

function BrandingFounder({ formData, onChange, errors = {} }) {
  const handleImageChange = (fieldName, file) => {
    onChange({
      target: {
        name: fieldName,
        value: file,
      },
    });
  };

  const handleBioChange = (event) => {
    onChange(event);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="SECTION 02"
        title="Branding & Founder"
        description="Add your company logo and founder information to build trust and establish your brand identity."
        icon={Palette}
      />

      {/* Branding uploads */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div className="mb-4 flex items-center gap-2">
            <ImageIcon size={19} className="text-teal-600" />

            <h3 className="text-sm font-bold text-[#14243A]">
              Company Logo
            </h3>
          </div>

          <ImageUpload
            label="Upload Company Logo"
            name="companyLogo"
            value={formData.companyLogo || null}
            onChange={(file) =>
              handleImageChange("companyLogo", file)
            }
            error={errors.companyLogo}
            helperText="Recommended: Square logo with a transparent background."
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div className="mb-4 flex items-center gap-2">
            <UserRound size={19} className="text-teal-600" />

            <h3 className="text-sm font-bold text-[#14243A]">
              Founder Photo
            </h3>
          </div>

          <ImageUpload
            label="Upload Founder Photo"
            name="founderPhoto"
            value={formData.founderPhoto || null}
            onChange={(file) =>
              handleImageChange("founderPhoto", file)
            }
            error={errors.founderPhoto}
            helperText="Upload a clear professional photograph of the founder."
          />
        </div>
      </div>

      {/* Founder biography */}
      <div>
        <label
          htmlFor="aboutFounder"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <UserRound size={17} className="text-slate-400" />

          About the Founder
          <span className="text-red-500">*</span>
        </label>

        <textarea
          id="aboutFounder"
          name="aboutFounder"
          rows={5}
          placeholder="Introduce the founder, their professional background, experience, achievements and vision for the company..."
          value={formData.aboutFounder || ""}
          onChange={handleBioChange}
          className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 ${
            errors.aboutFounder
              ? "border-red-400"
              : "border-slate-200"
          }`}
          required
        />

        <div className="mt-1.5 flex items-center justify-between gap-3">
          {errors.aboutFounder ? (
            <p className="text-xs text-red-500">
              {errors.aboutFounder}
            </p>
          ) : (
            <p className="text-xs text-slate-400">
              Share the founder's story and professional background.
            </p>
          )}

          <span className="shrink-0 text-xs text-slate-400">
            {(formData.aboutFounder || "").length} characters
          </span>
        </div>
      </div>
    </div>
  );
}

export default BrandingFounder;
