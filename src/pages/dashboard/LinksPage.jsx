import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputAdornment,
  MenuItem,
  Pagination,
  Select,
  Skeleton,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import TableRowsRoundedIcon from "@mui/icons-material/TableRowsRounded";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import CreateLinkDialog from "@/components/links/CreateLinkDialog";
import LinkCreatedDialog from "@/components/links/LinkCreatedDialog";
import EditLinkDialog from "@/components/links/EditLinkDialog";
import LinkDetailDialog from "@/components/links/LinkDetailDialog";
import LinkCard from "@/components/links/LinkCard";
import LinksTable from "@/components/links/LinksTable";
import useLinks from "@/hooks/useLinks";
import { queryLinks } from "@/lib/linkSearch";
import { copyToClipboard, extractErrorMessage, getShortLinkUrl } from "@/lib/formatters";
import { MetaDate } from "@/components/common/MetaDate";

const VIEW_STORAGE_KEY = "hoplink_links_view";

function getInitialViewMode() {
  try {
    const saved = localStorage.getItem(VIEW_STORAGE_KEY);
    if (saved === "card" || saved === "table") return saved;
  } catch {
    // Ignore storage access errors
  }
  return typeof window !== "undefined" && window.innerWidth >= 768 ? "table" : "card";
}

export default function LinksPage() {
  const { links, isPartial, loading, refreshing, error, refresh, addLink, editLink, removeLink } =
    useLinks();

  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [viewMode, setViewMode] = useState(getInitialViewMode);

  const [createOpen, setCreateOpen] = useState(false);
  const [createdLink, setCreatedLink] = useState(null);
  const [editingLink, setEditingLink] = useState(null);
  const [detailLink, setDetailLink] = useState(null);
  const [deletingLink, setDeletingLink] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const result = useMemo(
    () => queryLinks(links, { query, type: typeFilter, sortBy, page, pageSize }),
    [links, query, typeFilter, sortBy, page, pageSize]
  );

  const handleViewChange = (_event, nextView) => {
    if (!nextView) return;
    setViewMode(nextView);
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, nextView);
    } catch {
      // Ignore storage access errors
    }
  };

  const handleCopy = async (link) => {
    const shortUrl = getShortLinkUrl(link);
    if (!shortUrl) {
      toast.error("Short URL is unavailable.");
      return;
    }
    const ok = await copyToClipboard(shortUrl);
    if (ok) {
      toast.success("Short link copied.");
    } else {
      toast.error("Could not copy link.");
    }
  };

  const handleCreate = async (payload) => {
    const created = await addLink(payload);
    setCreatedLink(created || { ...payload, originalUrl: payload.url });
    toast.success("Short link created successfully.");
    setPage(1);
    return created;
  };

  const handleEditSave = async (payload) => {
    await editLink(payload);
    toast.success("Destination updated.");
  };

  const handleConfirmDelete = async () => {
    if (!deletingLink?.shortCode || deleting) return;
    setDeleting(true);
    try {
      await removeLink(deletingLink.shortCode);
      toast.success("Link deleted.");
      setDeletingLink(null);
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not delete link."));
    } finally {
      setDeleting(false);
    }
  };

  const hasActiveFilters = query.trim() !== "" || typeFilter !== "all";

  return (
    <>
      <MetaDate
        title="My Links | Manage Your Short Links – HopLink"
        description="View and manage all your HopLink short links in one place. Edit destinations, update dynamic links, and keep control of your URLs."
        image="https://ibb.co/YFfH7JK2"
        url="https://hoplink.netlify.app/links"
      />

      <div className="flex flex-col gap-6">
        <PageHeader
          title="My Links"
          subtitle="Search, filter, inspect, and manage your static and dynamic short links."
          action={
            <>
              <Button
                variant="outlined"
                startIcon={
                  refreshing ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <RefreshRoundedIcon fontSize="small" />
                  )
                }
                disabled={loading || refreshing}
                onClick={refresh}
              >
                {refreshing ? "Refreshing…" : "Refresh"}
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddRoundedIcon />}
                onClick={() => setCreateOpen(true)}
              >
                New Link
              </Button>
            </>
          }
        />

        {!loading && !error && isPartial && (
          <Alert severity="info">
            Search, filters, and sorting apply only to the links returned by the server in this
            response.
          </Alert>
        )}

        {/* Toolbar */}
        <Box className="hl-surface-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <TextField
            size="small"
            placeholder="Search short code, URL, or destination…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            sx={{ flex: 1, maxWidth: { lg: 380 } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" sx={{ color: "text.muted" }} />
                  </InputAdornment>
                ),
              },
              htmlInput: { "aria-label": "Search links" },
            }}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <ToggleButtonGroup
              size="small"
              exclusive
              value={typeFilter}
              onChange={(_event, next) => {
                if (!next) return;
                setTypeFilter(next);
                setPage(1);
              }}
              aria-label="Filter by link type"
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="dynamic">Dynamic</ToggleButton>
              <ToggleButton value="static">Static</ToggleButton>
            </ToggleButtonGroup>

            <FormControl size="small" sx={{ minWidth: 145 }}>
              <Select
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value);
                  setPage(1);
                }}
                inputProps={{ "aria-label": "Sort links" }}
              >
                <MenuItem value="newest">Newest first</MenuItem>
                <MenuItem value="oldest">Oldest first</MenuItem>
                <MenuItem value="clicks_desc">Most clicks</MenuItem>
                <MenuItem value="clicks_asc">Fewest clicks</MenuItem>
              </Select>
            </FormControl>

            <ToggleButtonGroup
              size="small"
              exclusive
              value={viewMode}
              onChange={handleViewChange}
              aria-label="Switch view mode"
            >
              <ToggleButton value="card" aria-label="Card view">
                <GridViewRoundedIcon fontSize="small" />
              </ToggleButton>
              <ToggleButton value="table" aria-label="Table view">
                <TableRowsRoundedIcon fontSize="small" />
              </ToggleButton>
            </ToggleButtonGroup>
          </div>
        </Box>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <Skeleton key={idx} variant="rounded" height={165} />
            ))}
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={refresh} />
        ) : links.length === 0 ? (
          <EmptyState
            title="No links created yet"
            description="Create your first short link to start managing destinations and tracking cumulative clicks."
            actionLabel="Create your first link"
            onAction={() => setCreateOpen(true)}
          />
        ) : result.items.length === 0 ? (
          <EmptyState
            title="No matching links"
            description="Try clearing your search term or switching the Dynamic/Static filter."
            actionLabel="Clear filters"
            onAction={() => {
              setQuery("");
              setTypeFilter("all");
              setPage(1);
            }}
          />
        ) : (
          <>
            {viewMode === "card" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {result.items.map((link, index) => (
                  <LinkCard
                    key={link.shortCode || link.shortLink || index}
                    link={link}
                    onCopy={handleCopy}
                    onViewDetails={(item) => setDetailLink(item)}
                    onEdit={(item) => {
                      if (item.isDynamic === true) setEditingLink(item);
                    }}
                    onDelete={(item) => setDeletingLink(item)}
                  />
                ))}
              </div>
            ) : (
              <LinksTable
                links={result.items}
                onCopy={handleCopy}
                onViewDetails={(item) => setDetailLink(item)}
                onEdit={(item) => {
                  if (item.isDynamic === true) setEditingLink(item);
                }}
                onDelete={(item) => setDeletingLink(item)}
              />
            )}

            {/* Pagination */}
            <div className="flex flex-col items-center justify-between gap-3 pt-2 sm:flex-row">
              <div className="flex items-center gap-3">
                <Typography variant="caption" sx={{ color: "text.muted" }}>
                  Showing {result.items.length} of {result.totalItems}
                  {hasActiveFilters ? " matching" : ""} link{result.totalItems === 1 ? "" : "s"}
                </Typography>
                <FormControl size="small">
                  <Select
                    value={pageSize}
                    onChange={(event) => {
                      setPageSize(Number(event.target.value));
                      setPage(1);
                    }}
                    inputProps={{ "aria-label": "Links per page" }}
                    sx={{ fontSize: "0.75rem", height: 32 }}
                  >
                    <MenuItem value={6}>6 / page</MenuItem>
                    <MenuItem value={12}>12 / page</MenuItem>
                    <MenuItem value={24}>24 / page</MenuItem>
                  </Select>
                </FormControl>
              </div>

              {result.totalPages > 1 && (
                <Pagination
                  count={result.totalPages}
                  page={result.page}
                  onChange={(_event, nextPage) => setPage(nextPage)}
                  color="primary"
                  shape="rounded"
                  size="small"
                />
              )}
            </div>
          </>
        )}

        {/* Dialogs */}
        <CreateLinkDialog
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          onCreate={handleCreate}
        />

        <LinkCreatedDialog
          open={Boolean(createdLink)}
          link={createdLink}
          onClose={() => setCreatedLink(null)}
        />

        <EditLinkDialog
          key={editingLink?.shortCode || "edit"}
          open={Boolean(editingLink)}
          link={editingLink}
          onClose={() => setEditingLink(null)}
          onSave={handleEditSave}
        />

        <LinkDetailDialog
          key={detailLink?.shortCode || "detail"}
          open={Boolean(detailLink)}
          link={detailLink}
          onClose={() => setDetailLink(null)}
          onEdit={(item) => {
            if (item.isDynamic === true) setEditingLink(item);
          }}
        />

        <ConfirmDialog
          open={Boolean(deletingLink)}
          title="Delete short link?"
          description={`This will permanently delete ${deletingLink?.shortLink || `/r/${deletingLink?.shortCode || ""}`
            }. Anyone clicking it afterward will get an error page.`}
          confirmLabel="Delete link"
          confirmColor="error"
          loading={deleting}
          onConfirm={handleConfirmDelete}
          onClose={() => setDeletingLink(null)}
        />
      </div>
    </>
  );
}
