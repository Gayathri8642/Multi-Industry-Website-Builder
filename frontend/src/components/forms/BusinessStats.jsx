import {
  BarChart3,
  BriefcaseBusiness,
  Users,
  TrendingUp,
} from "lucide-react";

import SectionHeader from "../common/SectionHeader";
import Input from "../common/Input";

function BusinessStats({ formData, onChange, errors = {} }) {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="SECTION 04"
        title="Business Statistics"
        description="Highlight your business achievements using project and client statistics."
        icon={BarChart3}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Projects completed */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <BriefcaseBusiness size={23} />
          </div>

          <Input
            label="Total Projects Completed"
            name="totalProjects"
            type="number"
            placeholder="Example: 150"
            value={formData.totalProjects ?? ""}
            onChange={onChange}
            error={errors.totalProjects}
            required
            min="0"
            step="1"
          />

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Enter the total number of projects successfully completed
            by your business.
          </p>
        </div>

        {/* Clients served */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <Users size={23} />
          </div>

          <Input
            label="Total Clients Served"
            name="totalClients"
            type="number"
            placeholder="Example: 100"
            value={formData.totalClients ?? ""}
            onChange={onChange}
            error={errors.totalClients}
            required
            min="0"
            step="1"
          />

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Enter the total number of customers or clients served
            by your business.
          </p>
        </div>
      </div>

      {/* Preview */}
      <div className="rounded-2xl border border-teal-100 bg-teal-50/50 p-5">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp size={19} className="text-teal-700" />

          <h3 className="text-sm font-bold text-[#14243A]">
            Statistics Preview
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-white bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-teal-700">
              {formData.totalProjects === ""
                ? "0"
                : formData.totalProjects ?? "0"}
            </p>

            <p className="mt-1 text-xs font-medium text-slate-500">
              Projects Completed
            </p>
          </div>

          <div className="rounded-xl border border-white bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-teal-700">
              {formData.totalClients === ""
                ? "0"
                : formData.totalClients ?? "0"}
            </p>

            <p className="mt-1 text-xs font-medium text-slate-500">
              Clients Served
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          These statistics will be displayed as highlights on your
          published business website.
        </p>
      </div>
    </div>
  );
}

export default BusinessStats;
