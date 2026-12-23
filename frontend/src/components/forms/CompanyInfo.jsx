import { Building2, Tag, BriefcaseBusiness, FileText } from "lucide-react";

import Input from "../common/Input";
import SectionHeader from "../common/SectionHeader";
import { INDUSTRIES } from "../../utils/constants";

function CompanyInfo({ formData, onChange, errors = {} }) {
  const handleFieldChange = (event) => {
    onChange(event);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="SECTION 01"
        title="Company Information"
        description="Tell us about your business. This information will appear on your website."
        icon={Building2}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Company Name */}
        <div>
          <Input
            label="Company Name"
            name="companyName"
            type="text"
            placeholder="Example: Bright Future Technologies"
            value={formData.companyName || ""}
            onChange={handleFieldChange}
            error={errors.companyName}
            required
            icon={<Building2 size={18} />}
          />
          <p className="mt-1.5 text-xs text-slate-400">
            Enter your registered or business display name.
          </p>
        </div>

        {/* Tagline */}
        <div>
          <Input
            label="Company Tagline"
            name="tagline"
            type="text"
            placeholder="Example: Building a Better Tomorrow"
            value={formData.tagline || ""}
            onChange={handleFieldChange}
            error={errors.tagline}
            required
            icon={<Tag size={18} />}
          />
          <p className="mt-1.5 text-xs text-slate-400">
            A short phrase that represents your business.
          </p>
        </div>

        {/* Industry */}
        <div className="md:col-span-2">
          <label
            htmlFor="industry"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Industry <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <BriefcaseBusiness
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              id="industry"
              name="industry"
              value={formData.industry || ""}
              onChange={handleFieldChange}
              className={`w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 ${
                errors.industry
                  ? "border-red-400"
                  : "border-slate-200"
              }`}
              required
            >
              <option value="">Select your business industry</option>

              {INDUSTRIES.map((industry) => (
                <option
                  key={industry.value}
                  value={industry.value}
                >
                  {industry.label}
                </option>
              ))}
            </select>
          </div>

          {errors.industry && (
            <p className="mt-1.5 text-xs text-red-500">
              {errors.industry}
            </p>
          )}

          <p className="mt-1.5 text-xs text-slate-400">
            Select the industry that best describes your business.
          </p>
        </div>

        {/* About Company */}
        <div className="md:col-span-2">
          <label
            htmlFor="aboutCompany"
            className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
          >
            <FileText size={17} className="text-slate-400" />
            About the Company
            <span className="text-red-500">*</span>
          </label>

          <textarea
            id="aboutCompany"
            name="aboutCompany"
            rows={5}
            placeholder="Describe your company, its background, experience, mission and the value it provides to customers..."
            value={formData.aboutCompany || ""}
            onChange={handleFieldChange}
            className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 ${
              errors.aboutCompany
                ? "border-red-400"
                : "border-slate-200"
            }`}
            required
          />

          <div className="mt-1.5 flex items-center justify-between gap-3">
            {errors.aboutCompany ? (
              <p className="text-xs text-red-500">
                {errors.aboutCompany}
              </p>
            ) : (
              <p className="text-xs text-slate-400">
                Write a clear description of your business.
              </p>
            )}

            <span className="shrink-0 text-xs text-slate-400">
              {(formData.aboutCompany || "").length} characters
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyInfo;
