
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  ContactRound,
  ExternalLink,
} from "lucide-react";

import Input from "../common/Input";

const socialFields = [
  {
    name: "facebook",
    label: "Facebook URL",
    placeholder: "https://facebook.com/yourpage",
  },
  {
    name: "instagram",
    label: "Instagram URL",
    placeholder: "https://instagram.com/yourprofile",
  },
  {
    name: "linkedin",
    label: "LinkedIn URL",
    placeholder: "https://linkedin.com/company/yourcompany",
  },
  {
    name: "youtube",
    label: "YouTube URL",
    placeholder: "https://youtube.com/@yourchannel",
  },
];

function ContactDetails({ formData, onChange, errors = {} }) {
  return (
    <div className="space-y-8">
      {/* Contact Information */}
      <div>
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <ContactRound size={21} />
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-slate-900">
              Contact Information
            </h3>
            <p className="text-sm text-slate-500">
              Add your business contact details.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="Enter business phone number"
            value={formData.phone}
            onChange={onChange}
            error={errors.phone}
            required
            icon={Phone}
          />

          <Input
            label="Business Email"
            name="businessEmail"
            type="email"
            placeholder="Enter business email"
            value={formData.businessEmail}
            onChange={onChange}
            error={errors.businessEmail}
            required
            icon={Mail}
          />

          <Input
            label="Website URL"
            name="websiteUrl"
            type="url"
            placeholder="https://www.example.com"
            value={formData.websiteUrl}
            onChange={onChange}
            error={errors.websiteUrl}
            icon={Globe}
          />
        </div>

        <div className="mt-5">
          <label
            htmlFor="businessAddress"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Business Address <span className="text-red-500">*</span>
          </label>

          <textarea
            id="businessAddress"
            name="businessAddress"
            rows={3}
            placeholder="Enter complete business address"
            value={formData.businessAddress}
            onChange={onChange}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100 ${
              errors.businessAddress
                ? "border-red-400"
                : "border-slate-200"
            }`}
          />

          {errors.businessAddress && (
            <p className="mt-1 text-xs text-red-500">
              {errors.businessAddress}
            </p>
          )}
        </div>
      </div>

      {/* Social Media Links */}
      <div className="border-t border-slate-100 pt-7">
        <div className="mb-5">
          <h3 className="font-heading text-lg font-bold text-slate-900">
            Social Media Links
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Add your business social media profiles.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {socialFields.map((field) => (
            <Input
              key={field.name}
              label={field.label}
              name={field.name}
              type="url"
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={onChange}
              error={errors[field.name]}
            />
          ))}
        </div>
      </div>

      {/* Contact Preview */}
      <div className="rounded-2xl border border-teal-100 bg-teal-50/60 p-5">
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-800">
          <ExternalLink size={17} className="text-teal-700" />
          Contact Preview
        </h3>

        <div className="space-y-3 text-sm">
          {formData.phone && (
            <a
              href={`tel:${formData.phone}`}
              className="flex items-center gap-3 text-slate-700 hover:text-teal-700"
            >
              <Phone size={16} />
              {formData.phone}
            </a>
          )}

          {formData.businessEmail && (
            <a
              href={`mailto:${formData.businessEmail}`}
              className="flex items-center gap-3 text-slate-700 hover:text-teal-700"
            >
              <Mail size={16} />
              {formData.businessEmail}
            </a>
          )}

          {formData.businessAddress && (
            <p className="flex items-start gap-3 text-slate-700">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              {formData.businessAddress}
            </p>
          )}

          {!formData.phone &&
            !formData.businessEmail &&
            !formData.businessAddress && (
              <p className="text-sm text-slate-500">
                Your contact information will appear here.
              </p>
            )}
        </div>
      </div>
    </div>
  );
}

export default ContactDetails;
