export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  const data = error?.response?.data;
  const message = data?.message || data?.error;
  if (typeof message === "string") return message;
  if (Array.isArray(data?.errors)) return data.errors.join(", ");
  if (error?.code === "ERR_NETWORK") {
    return "Hoplink could not reach the service. Check your connection and try again.";
  }
  return fallback;
}

export function getLinkFields(link) {
  return {
    shortCode: link?.shortCode || "",
    shortLink: link?.shortLink || "",
    originalUrl: link?.originalUrl || "",
    clicks: Number.isFinite(Number(link?.clicks)) ? Number(link.clicks) : 0,
    isDynamic: Boolean(link?.isDynamic),
    isPrivate: Boolean(link?.isPrivate),
    createdAt: link?.createdAt || "",
    updatedAt: link?.updatedAt || "",
  };
}

export function getAppShortUrl(shortCode) {
  const path = `/r/${encodeURIComponent(shortCode || "")}`;
  return typeof window === "undefined" ? path : `${window.location.origin}${path}`;
}

export function formatDate(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

export function hostFromUrl(value) {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return value || "Destination unavailable";
  }
}
