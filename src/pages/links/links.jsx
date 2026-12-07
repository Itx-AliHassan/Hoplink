import { useEffect, useState } from "react";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import LinksTable from "../../components/links/LinksTable.jsx";
import EditLinkModal from "../../components/links/EditLinkModal.jsx";
import DeleteLinkModal from "../../components/links/DeleteLinkModal.jsx";
import Button from "../../components/common/Button.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import { TableSkeleton } from "../../components/common/Loader.jsx";
import useLinks from "../../hooks/useLinks.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

export default function LinksPage() {
  usePageMetadata("My Links", "Search, filter, create, edit, and delete your Hoplink short URLs.");

  const { links, linksLoading, linksError, refreshLinks, openCreateModal } = useLinks();
  const [editingLink, setEditingLink] = useState(null);
  const [deletingLink, setDeletingLink] = useState(null);

  useEffect(() => {
    refreshLinks();
  }, [refreshLinks]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">
            All shortened links
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Edit dynamic destinations while preserving the short code, inspect click counts, or remove obsolete routes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="secondary"
            size="md"
            onClick={refreshLinks}
            disabled={linksLoading}
            icon={<RefreshRoundedIcon sx={{ fontSize: 17 }} />}
          >
            Refresh
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={openCreateModal}
            icon={<AddRoundedIcon sx={{ fontSize: 18 }} />}
          >
            Create Link
          </Button>
        </div>
      </div>

      {linksLoading ? (
        <TableSkeleton rows={6} />
      ) : linksError ? (
        <ErrorState
          title="Unable to fetch your links"
          message={linksError}
          onRetry={refreshLinks}
          retryLabel="Retry"
        />
      ) : (
        <LinksTable
          links={links}
          onEdit={(link) => setEditingLink(link)}
          onDelete={(link) => setDeletingLink(link)}
          onCreate={openCreateModal}
        />
      )}

      <EditLinkModal
        link={editingLink}
        open={Boolean(editingLink)}
        onClose={() => setEditingLink(null)}
      />

      <DeleteLinkModal
        link={deletingLink}
        open={Boolean(deletingLink)}
        onClose={() => setDeletingLink(null)}
      />
    </div>
  );
}
