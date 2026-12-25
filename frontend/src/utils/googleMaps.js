const MAPS_EMBED_BASE = "https://www.google.com/maps";

export function getGoogleMapsEmbedUrl(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "";
  }

  const input = value.trim();

  try {
    const url = new URL(input);
    const mapsHosts = ["google.com", "www.google.com", "maps.google.com"];

    if (!mapsHosts.includes(url.hostname) || !url.pathname.startsWith("/maps")) {
      return "";
    }

    if (url.pathname === "/maps/embed") {
      return url.toString();
    }

    let location =
      url.searchParams.get("q") || url.searchParams.get("query") || "";

    if (!location) {
      const placePath = url.pathname.match(/\/maps\/place\/([^/]+)/);
      location = placePath ? decodeURIComponent(placePath[1]).replace(/\+/g, " ") : "";
    }

    if (!location) {
      const coordinates = url.pathname.match(/\/maps\/@([^/]+)/);
      location = coordinates ? coordinates[1] : input;
    }

    return `${MAPS_EMBED_BASE}?q=${encodeURIComponent(location)}&output=embed`;
  } catch {
    if (/^https?:\/\//i.test(input)) {
      return "";
    }

    return `${MAPS_EMBED_BASE}?q=${encodeURIComponent(input)}&output=embed`;
  }
}
