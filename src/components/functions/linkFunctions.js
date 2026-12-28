import api from "@/components/api/api";
import { createLinkSchema, redirectUserSchema, updateLinkSchema } from "@/lib/schema";
import { getFirstZodError } from "@/lib/formatters";

function createAuthHeaders(token) {
  if (!token || typeof token !== "string") {
    throw new Error("Authentication required. Please sign in again.");
  }
  return {
    Authorization: `Bearer ${token}`,
  };
}

function throwValidationError(zodError) {
  const error = new Error(getFirstZodError(zodError));
  error.name = "ValidationError";
  error.issues = zodError.issues;
  throw error;
}

async function createLink({ url, isDynamic, isPrivate, token }) {
  const payload = { url, isDynamic, isPrivate };
  const result = createLinkSchema.safeParse(payload);

  if (!result.success) {
    throwValidationError(result.error);
  }

  const res = await api.post("/link/create-link", result.data, {
    headers: createAuthHeaders(token),
  });

  return res;
}

// Fix the redirect User Function

async function redirectUser({ shortCode }) {
  const normalizedCode = typeof shortCode === "string" ? shortCode : String(shortCode ?? "");
  const result = redirectUserSchema.safeParse({ shortCode: normalizedCode });
  if (!result.success) {
    throwValidationError(result.error);
  }
  const res = await api.get(`/link/redirect/${shortCode}`);
  return res.data
}

async function getUserLinks({ token }) {
  const res = await api.get("/link/my-links", {
    headers: createAuthHeaders(token),
  });
  return res;
}

async function deleteLink({ shortCode, token }) {
  const normalizedCode = typeof shortCode === "string" ? shortCode : String(shortCode ?? "");
  const result = redirectUserSchema.safeParse({ shortCode: normalizedCode });
  if (!result.success) {
    throwValidationError(result.error);
  }

  const res = await api.delete(`/link/delete-link/${encodeURIComponent(result.data.shortCode)}`, {
    headers: createAuthHeaders(token),
  });
  return res;
}

async function updateLink({ shortCode, url, isDynamic, isPrivate, token }) {
  const normalizedCode = typeof shortCode === "string" ? shortCode : String(shortCode ?? "");
  const result = updateLinkSchema.safeParse({
    shortCode: normalizedCode,
    url,
    isDynamic,
    isPrivate,
  });
  if (!result.success) {
    throwValidationError(result.error);
  }

  const res = await api.put(
    `/link/update-link/${encodeURIComponent(result.data.shortCode)}`,
    {
      url: result.data.url,
      isDynamic: result.data.isDynamic,
      isPrivate: result.data.isPrivate,
    },
    {
      headers: createAuthHeaders(token),
    }
  );
  return res;
}

async function getLinkInfo({ shortCode, token }) {
  const normalizedCode = typeof shortCode === "string" ? shortCode : String(shortCode ?? "");
  const result = redirectUserSchema.safeParse({ shortCode: normalizedCode });
  if (!result.success) {
    throwValidationError(result.error);
  }

  const res = await api.get(`/link/link/${encodeURIComponent(result.data.shortCode)}`, {
    headers: createAuthHeaders(token),
  });
  return res;
}

export { createLink, redirectUser, deleteLink, getUserLinks, updateLink, getLinkInfo };
