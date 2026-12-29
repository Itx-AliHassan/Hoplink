import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useUser } from "@clerk/react";
import toast from "react-hot-toast";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControlLabel,
  IconButton,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import AdsClickRoundedIcon from "@mui/icons-material/AdsClickRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import PushPinRoundedIcon from "@mui/icons-material/PushPinRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AddLinkRoundedIcon from "@mui/icons-material/AddLinkRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import PageHeader from "@/components/common/PageHeader";
import StatCard from "@/components/common/StatCard";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import LinkTypeChip from "@/components/links/LinkTypeChip";
import LinkCreatedDialog from "@/components/links/LinkCreatedDialog";
import useLinks from "@/hooks/useLinks";
import useUserProfile from "@/hooks/useUserProfile";
import { computeLinkStats, getRecentLinks } from "@/lib/linkStats";
import { createLinkSchema } from "@/lib/schema";
import {
  copyToClipboard,
  extractErrorMessage,
  formatDate,
  formatDisplayUrl,
  formatNumber,
  getShortLinkUrl,
  isSafeHttpUrl,
} from "@/lib/formatters";
import { MetaDate } from "@/components/common/MetaDate";

export default function DashboardPage() {
  const { user } = useUser();
  const navigate = useNavigate();
  const { links, isPartial, loading, refreshing, error, refresh, addLink } = useLinks();
  const { profile } = useUserProfile();

  const [url, setUrl] = useState("");
  const [isDynamic, setIsDynamic] = useState(true);
  const [isPrivate, setIsPrivate] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [creating, setCreating] = useState(false);
  const [createdLink, setCreatedLink] = useState(null);

  const firstName =
    profile?.firstName || user?.firstName || user?.primaryEmailAddress?.emailAddress?.split("@")[0] || "there";

  const stats = useMemo(() => computeLinkStats(links, isPartial), [links, isPartial]);
  const recentLinks = useMemo(() => getRecentLinks(links, 5), [links]);

  const handleQuickCreate = async (event) => {
    event.preventDefault();
    if (creating) return;

    setUrlError("");
    const parsed = createLinkSchema.safeParse({ url, isDynamic, isPrivate });
    if (!parsed.success) {
      setUrlError(parsed.error.issues[0]?.message || "Enter a valid URL.");
      return;
    }

    setCreating(true);
    try {
      const created = await addLink(parsed.data);
      setUrl("");
      setCreatedLink(created || { ...parsed.data, originalUrl: parsed.data.url });
      toast.success("Short link created successfully.");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not create short link."));
    } finally {
      setCreating(false);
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

  return (
    <>
      <MetaDate 
      title="HopLink Dashboard | Manage Your Short Links"
      description="Manage all your HopLink short links in one place. Create, edit, and control your destinations with a simple, centralized dashboard."
      image="https://ibb.co/RpjpgwxP"
      url="https://hoplink.netlify.app/dashboard"
      />

      <div className="flex flex-col gap-6">
        <PageHeader
          title={`Welcome back, ${firstName}`}
          subtitle="Here is an overview of your short links and cumulative click totals."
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
                endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
                onClick={() => navigate("/links")}
              >
                Manage links
              </Button>
            </>
          }
        />

        {!loading && !error && !stats.isComplete && links.length > 0 && (
          <Alert severity="info">
            {isPartial
              ? "The server returned a partial page of links. Totals below reflect only the loaded links."
              : "Some link records are missing click counts or link-type fields from the server response."}
          </Alert>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Links"
            value={formatNumber(stats.totalLinks)}
            icon={<LinkRoundedIcon />}
            tone="amber"
            loading={loading}
            hint={isPartial ? "Loaded subset" : undefined}
          />
          <StatCard
            label="Total Clicks"
            value={formatNumber(stats.totalClicks)}
            icon={<AdsClickRoundedIcon />}
            tone="info"
            loading={loading}
            hint="Cumulative across links"
          />
          <StatCard
            label="Dynamic Links"
            value={formatNumber(stats.dynamicLinks)}
            icon={<SwapHorizRoundedIcon />}
            tone="success"
            loading={loading}
            hint="Editable destinations"
          />
          <StatCard
            label="Static Links"
            value={formatNumber(stats.staticLinks)}
            icon={<PushPinRoundedIcon />}
            tone="silver"
            loading={loading}
            hint="Fixed destinations"
          />
        </div>

        {/* Quick Create */}
        <Box className="hl-surface-card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <AddLinkRoundedIcon sx={{ color: "primary.light", fontSize: 22 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
              Quick Create Link
            </Typography>
          </div>

          <form onSubmit={handleQuickCreate} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <TextField
                id="quick-create-url"
                fullWidth
                label="Destination URL"
                placeholder="https://example.com/your-long-url"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  if (urlError) setUrlError("");
                }}
                error={Boolean(urlError)}
                helperText={urlError}
                disabled={creating}
                size="small"
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={creating}
                startIcon={creating ? <CircularProgress size={16} color="inherit" /> : null}
                sx={{ minWidth: { sm: 140 }, height: 40, flexShrink: 0 }}
              >
                {creating ? "Creating…" : "Shorten"}
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <FormControlLabel
                control={
                  <Switch
                    checked={isDynamic}
                    onChange={(event) => setIsDynamic(event.target.checked)}
                    disabled={creating}
                  />
                }
                label={
                  <span className="text-sm text-text-secondary">
                    Dynamic link{" "}
                    <span className="text-text-muted">(destination can be updated later)</span>
                  </span>
                }
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={isPrivate}
                    onChange={(event) => setIsPrivate(event.target.checked)}
                    disabled={creating}
                  />
                }
                label={<span className="text-sm text-text-secondary">Private link</span>}
              />
            </div>
          </form>
        </Box>

        {/* Recent Links */}
        <Box className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HistoryRoundedIcon sx={{ color: "primary.light", fontSize: 20 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
                Recent Links
              </Typography>
            </div>
            {links.length > 0 && (
              <Button
                variant="text"
                size="small"
                endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
                onClick={() => navigate("/links")}
              >
                View all
              </Button>
            )}
          </div>

          {loading ? (
            <Box className="hl-surface-card p-5">
              <div className="flex flex-col gap-3">
                {[0, 1, 2].map((idx) => (
                  <Skeleton key={idx} variant="rounded" height={48} />
                ))}
              </div>
            </Box>
          ) : error ? (
            <ErrorState message={error} onRetry={refresh} />
          ) : recentLinks.length === 0 ? (
            <EmptyState
              title="No short links yet"
              description="Create your first static or dynamic link using Quick Create above to start tracking clicks."
              actionLabel="Create your first link"
              onAction={() => document.getElementById("quick-create-url")?.focus()}
            />
          ) : (
            <>
              {/* Desktop Table */}
              <TableContainer className="hl-surface-card hidden overflow-hidden md:block">
                <Table size="small" aria-label="Recent links">
                  <TableHead>
                    <TableRow>
                      <TableCell>Short Link</TableCell>
                      <TableCell>Destination</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell align="right">Clicks</TableCell>
                      <TableCell>Created</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentLinks.map((link, index) => {
                      const shortUrl = getShortLinkUrl(link);
                      const key = link.shortCode || shortUrl || index;
                      return (
                        <TableRow key={key} hover>
                          <TableCell>
                            <span className="font-mono text-xs font-semibold text-amber-300">
                              {formatDisplayUrl(shortUrl || `/r/${link.shortCode}`, 30)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span
                              className="block max-w-60 truncate text-text-secondary"
                              title={link.originalUrl}
                            >
                              {formatDisplayUrl(link.originalUrl, 40)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <LinkTypeChip isDynamic={link.isDynamic} isPrivate={link.isPrivate} />
                          </TableCell>
                          <TableCell align="right">
                            <span className="font-semibold text-text-primary">
                              {typeof link.clicks === "number" ? formatNumber(link.clicks) : "—"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="whitespace-nowrap text-xs text-text-muted">
                              {formatDate(link.createdAt)}
                            </span>
                          </TableCell>
                          <TableCell align="right">
                            <div className="inline-flex items-center gap-0.5">
                              <Tooltip title="Copy short link">
                                <IconButton
                                  size="small"
                                  aria-label="Copy short link"
                                  onClick={() => handleCopy(link)}
                                  sx={{ color: "text.secondary", "&:hover": { color: "primary.light" } }}
                                >
                                  <ContentCopyRoundedIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              {isSafeHttpUrl(link.originalUrl) && (
                                <Tooltip title="Open destination">
                                  <IconButton
                                    size="small"
                                    aria-label="Open destination"
                                    component="a"
                                    href={link.originalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    sx={{ color: "text.secondary", "&:hover": { color: "text.primary" } }}
                                  >
                                    <OpenInNewRoundedIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Mobile Card List */}
              <div className="flex flex-col gap-3 md:hidden">
                {recentLinks.map((link, index) => {
                  const shortUrl = getShortLinkUrl(link);
                  const key = link.shortCode || shortUrl || index;
                  return (
                    <Box key={key} className="hl-surface-card p-4">
                      <div className="flex items-start justify-between gap-2">
                        <span className="min-w-0 truncate font-mono text-sm font-semibold text-amber-300">
                          {formatDisplayUrl(shortUrl || `/r/${link.shortCode}`, 28)}
                        </span>
                        <div className="flex shrink-0 items-center gap-0.5">
                          <IconButton
                            size="small"
                            aria-label="Copy short link"
                            onClick={() => handleCopy(link)}
                            sx={{ color: "text.secondary" }}
                          >
                            <ContentCopyRoundedIcon fontSize="small" />
                          </IconButton>
                          {isSafeHttpUrl(link.originalUrl) && (
                            <IconButton
                              size="small"
                              aria-label="Open destination"
                              component="a"
                              href={link.originalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              sx={{ color: "text.secondary" }}
                            >
                              <OpenInNewRoundedIcon fontSize="small" />
                            </IconButton>
                          )}
                        </div>
                      </div>
                      <Typography
                        variant="caption"
                        sx={{ display: "block", color: "text.secondary", mt: 0.5 }}
                        noWrap
                      >
                        {formatDisplayUrl(link.originalUrl, 44)}
                      </Typography>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <LinkTypeChip isDynamic={link.isDynamic} isPrivate={link.isPrivate} />
                        <Typography variant="caption" sx={{ color: "text.muted" }}>
                          {typeof link.clicks === "number"
                            ? `${formatNumber(link.clicks)} clicks`
                            : "—"}{" "}
                          · {formatDate(link.createdAt)}
                        </Typography>
                      </div>
                    </Box>
                  );
                })}
              </div>
            </>
          )}
        </Box>

        <LinkCreatedDialog
          open={Boolean(createdLink)}
          link={createdLink}
          onClose={() => setCreatedLink(null)}
        />
      </div>
    </>
  );
}
