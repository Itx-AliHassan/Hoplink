import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import {
  createLink,
  deleteLink,
  getUserLinks,
  updateLink,
} from "@/components/functions/linkFunctions";
import { extractLinksPayload, extractSingleLink } from "@/lib/linkStats";
import { extractErrorMessage } from "@/lib/formatters";

export default function useLinks() {
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const [links, setLinks] = useState([]);
  const [isPartial, setIsPartial] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchLinks = useCallback(
    async ({ isManualRefresh = false } = {}) => {
      if (!isLoaded || !isSignedIn) return;

      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError("");

      try {
        const token = await getToken();
        const response = await getUserLinks({ token });
        const payload = extractLinksPayload(response);
        setLinks(payload.links);
        setIsPartial(payload.isPartial);
      } catch (err) {
        setError(extractErrorMessage(err, "Unable to fetch your links right now."));
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [getToken, isLoaded, isSignedIn]
  );

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    let active = true;

    async function loadInitial() {
      try {
        const token = await getToken();
        const response = await getUserLinks({ token });
        if (!active) return;
        const payload = extractLinksPayload(response);
        setLinks(payload.links);
        setIsPartial(payload.isPartial);
        setError("");
      } catch (err) {
        if (!active) return;
        setError(extractErrorMessage(err, "Unable to fetch your links right now."));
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

  const addLink = useCallback(
    async ({ url, isDynamic, isPrivate }) => {
      const token = await getToken();
      const response = await createLink({ url, isDynamic, isPrivate, token });
      const created = extractSingleLink(response);

      if (created && (created.shortCode || created.shortLink)) {
        setLinks((prev) => [created, ...prev]);
      } else {
        await fetchLinks({ isManualRefresh: true });
      }
      return created;
    },
    [fetchLinks, getToken]
  );

  const editLink = useCallback(
    async ({ shortCode, url, isDynamic, isPrivate }) => {
      const token = await getToken();
      const response = await updateLink({ shortCode, url, isDynamic, isPrivate, token });
      const updated = extractSingleLink(response);

      setLinks((prev) =>
        prev.map((item) => {
          if (item.shortCode !== shortCode) return item;
          return updated && (updated.shortCode || updated.originalUrl)
            ? { ...item, ...updated }
            : { ...item, originalUrl: url, isDynamic, isPrivate };
        })
      );
      return updated;
    },
    [getToken]
  );

  const removeLink = useCallback(
    async (shortCode) => {
      const token = await getToken();
      await deleteLink({ shortCode, token });
      setLinks((prev) => prev.filter((item) => item.shortCode !== shortCode));
    },
    [getToken]
  );

  return {
    links,
    isPartial,
    loading,
    refreshing,
    error,
    refresh: () => fetchLinks({ isManualRefresh: true }),
    addLink,
    editLink,
    removeLink,
  };
}
