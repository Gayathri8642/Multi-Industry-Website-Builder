
import { Layers3, ShieldCheck, Sparkles } from "lucide-react";

const AuthLayout = ({
  children,
  eyebrow = "WELCOME TO BUILDSPACE",
  title = "Build your digital presence",
  description = "Create a professional website for your business with ease.",
}) => {
  return (
    <main className="min-h-screen bg-[#F4F6F9]">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT BRANDING PANEL */}
        <section className="relative hidden min-h-screen overflow-hidden bg-[#14243A] px-10 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16 xl:py-12">

          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute right-20 top-1/3 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />

          {/* Brand */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500 text-white shadow-lg shadow-teal-500/20">
              <Layers3 size={25} />
            </div>

            <div>
              <h2 className="!text-white text-xl font-bold tracking-tight">
                BuildSpace
              </h2>

              <p className="mt-0.5 text-[11px] font-medium tracking-[0.16em] text-slate-400">
                WEBSITE BUILDER PLATFORM
              </p>
            </div>
          </div>

          {/* Main content */}
          <div className="relative z-10 my-12 max-w-xl">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-300">
              <Sparkles size={15} />
              {eyebrow}
            </div>

            <h1 className="!text-white max-w-lg text-4xl font-bold leading-[1.2] tracking-tight xl:text-5xl">
              {title}
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
              {description}
            </p>

            {/* Features */}
            <div className="mt-12 space-y-6">

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-teal-300">
                  <ShieldCheck size={22} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Secure account access
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Keep your business information protected.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-teal-300">
                  <Sparkles size={22} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Professional website creation
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Present your business with confidence.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} BuildSpace
            </p>

            <p className="text-xs text-slate-400">
              Built for growing businesses
            </p>
          </div>
        </section>

        {/* RIGHT AUTHENTICATION PANEL */}
        <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-10 sm:py-12 lg:px-12 xl:px-20">

          <div className="w-full max-w-[440px]">

            {/* Mobile brand */}
            <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14243A] text-white">
                <Layers3 size={23} />
              </div>

              <span className="text-xl font-bold text-[#14243A]">
                BuildSpace
              </span>
            </div>

            {children}
          </div>
        </section>

      </div>
    </main>
  );
};

export default AuthLayout;
