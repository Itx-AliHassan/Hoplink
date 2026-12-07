export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function formatNumber(value) {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return "0";
  return new Intl.NumberFormat("en-US").format(num);
}

export function formatDate(value) {
  if (!value) return "Unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unavailable";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatDateTime(value) {
  if (!value) return "Unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unavailable";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function getDomainLabel(urlString) {
  if (!urlString) return "";
  try {
    const parsed = new URL(urlString);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return urlString;
  }
}

export function buildPublicShortUrl(shortCode) {
  if (!shortCode) return "";
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}/r/${shortCode}`;
  }
  return `/r/${shortCode}`;
}

export function extractShortCode(link) {
  if (!link) return "";
  if (link.shortCode) return link.shortCode;
  if (typeof link.shortLink === "string" && link.shortLink.includes("/")) {
    const segments = link.shortLink.split("/").filter(Boolean);
    return segments[segments.length - 1] || "";
  }
  return "";
}

export async function copyToClipboard(text) {
  if (!text) return false;
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  if (typeof document !== "undefined") {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }
  return false;
}

export function getApiErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  if (!error) return fallback;
  if (typeof error === "string") return error;

  const responseData = error?.response?.data;
  if (typeof responseData === "string" && responseData.trim()) {
    return responseData;
  }
  if (responseData?.message && typeof responseData.message === "string") {
    return responseData.message;
  }
  if (responseData?.error && typeof responseData.error === "string") {
    return responseData.error;
  }
  if (Array.isArray(responseData?.errors) && responseData.errors.length > 0) {
    const first = responseData.errors[0];
    if (typeof first === "string") return first;
    if (first?.message) return first.message;
  }
  if (error?.code === "ERR_NETWORK") {
    return "Unable to reach the Hoplink API server. Check your connection or server status.";
  }
  if (error?.code === "ECONNABORTED") {
    return "The request timed out while waiting for the server.";
  }
  if (error?.message) return error.message;
  return fallback;
}

export function getZodFieldErrors(zodError) {
  const fieldErrors = {};
  if (!zodError?.issues) return fieldErrors;
  for (const issue of zodError.issues) {
    const field = issue.path?.[0] || "_form";
    if (!fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }
  return fieldErrors;
}
