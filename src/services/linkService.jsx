import api from "./api";

export const getLinks = () => api.get("/api/link/my-links");
export const getLink = (shortCode) => api.get(`/api/link/link/${encodeURIComponent(shortCode)}`);
export const createLink = (data) => api.post("/api/link/create-link", data);
export const updateLink = (shortCode, changes) =>
  api.put(`/api/link/update-link/${encodeURIComponent(shortCode)}`, changes);
export const deleteLink = (shortCode) =>
  api.delete(`/api/link/delete-link/${encodeURIComponent(shortCode)}`);

export function getRedirectUrl(shortCode) {
  const baseUrl = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000").replace(/\/$/, "");
  return `${baseUrl}/api/link/redirect/${encodeURIComponent(shortCode)}`;
}
