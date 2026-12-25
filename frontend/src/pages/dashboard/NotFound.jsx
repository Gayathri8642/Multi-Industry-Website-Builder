
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  SearchX,
  Layers3,
} from "lucide-react";

import Button from "../../components/common/Button";

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F6F9] px-5 py-12">

      <div className="w-full max-w-xl text-center">

        {/* Brand */}
        <Link
          to="/"
          className="mb-12 inline-flex items-center justify-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14243A] text-white">
            <Layers3 size={23} />
          </div>

          <span className="text-xl font-bold text-[#14243A]">
            BuildSpace
          </span>
        </Link>

        {/* Error illustration */}
        <div className="relative mx-auto mb-8 flex h-44 w-44 items-center justify-center rounded-full bg-teal-50">
          <div className="absolute inset-3 rounded-full border border-dashed border-teal-200" />

          <SearchX
            size={76}
            strokeWidth={1.3}
            className="text-teal-700"
          />

          <span className="absolute -right-1 top-5 rounded-xl bg-[#14243A] px-3 py-1.5 text-sm font-bold text-white shadow-lg">
            404
          </span>
        </div>

        {/* Error message */}
        <p className="mb-3 text-sm font-bold tracking-[0.2em] text-teal-700">
          PAGE NOT FOUND
        </p>

        <h1 className="!text-[#14243A] text-3xl font-extrabold sm:text-4xl">
          Oops! This page doesn't exist.
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500">
          The page you are looking for may have been moved,
          deleted, or the URL may be incorrect.
        </p>

        {/* Navigation buttons */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

          <Button
            type="button"
            onClick={() => window.history.back()}
            variant="outline"
          >
            <ArrowLeft size={17} />
            <span className="ml-2">Go Back</span>
          </Button>

          <Link to="/dashboard">
            <Button type="button">
              <Home size={17} />
              <span className="ml-2">Dashboard</span>
            </Button>
          </Link>

        </div>

        {/* Footer */}
        <p className="mt-14 text-xs text-slate-400">
          © {new Date().getFullYear()} BuildSpace. All rights reserved.
        </p>

      </div>
    </main>
  );
}

export default NotFound;
