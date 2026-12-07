import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import AnalyticsCard from "../../components/analytics/AnalyticsCard.jsx";
import TopLinks from "../../components/analytics/TopLinks.jsx";
import Button from "../../components/common/Button.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import { DashboardSkeleton } from "../../components/common/Loader.jsx";
import useLinks from "../../hooks/useLinks.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";
import { extractShortCode, formatNumber } from "../../lib/utils.jsx";

const unsupportedMetrics = [
  "Historical click timelines & daily charts",
  "Unique visitor counts",
  "Device & browser breakdowns",
  "Referrer sources",
  "Geographic location data",
  "Conversion tracking",
];

export default function AnalyticsPage() {
  usePageMetadata("Analytics", "Review aggregate click totals and top-performing Hoplink URLs.");

  const navigate = useNavigate();
  const { links, linksLoading, linksError, refreshLinks, openCreateModal } = useLinks();
  const [selectedCode, setSelectedCode] = useState("");

  useEffect(() => {
    refreshLinks();
  }, [refreshLinks]);

  const totalLinks = links.length;
  const totalClicks = links.reduce((sum, item) => sum + Number(item.clicks || 0), 0);
  const averageClicks = totalLinks > 0 ? (totalClicks / totalLinks).toFixed(1) : "0";

  function handleInspectSelected(event) {
    event.preventDefault();
    const targetCode = selectedCode || extractShortCode(links[0]);
    if (targetCode) {
      navigate(`/analytics/${encodeURIComponent(targetCode)}`);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#26332B] bg-[#111613] p-6 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#22C55E]">
            Click reporting
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F5F5F5]">
            Analytics overview
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Aggregate click counts recorded across your shortened links.
          </p>
        </div>

        {links.length > 0 && (
          <form onSubmit={handleInspectSelected} className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="analytics-link-selector" className="sr-only">
              Select a link to inspect individual analytics
            </label>
            <select
              id="analytics-link-selector"
              value={selectedCode || extractShortCode(links[0])}
              onChange={(e) => setSelectedCode(e.target.value)}
              className="min-h-[42px] max-w-[260px] rounded-xl border border-[#26332B] bg-[#0D110F] px-3.5 text-sm text-[#F5F5F5] focus:border-[#22C55E] focus:outline-none"
            >
              {links.map((link) => {
                const code = extractShortCode(link);
                return (
                  <option key={link._id || code} value={code}>
                    /r/{code} ({formatNumber(link.clicks)} clicks)
                  </option>
                );
              })}
            </select>
            <Button
              type="submit"
              variant="primary"
              size="md"
              trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
            >
              Inspect Link
            </Button>
          </form>
        )}
      </div>

      {linksLoading ? (
        <DashboardSkeleton />
      ) : linksError ? (
        <ErrorState
          title="Unable to load analytics data"
          message={linksError}
          onRetry={refreshLinks}
          retryLabel="Retry"
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <AnalyticsCard
              title="Total Clicks"
              value={formatNumber(totalClicks)}
              subtitle="Sum of aggregate click counters across all links"
              badge={
                <span className="rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#22C55E]">
                  Live total
                </span>
              }
            />
            <AnalyticsCard
              title="Tracked Links"
              value={formatNumber(totalLinks)}
              subtitle="Links included in this summary"
            />
            <AnalyticsCard
              title="Average Clicks / Link"
              value={averageClicks}
              subtitle="Calculated from available total clicks"
            />
          </div>

          <TopLinks links={links} onCreateLink={openCreateModal} />

          <section className="rounded-2xl border border-[#26332B] bg-[#0D110F] p-6">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#F59E0B]">
                <InfoOutlinedIcon fontSize="small" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  Analytics metrics coming soon
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-[#A1A1AA]">
                  The current backend stores a single aggregate <code className="text-[#F5F5F5]">clicks</code> integer per short link. The following dimensions are not currently exposed by the API and are intentionally omitted rather than fabricated:
                </p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {unsupportedMetrics.map((metric) => (
                    <div
                      key={metric}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#26332B] bg-[#111613] px-3.5 py-2.5 text-xs text-[#A1A1AA]"
                    >
                      <span>{metric}</span>
                      <span className="shrink-0 rounded-full border border-[#26332B] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Soon
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
