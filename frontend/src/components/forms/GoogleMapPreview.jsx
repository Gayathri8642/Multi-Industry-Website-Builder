import { useState } from "react";
import {
  MapPin,
  ExternalLink,
  Map,
  AlertCircle,
} from "lucide-react";

function getEmbedUrl(value) {
  if (!value || !value.trim()) return "";

  const input = value.trim();

  try {
    const url = new URL(input);

    // Accept Google's Maps Embed URLs.
    if (
      url.hostname === "www.google.com" &&
      url.pathname === "/maps/embed"
    ) {
      return url.toString();
    }

    // Convert a standard Google Maps search URL.
    if (
      url.hostname === "www.google.com" &&
      url.pathname.startsWith("/maps")
    ) {
      return `https://www.google.com/maps?q=${encodeURIComponent(input)}&output=embed`;
    }

    // Accept Google Maps short/share links as external links.
    // They cannot reliably be embedded without resolving redirects.
    if (
      url.hostname === "maps.app.goo.gl" ||
      url.hostname === "goo.gl"
    ) {
      return "";
    }

    return "";
  } catch {
    // Treat plain text as a business address.
    return `https://www.google.com/maps?q=${encodeURIComponent(input)}&output=embed`;
  }
}

function GoogleMapPreview({ value = "" }) {
  const [hasError, setHasError] = useState(false);

  const embedUrl = getEmbedUrl(value);

  const isShortLink =
    value &&
    /^(https?:\/\/)?(maps\.app\.goo\.gl|goo\.gl)\//i.test(value.trim());

  if (!value.trim()) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-600">
          <MapPin size={23} />
        </div>

        <h3 className="text-sm font-bold text-[#14243A]">
          Google Maps Preview
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">
          Enter your business address or a supported Google Maps URL
          to see the location preview here.
        </p>
      </div>
    );
  }

  if (!embedUrl) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-amber-200 bg-amber-50 px-5 text-center">
        <AlertCircle size={25} className="mb-3 text-amber-600" />

        <h3 className="text-sm font-bold text-[#14243A]">
          Map preview unavailable
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-5 text-slate-600">
          {isShortLink
            ? "Google Maps short links need to be converted into an embeddable URL. Please paste a full Google Maps URL or enter the business address."
            : "Please enter a valid business address or a supported Google Maps URL."}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <MapPin size={17} className="text-teal-600" />

          <h3 className="text-sm font-bold text-[#14243A]">
            Business Location Preview
          </h3>
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
        >
          Open Maps
          <ExternalLink size={13} />
        </a>
      </div>

      {hasError ? (
        <div className="flex min-h-64 flex-col items-center justify-center bg-slate-50 px-5 text-center">
          <Map size={26} className="mb-3 text-slate-400" />

          <p className="text-sm font-semibold text-slate-700">
            Unable to load map preview.
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Check the address or Google Maps URL and try again.
          </p>
        </div>
      ) : (
        <iframe
          title="Business Google Maps Preview"
          src={embedUrl}
          width="100%"
          height="320"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onError={() => setHasError(true)}
          className="block"
        />
      )}
    </div>
  );
}

export default GoogleMapPreview;
