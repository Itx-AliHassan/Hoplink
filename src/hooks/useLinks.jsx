import { useCallback } from "react";
import { useAppContext } from "../context/contexts.jsx";
import { createLink, updateLink, deleteLink } from "../services/linkService.jsx";

export default function useLinks() {
  const {
    links,
    setLinks,
    linksLoading,
    linksError,
    refreshLinks,
    createModalOpen,
    openCreateModal,
    closeCreateModal,
  } = useAppContext();

  const createShortLink = useCallback(
    async (payload) => {
      const result = await createLink(payload);
      await refreshLinks();
      return result;
    },
    [refreshLinks]
  );

  const updateShortLink = useCallback(
    async (shortCode, payload) => {
      const result = await updateLink(shortCode, payload);
      await refreshLinks();
      return result;
    },
    [refreshLinks]
  );

  const removeShortLink = useCallback(
    async (shortCode) => {
      const result = await deleteLink(shortCode);
      setLinks((prev) => prev.filter((item) => item.shortCode !== shortCode));
      return result;
    },
    [setLinks]
  );

  return {
    links,
    linksLoading,
    linksError,
    refreshLinks,
    createShortLink,
    updateShortLink,
    removeShortLink,
    createModalOpen,
    openCreateModal,
    closeCreateModal,
  };
}
