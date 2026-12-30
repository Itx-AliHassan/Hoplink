import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  LinearProgress,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import AdsClickRoundedIcon from "@mui/icons-material/AdsClickRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import PushPinRoundedIcon from "@mui/icons-material/PushPinRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PageHeader from "@/components/common/PageHeader";
import StatCard from "@/components/common/StatCard";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import LinkTypeChip from "@/components/links/LinkTypeChip";
import LinkDetailDialog from "@/components/links/LinkDetailDialog";
import useLinks from "@/hooks/useLinks";
import { computeLinkStats } from "@/lib/linkStats";
import { sortLinks } from "@/lib/linkSearch";
import {
  copyToClipboard,
  formatDate,
  formatDisplayUrl,
  formatNumber,
  getShortLinkUrl,
} from "@/lib/formatters";
import { MetaDate } from "@/components/common/MetaDate";

export default function AnalyticsPage() {
  const navigate = useNavigate();
  const { links, isPartial, loading, refreshing, error, refresh } = useLinks();
  const [detailLink, setDetailLink] = useState(null);

  const stats = useMemo(() => computeLinkStats(links, isPartial), [links, isPartial]);
  const rankedLinks = useMemo(() => sortLinks(links, "clicks_desc"), [links]);
  const topLinks = useMemo(() => rankedLinks.slice(0, 5), [rankedLinks]);

  const maxClicks = useMemo(() => {
    const first = rankedLinks[0];
    return typeof first?.clicks === "number" && first.clicks > 0 ? first.clicks : 1;
  }, [rankedLinks]);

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
        title="Link Analytics | Track Your Short Links – HopLink"
        description="Monitor your HopLink link performance and explore analytics to understand how your short links are performing, all in one place."
        image="https://ibb.co/mC1DfTf1"
        url="https://hoplink.netlify.app/analytics"
      />

      <div className="flex flex-col gap-6">
        <PageHeader
          title="Analytics"
          subtitle="Cumulative click totals per link based on actual backend records."
          action={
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
          }
        />

        {/* Transparency Notice */}
        <Alert severity="info" icon={<InfoOutlinedIcon fontSize="small" />}>
          <strong>Cumulative totals only:</strong> The HopLink backend currently tracks total clicks
          per link and does not provide historical timeline, referrer, or time-range analytics data.
          {isPartial && " Additionally, only a partial set of links was returned by the server."}
        </Alert>

        {/* Summary KPIs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Clicks"
            value={formatNumber(stats.totalClicks)}
            icon={<AdsClickRoundedIcon />}
            tone="amber"
            loading={loading}
            hint="All loaded links combined"
          />
          <StatCard
            label="Total Links"
            value={formatNumber(stats.totalLinks)}
            icon={<LinkRoundedIcon />}
            tone="info"
            loading={loading}
          />
          <StatCard
            label="Dynamic Links"
            value={formatNumber(stats.dynamicLinks)}
            icon={<SwapHorizRoundedIcon />}
            tone="success"
            loading={loading}
          />
          <StatCard
            label="Static Links"
            value={formatNumber(stats.staticLinks)}
            icon={<PushPinRoundedIcon />}
            tone="silver"
            loading={loading}
          />
        </div>

        {loading ? (
          <Box className="hl-surface-card p-6">
            <div className="flex flex-col gap-4">
              {[0, 1, 2, 3].map((idx) => (
                <Skeleton key={idx} variant="rounded" height={44} />
              ))}
            </div>
          </Box>
        ) : error ? (
          <ErrorState message={error} onRetry={refresh} />
        ) : links.length === 0 ? (
          <EmptyState
            title="No analytics data yet"
            description="Create your first short link to start seeing cumulative click totals here."
            actionLabel="Go to My Links"
            onAction={() => navigate("/links")}
          />
        ) : (
          <>
            {/* Top Performing Links */}
            <Box className="hl-surface-card p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-2.5">
                <EmojiEventsRoundedIcon sx={{ color: "primary.light", fontSize: 22 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
                  Top Performing Links
                </Typography>
              </div>

              <div className="flex flex-col gap-4">
                {topLinks.map((link, index) => {
                  const shortUrl = getShortLinkUrl(link);
                  const clicks = typeof link?.clicks === "number" ? link.clicks : 0;
                  const progress = Math.round((clicks / maxClicks) * 100);
                  const key = link.shortCode || shortUrl || index;

                  return (
                    <div key={key} className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border-default bg-bg-sidebar text-xs font-semibold text-text-muted">
                            {index + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDetailLink(link)}
                            className="cursor-pointer truncate font-mono text-sm font-semibold text-amber-300 hover:underline"
                            title={shortUrl}
                          >
                            {formatDisplayUrl(shortUrl || `/r/${link.shortCode}`, 36)}
                          </button>
                        </div>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: "text.primary" }}>
                          {typeof link?.clicks === "number" ? formatNumber(link.clicks) : "—"}{" "}
                          <span className="font-normal text-text-muted">
                            {clicks === 1 ? "click" : "clicks"}
                          </span>
                        </Typography>
                      </div>
                      <LinearProgress
                        variant="determinate"
                        value={typeof link?.clicks === "number" ? progress : 0}
                        sx={{ height: 7 }}
                      />
                    </div>
                  );
                })}
              </div>
            </Box>

            {/* Per-Link Click Totals Table */}
            <Box className="flex flex-col gap-3">
              <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
                Per-Link Click Totals
              </Typography>
              <TableContainer className="hl-surface-card overflow-x-auto">
                <Table size="small" aria-label="Per-link click totals" sx={{ minWidth: 640 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Short Link</TableCell>
                      <TableCell>Destination</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell align="right">Total Clicks</TableCell>
                      <TableCell>Created</TableCell>
                      <TableCell align="right">Copy</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rankedLinks.map((link, index) => {
                      const shortUrl = getShortLinkUrl(link);
                      const key = link.shortCode || shortUrl || index;
                      return (
                        <TableRow key={key} hover>
                          <TableCell>
                            <button
                              type="button"
                              onClick={() => setDetailLink(link)}
                              className="cursor-pointer font-mono text-xs font-semibold text-amber-300 hover:underline"
                            >
                              {formatDisplayUrl(shortUrl || `/r/${link.shortCode}`, 30)}
                            </button>
                          </TableCell>
                          <TableCell>
                            <span
                              className="block max-w-65 truncate text-text-secondary"
                              title={link?.originalUrl}
                            >
                              {formatDisplayUrl(link?.originalUrl, 42)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <LinkTypeChip isDynamic={link?.isDynamic} isPrivate={link?.isPrivate} />
                          </TableCell>
                          <TableCell align="right">
                            <span className="font-bold text-text-primary">
                              {typeof link?.clicks === "number" ? formatNumber(link.clicks) : "—"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="whitespace-nowrap text-xs text-text-muted">
                              {formatDate(link?.createdAt)}
                            </span>
                          </TableCell>
                          <TableCell align="right">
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
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </>
        )}

        <LinkDetailDialog
          key={detailLink?.shortCode || "analytics-detail"}
          open={Boolean(detailLink)}
          link={detailLink}
          onClose={() => setDetailLink(null)}
        />
      </div>
    </>
  );
}
