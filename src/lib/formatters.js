export function isSafeHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function extractErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  if (!error) return fallback;
  if (typeof error === "string" && error.trim()) return error.trim();

  // Axios response payload
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) return data.trim();
  if (data?.message && typeof data.message === "string") return data.message;
  if (data?.error && typeof data.error === "string") return data.error;

  // Clerk error arrays
  const clerkMessage = error?.errors?.[0]?.longMessage || error?.errors?.[0]?.message;
  if (clerkMessage) return clerkMessage;

  // Network error
  if (error?.code === "ERR_NETWORK") {
    return "Unable to reach the server. Please check your connection and try again.";
  }

  if (error?.message && typeof error.message === "string") return error.message;
  return fallback;
}

export function getFirstZodError(zodError, fallback = "Please check your input.") {
  const firstIssue = zodError?.issues?.[0];
  return firstIssue?.message || fallback;
}

export function formatDisplayUrl(url, maxLength = 48) {
  if (typeof url !== "string" || !url.trim()) return "—";
  const cleaned = url.trim().replace(/^https?:\/\//i, "").replace(/\/$/, "");
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength - 1)}…`;
}

export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "0";
  return new Intl.NumberFormat("en-US").format(value);
}

export function getShortLinkUrl(link) {
  if (!link) return "";
  if (typeof link.shortLink === "string" && link.shortLink.trim()) {
    return link.shortLink.trim();
  }
  if (typeof link.shortCode === "string" && link.shortCode.trim()) {
    const base =
      (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) ||
      (typeof window !== "undefined" ? window.location.origin : "");
    return `${base.replace(/\/$/, "")}/r/${encodeURIComponent(link.shortCode.trim())}`;
  }
  return "";
}

export async function copyToClipboard(text) {
  if (!text || typeof text !== "string") return false;
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
