
import {
  Building2,
  Users,
  BriefcaseBusiness,
  Globe,
  ArrowRight,
  Plus,
  FileEdit,
  Image,
  CheckCircle2,
  Clock3,
  Sparkles,
  ExternalLink,
  CreditCard,
} from "lucide-react";

import { Link } from "react-router-dom";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import useAuth from "../../hooks/useAuth";
import { ROUTES } from "../../utils/constants";

function Dashboard() {
  const { user } = useAuth();

  // Temporary dashboard values.
  // These values will be retrieved from the backend API later.
  const businessStats = [
    {
      title: "Projects Completed",
      value: "0",
      description: "Total completed projects",
      icon: BriefcaseBusiness,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Clients Served",
      value: "0",
      description: "Total happy clients",
      icon: Users,
      iconStyle: "bg-purple-50 text-purple-600",
    },
    {
      title: "Business Profile",
      value: "0%",
      description: "Profile completion",
      icon: Building2,
      iconStyle: "bg-teal-50 text-teal-600",
    },
    {
      title: "Website Status",
      value: "Draft",
      description: "Not published yet",
      icon: Globe,
      iconStyle: "bg-orange-50 text-orange-600",
    },
  ];

  // Website creation steps.
  const setupSteps = [
    {
      number: "01",
      title: "Add your business information",
      description:
        "Enter your company name, industry, tagline and business description.",
      icon: Building2,
      status: "Start here",
      to: ROUTES.BUSINESS_DETAILS,
    },
    {
      number: "02",
      title: "Upload branding and images",
      description:
        "Add your company logo, founder photo and business gallery images.",
      icon: Image,
      status: "Business details",
      to: ROUTES.BUSINESS_DETAILS,
    },
    {
      number: "03",
      title: "Add services and portfolio",
      description:
        "Showcase your services, completed projects and business achievements.",
      icon: BriefcaseBusiness,
      status: "Business details",
      to: ROUTES.BUSINESS_DETAILS,
    },
    {
      number: "04",
      title: "Choose a website plan and theme",
      description:
        "Compare four available pricing tiers and select a suitable website design.",
      icon: Sparkles,
      status: "Next step",
      to: null,
    },
  ];

  // Temporary activity information.
  // Actual activities will come from the backend later.
  const recentActivities = [
    {
      title: "Account created",
      description: "Your BuildSpace account is ready.",
      time: "Account registration",
      icon: CheckCircle2,
      iconStyle: "bg-teal-50 text-teal-600",
    },
    {
      title: "Business profile pending",
      description: "Add your business details to continue.",
      time: "Next step",
      icon: Clock3,
      iconStyle: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="OVERVIEW"
        title="Dashboard Overview"
        description="Manage your business information and build your professional website from one place."
      />

      {/* Welcome banner */}
      <section className="relative mb-7 overflow-hidden rounded-2xl bg-[#14243A] p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-200">
            <Sparkles size={14} />
            Your business journey starts here
          </div>

          <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
            Welcome back, {user?.name?.split(" ")[0] || "Client"}!
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            Let's build a professional online presence for your
            business. Complete your business profile, select a
            website plan and bring your brand to life.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={ROUTES.BUSINESS_DETAILS}>
              <Button className="!bg-teal-500 hover:!bg-teal-600">
                Add Business Details
                <ArrowRight size={17} />
              </Button>
            </Link>

            <Link to={ROUTES.EDIT_BUSINESS}>
              <Button
                variant="outline"
                className="!border-white/30 !text-white hover:!bg-white/10"
              >
                <FileEdit size={16} />
                <span className="ml-2">Edit Details</span>
              </Button>
            </Link>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-16 hidden h-64 w-64 rounded-full border-[30px] border-teal-400/10 sm:block" />

        <div className="pointer-events-none absolute -bottom-28 right-24 hidden h-64 w-64 rounded-full bg-teal-500/10 blur-2xl sm:block" />
      </section>

      {/* Business statistics */}
      <section className="mb-8">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-[#14243A]">
            Business Overview
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            A quick look at your business website progress.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {businessStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconStyle}`}
                  >
                    <Icon size={21} />
                  </div>

                  <span className="text-xs font-medium text-slate-400">
                    Overview
                  </span>
                </div>

                <p className="text-2xl font-bold text-[#14243A]">
                  {stat.value}
                </p>

                <h4 className="mt-1 text-sm font-semibold text-slate-700">
                  {stat.title}
                </h4>

                <p className="mt-1 text-xs text-slate-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Website setup checklist */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#14243A]">
                Website Setup
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Follow these steps to create your business website.
              </p>
            </div>

            <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
              Getting Started
            </span>
          </div>

          <div className="space-y-5">
            {setupSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="flex gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1 border-b border-slate-100 pb-5">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-teal-600">
                        {step.number}
                      </span>

                      <h4 className="text-sm font-semibold text-[#14243A]">
                        {step.title}
                      </h4>
                    </div>

                    <p className="text-xs leading-5 text-slate-500">
                      {step.description}
                    </p>

                    <div className="mt-2">
                      {step.to ? (
                        <Link
                          to={step.to}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                        >
                          {step.status}
                          <ArrowRight size={13} />
                        </Link>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600">
                          <Clock3 size={13} />
                          {step.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            to={ROUTES.BUSINESS_DETAILS}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Start building your website
            <ArrowRight size={16} />
          </Link>
        </section>

        {/* Right column */}
        <div className="space-y-6">

          {/* Quick actions */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-[#14243A]">
              Quick Actions
            </h3>

            <div className="space-y-3">
              <Link
                to={ROUTES.BUSINESS_DETAILS}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-teal-300 hover:bg-teal-50/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <Plus size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#14243A]">
                    Add Business Details
                  </p>

                  <p className="text-xs text-slate-500">
                    Create your business profile
                  </p>
                </div>

                <ArrowRight size={16} className="text-slate-400" />
              </Link>

              <Link
                to={ROUTES.EDIT_BUSINESS}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-teal-300 hover:bg-teal-50/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <FileEdit size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#14243A]">
                    Edit Business Details
                  </p>

                  <p className="text-xs text-slate-500">
                    Update your business information
                  </p>
                </div>

                <ArrowRight size={16} className="text-slate-400" />
              </Link>
            </div>
          </section>

          {/* Website plan information */}
          <section className="rounded-2xl border border-teal-100 bg-teal-50/50 p-5">
            <div className="mb-3 flex items-center gap-2">
              <CreditCard size={19} className="text-teal-700" />

              <h3 className="text-sm font-bold text-[#14243A]">
                Website Plans
              </h3>
            </div>

            <p className="text-xs leading-5 text-slate-600">
              Four pricing tiers will be available, starting
              from ₹999 and going up to ₹3,999. You can compare
              the plans and select a suitable website theme
              after completing your business details.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-teal-700">
              <Clock3 size={14} />
              Plan selection is the next step
            </div>
          </section>

          {/* Recent activity */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-[#14243A]">
              Recent Activity
            </h3>

            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <div
                    key={activity.title}
                    className="flex gap-3"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${activity.iconStyle}`}
                    >
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#14243A]">
                        {activity.title}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {activity.description}
                      </p>

                      <p className="mt-1 text-[11px] text-slate-400">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Website preview */}
          <section className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Globe size={19} className="text-teal-700" />

              <h3 className="text-sm font-bold text-[#14243A]">
                Your Website
              </h3>
            </div>

            <p className="mb-4 text-xs leading-5 text-slate-500">
              Your website preview will become available after
              you complete your business profile, select a theme
              and publish your website.
            </p>

            <div className="flex items-center gap-2 text-xs font-medium text-orange-600">
              <Clock3 size={15} />
              Not published yet
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <ExternalLink size={14} />
              Website link will appear here
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
