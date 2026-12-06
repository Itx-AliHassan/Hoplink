import api from "./api";

export const getProfile = () => api.get("/api/user/user-profile");
export const registerUser = () => api.post("/api/user/register-user");
export const updateProfile = (changes) => api.put("/api/user/update-user", changes);
export const deleteAccount = () => api.delete("/api/user/delete-user");
