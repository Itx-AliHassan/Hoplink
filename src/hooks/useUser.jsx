import { useAppContext } from "../context/contexts.jsx";

export default function useUserProfile() {
  const {
    isAuthLoaded,
    isSignedIn,
    clerkUser,
    backendUser,
    setBackendUser,
    profileLoading,
    profileError,
    needsRegistration,
    setNeedsRegistration,
    refreshProfile,
    unauthorizedNotice,
  } = useAppContext();

  return {
    isAuthLoaded,
    isSignedIn,
    clerkUser,
    backendUser,
    setBackendUser,
    profileLoading,
    profileError,
    needsRegistration,
    setNeedsRegistration,
    refreshProfile,
    unauthorizedNotice,
  };
}
