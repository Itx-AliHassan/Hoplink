import api, { API_BASE_URL } from "./api.jsx";

function unwrapLinksArray(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.links)) return data.links;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.links)) return data.data.links;
  return [];
}

function unwrapLinkItem(data) {
  if (!data) return null;
  if (data.link && typeof data.link === "object") return data.link;
  if (data.data && typeof data.data === "object" && !Array.isArray(data.data)) return data.data;
  if (typeof data === "object" && (data.shortCode || data.originalUrl || data._id)) return data;
  return null;
}

export async function createLink(payload) {
  const response = await api.post("/api/link/create-link", payload);
  return {
    raw: response.data,
    link: unwrapLinkItem(response.data),
  };
}

export async function getMyLinks() {
  const response = await api.get("/api/link/my-links");
  return {
    raw: response.data,
    links: unwrapLinksArray(response.data),
  };
}

export async function getLinkByCode(shortCode) {
  const response = await api.get(`/api/link/link/${encodeURIComponent(shortCode)}`);
  return {
    raw: response.data,
    link: unwrapLinkItem(response.data),
  };
}

export async function updateLink(shortCode, payload) {
  const response = await api.put(`/api/link/update-link/${encodeURIComponent(shortCode)}`, payload);
  return {
    raw: response.data,
    link: unwrapLinkItem(response.data),
  };
}

export async function deleteLink(shortCode) {
  const response = await api.delete(`/api/link/delete-link/${encodeURIComponent(shortCode)}`);
  return response.data;
}

export function getRedirectEndpoint(shortCode) {
  return `${API_BASE_URL}/api/link/redirect/${encodeURIComponent(shortCode || "")}`;
}
