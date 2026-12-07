import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth, useUser as useClerkUser } from "@clerk/react";
import { setTokenProvider, setUnauthorizedHandler } from "../services/api.jsx";
import { getUserProfile } from "../services/userService.jsx";
import { getMyLinks } from "../services/linkService.jsx";
import { getApiErrorMessage } from "../lib/utils.jsx";
import { AppContext } from "./contexts.jsx";

export function AppProvider({ children }) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user: clerkUser } = useClerkUser();

  const [backendUser, setBackendUser] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState(null);
  const [needsRegistration, setNeedsRegistration] = useState(false);

  const [links, setLinks] = useState([]);
  const [linksLoading, setLinksLoading] = useState(false);
  const [linksError, setLinksError] = useState(null);

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [unauthorizedNotice, setUnauthorizedNotice] = useState(false);

  const tokenRef = useRef(getToken);

  useEffect(() => {
    tokenRef.current = getToken;
  }, [getToken]);

  useEffect(() => {
    setTokenProvider(async () => {
      if (!tokenRef.current) return null;
      return tokenRef.current();
    });
    setUnauthorizedHandler(() => {
      setUnauthorizedNotice(true);
    });
    return () => {
      setTokenProvider(null);
      setUnauthorizedHandler(null);
    };
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!isLoaded || !isSignedIn) {
      return null;
    }

    setProfileLoading(true);
    setProfileError(null);
    setUnauthorizedNotice(false);

    try {
      const result = await getUserProfile();
      setBackendUser(result.user);
      setNeedsRegistration(!result.user);
      return result.user;
    } catch (error) {
      const status = error?.response?.status;
      if (status === 404) {
        setBackendUser(null);
        setNeedsRegistration(true);
        return null;
      }
      setProfileError(getApiErrorMessage(error, "Unable to load your Hoplink profile."));
      return null;
    } finally {
      setProfileLoading(false);
    }
  }, [isLoaded, isSignedIn]);

  const refreshLinks = useCallback(async () => {
    if (!isLoaded || !isSignedIn) {
      return [];
    }

    setLinksLoading(true);
    setLinksError(null);

    try {
      const result = await getMyLinks();
      setLinks(result.links);
      return result.links;
    } catch (error) {
      const message = getApiErrorMessage(error, "Unable to load your shortened links.");
      setLinksError(message);
      return [];
    } finally {
      setLinksLoading(false);
    }
  }, [isLoaded, isSignedIn]);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return undefined;
    let cancelled = false;
    (async () => {
      if (!cancelled) {
        await refreshProfile();
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, refreshProfile]);

  const openCreateModal = useCallback(() => setCreateModalOpen(true), []);
  const closeCreateModal = useCallback(() => setCreateModalOpen(false), []);

  const signedInFlag = Boolean(isSignedIn);

  const value = useMemo(
    () => ({
      isAuthLoaded: isLoaded,
      isSignedIn: signedInFlag,
      clerkUser: signedInFlag ? clerkUser : null,
      backendUser: signedInFlag ? backendUser : null,
      setBackendUser,
      profileLoading: signedInFlag ? profileLoading : false,
      profileError: signedInFlag ? profileError : null,
      needsRegistration: signedInFlag ? needsRegistration : false,
      setNeedsRegistration,
      refreshProfile,
      links: signedInFlag ? links : [],
      setLinks,
      linksLoading: signedInFlag ? linksLoading : false,
      linksError: signedInFlag ? linksError : null,
      refreshLinks,
      createModalOpen,
      openCreateModal,
      closeCreateModal,
      unauthorizedNotice: signedInFlag ? unauthorizedNotice : false,
      setUnauthorizedNotice,
    }),
    [
      isLoaded,
      signedInFlag,
      clerkUser,
      backendUser,
      profileLoading,
      profileError,
      needsRegistration,
      refreshProfile,
      links,
      linksLoading,
      linksError,
      refreshLinks,
      createModalOpen,
      openCreateModal,
      closeCreateModal,
      unauthorizedNotice,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function FallbackAppProvider({ children }) {
  const value = useMemo(
    () => ({
      isAuthLoaded: true,
      isSignedIn: false,
      clerkUser: null,
      backendUser: null,
      setBackendUser: () => {},
      profileLoading: false,
      profileError: null,
      needsRegistration: false,
      setNeedsRegistration: () => {},
      refreshProfile: async () => null,
      links: [],
      setLinks: () => {},
      linksLoading: false,
      linksError: null,
      refreshLinks: async () => [],
      createModalOpen: false,
      openCreateModal: () => {},
      closeCreateModal: () => {},
      unauthorizedNotice: false,
      setUnauthorizedNotice: () => {},
    }),
    []
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
