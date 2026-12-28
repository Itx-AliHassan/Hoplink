import api from "@/components/api/api";

function createAuthHeaders(token) {
  if (!token || typeof token !== "string") {
    throw new Error("Authentication required. Please sign in again.");
  }
  return {
    Authorization: `Bearer ${token}`,
  };
}

/**
 * Registers/synchronizes the authenticated Clerk user with the backend database.
 */
async function registerUser({ token }) {
  const res = await api.post(
    "/user/register-user",
    {},
    {
      headers: createAuthHeaders(token),
    }
  );
  return res;
}

/**
 * Fetches the authenticated user's profile from the backend database.
 */
async function getUserProfile({ token }) {
  const res = await api.get("/user/user-profile", {
    headers: createAuthHeaders(token),
  });
  return res;
}

/**
 * Updates the authenticated user's profile details.
 * @param {{ firstName: string, lastName: string, email: string, token: string }} params
 */
async function updateUser({ firstName, lastName, email, token }) {
  const res = await api.put(
    "/user/update-user",
    { firstName, lastName, email },
    {
      headers: createAuthHeaders(token),
    }
  );
  return res;
}

/**
 * Deletes the authenticated user's backend account.
 */
async function deleteUser({ token }) {
  const res = await api.delete("/user/delete-user", {
    headers: createAuthHeaders(token),
  });
  return res;
}

export { deleteUser, getUserProfile, registerUser, updateUser };
