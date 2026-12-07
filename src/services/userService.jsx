import api from "./api.jsx";

function unwrapUserPayload(data) {
  if (!data) return null;
  if (data.user && typeof data.user === "object") return data.user;
  if (data.data && typeof data.data === "object") return data.data;
  if (typeof data === "object") return data;
  return null;
}

export async function registerUser() {
  const response = await api.post("/api/user/register-user");
  return {
    raw: response.data,
    user: unwrapUserPayload(response.data),
  };
}

export async function getUserProfile() {
  const response = await api.get("/api/user/user-profile");
  return {
    raw: response.data,
    user: unwrapUserPayload(response.data),
  };
}

export async function updateUserProfile(payload) {
  const response = await api.put("/api/user/update-user", payload);
  return {
    raw: response.data,
    user: unwrapUserPayload(response.data),
  };
}

export async function deleteUserAccount() {
  const response = await api.delete("/api/user/delete-user");
  return response.data;
}
