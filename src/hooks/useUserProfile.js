import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import {
  deleteUser,
  getUserProfile,
  updateUser,
} from "@/components/functions/userFunctions";
import { extractUserProfile } from "@/lib/linkStats";
import { extractErrorMessage } from "@/lib/formatters";

export default function useUserProfile() {
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProfile = useCallback(async () => {
    if (!isLoaded || !isSignedIn) return;
    setLoading(true);
    setError("");
    try {
      const token = await getToken();
      const response = await getUserProfile({ token });
      setProfile(extractUserProfile(response));
    } catch (err) {
      setError(extractErrorMessage(err, "Unable to load your profile."));
    } finally {
      setLoading(false);
    }
  }, [getToken, isLoaded, isSignedIn]);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    let active = true;

    async function loadInitial() {
      try {
        const token = await getToken();
        const response = await getUserProfile({ token });
        if (!active) return;
        setProfile(extractUserProfile(response));
        setError("");
      } catch (err) {
        if (!active) return;
        setError(extractErrorMessage(err, "Unable to load your profile."));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadInitial();
    return () => {
      active = false;
    };
  }, [getToken, isLoaded, isSignedIn]);

  const saveProfile = useCallback(
    async ({ firstName, lastName, email }) => {
      const token = await getToken();
      const response = await updateUser({ firstName, lastName, email, token });
      const updated = extractUserProfile(response);
      setProfile((prev) =>
        updated && (updated.firstName || updated.email)
          ? { ...prev, ...updated }
          : { ...prev, firstName, lastName, email }
      );
      return updated;
    },
    [getToken]
  );

  const removeAccount = useCallback(async () => {
    const token = await getToken();
    return deleteUser({ token });
  }, [getToken]);

  return {
    profile,
    loading,
    error,
    refresh: fetchProfile,
    saveProfile,
    removeAccount,
  };
}
