import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import toast from "react-hot-toast";
import AnalyticsCard from "../../components/analytics/AnalyticsCard.jsx";
import Button from "../../components/common/Button.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import { PageLoader } from "../../components/common/Loader.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";
import { getLinkByCode } from "../../services/linkService.jsx";
import {
  buildPublicShortUrl,
  copyToClipboard,
  formatDateTime,
  formatNumber,
  getApiErrorMessage,
} from "../../lib/utils.jsx";

export default function LinkAnalyticsPage() {
  const { shortCode } = useParams();
  usePageMetadata(
    shortCode ? `Analytics: ${shortCode}` : "Link Analytics",
    "Inspect individual short link destination, flags, timestamps, and total clicks."
  );

  const [link, setLink] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const loadLink = useCallback(async () => {
    if (!shortCode) return;
    setLoading(true);
    setError("");
    try {
      const result = await getLinkByCode(shortCode);
      if (!result.link) {
        setError("The backend did not return details for this short code.");
      } else {
        setLink(result.link);
      }
    } catch (err) {
      setError(
        getApiErrorMessage(err, "Unable to retrieve individual link details from the backend.")
      );
    } finally {
      setLoading(false);
    }
  }, [shortCode]);

  useEffect(() => {
    if (!shortCode) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const result = await getLinkByCode(shortCode);
        if (cancelled) return;
        if (!result.link) {
          setError("The backend did not return details for this short code.");
        } else {
          setLink(result.link);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            getApiErrorMessage(err, "Unable to retrieve individual link details from the backend.")
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [shortCode]);

  const shortUrl = buildPublicShortUrl(shortCode);

  async function handleCopy() {
    try {
      await copyToClipboard(shortUrl);
      setCopied(true);
      toast.success("Short link copied");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Failed to copy link");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          to="/analytics"
          variant="secondary"
          size="sm"
          icon={<ArrowBackRoundedIcon sx={{ fontSize: 16 }} />}
        >
          Back to Analytics
        </Button>

        {link && (
          <div className="flex items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              icon={
                copied ? (
                  <CheckRoundedIcon sx={{ fontSize: 15 }} className="text-[#22C55E]" />
                ) : (
                  <ContentCopyRoundedIcon sx={{ fontSize: 15 }} />
                )
              }
            >
              {copied ? "Copied" : "Copy Short URL"}
            </Button>
            <Button
              to={`/r/${shortCode}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
              trailingIcon={<OpenInNewRoundedIcon sx={{ fontSize: 15 }} />}
            >
              Open Redirect
            </Button>
          </div>
        )}
      </div>

      {loading ? (
        <PageLoader title="Loading link analytics" subtitle={`Fetching /api/link/link/${shortCode}`} />
      ) : error ? (
        <ErrorState
          title="Could not load link analytics"
          message={error}
          onRetry={loadLink}
          retryLabel="Retry"
          action={
            <Button to="/links" variant="ghost" size="sm">
              My Links
            </Button>
          }
        />
      ) : (
        <>
          <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={
                  link.isDynamic
                    ? "rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-2.5 py-0.5 text-xs font-medium text-[#22C55E]"
                    : "rounded-full border border-[#26332B] bg-[#0D110F] px-2.5 py-0.5 text-xs font-medium text-[#A1A1AA]"
                }
              >
                {link.isDynamic ? "Dynamic Link" : "Static Link"}
              </span>
              <span
                className={
                  link.isPrivate
                    ? "rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2.5 py-0.5 text-xs font-medium text-[#F59E0B]"
                    : "rounded-full border border-[#26332B] bg-[#0D110F] px-2.5 py-0.5 text-xs font-medium text-[#A1A1AA]"
                }
              >
                {link.isPrivate ? "Private Flag: On" : "Private Flag: Off"}
              </span>
            </div>

            <h2 className="mt-4 font-mono text-xl font-semibold text-[#22C55E] sm:text-2xl">
              {shortUrl}
            </h2>
            <p className="mt-2 break-all font-mono text-sm text-[#F5F5F5]">
              Destination: {link.originalUrl}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <AnalyticsCard
              title="Total Clicks"
              value={formatNumber(link.clicks)}
              subtitle="Aggregate recorded redirects"
            />
            <AnalyticsCard
              title="Created"
              value={formatDateTime(link.createdAt)}
              subtitle="Initial short code creation timestamp"
            />
            <AnalyticsCard
              title="Last Updated"
              value={formatDateTime(link.updatedAt)}
              subtitle="Most recent destination or flag update"
            />
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[#26332B] bg-[#0D110F] p-5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#26332B] bg-[#111613] text-[#A1A1AA]">
              <InfoOutlinedIcon fontSize="small" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[#F5F5F5]">
                Daily breakdown unavailable
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
                This endpoint returns aggregate totals and timestamps only. Time-series click graphs, referrers, and visitor device logs are not provided by the backend.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
