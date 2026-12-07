import { useEffect } from "react";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import AdsClickRoundedIcon from "@mui/icons-material/AdsClickRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import StatCard from "../../components/dashboard/StatCard.jsx";
import RecentLinks from "../../components/dashboard/RecentLinks.jsx";
import Button from "../../components/common/Button.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import { DashboardSkeleton } from "../../components/common/Loader.jsx";
import useLinks from "../../hooks/useLinks.jsx";
import useUserProfile from "../../hooks/useUser.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";
import { formatNumber } from "../../lib/utils.jsx";

export default function DashboardPage() {
  usePageMetadata("Dashboard", "Overview of your Hoplink short links and total recorded clicks.");

  const { backendUser, clerkUser } = useUserProfile();
  const { links, linksLoading, linksError, refreshLinks, openCreateModal } = useLinks();

  useEffect(() => {
    refreshLinks();
  }, [refreshLinks]);

  const totalLinks = links.length;
  const totalClicks = links.reduce((sum, item) => sum + Number(item.clicks || 0), 0);
  const dynamicCount = links.filter((item) => Boolean(item.isDynamic)).length;

  const displayName =
    backendUser?.firstName ||
    clerkUser?.firstName ||
    "there";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#26332B] bg-[#111613] p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#22C55E]">
            Workspace overview
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F5F5F5]">
            Welcome back, {displayName}
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Manage your shortened URLs, reroute dynamic destinations, and review recorded click totals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={openCreateModal}
            icon={<AddRoundedIcon sx={{ fontSize: 18 }} />}
          >
            Quick Create Link
          </Button>
          <Button
            to="/analytics"
            variant="secondary"
            size="md"
            icon={<InsightsRoundedIcon sx={{ fontSize: 17 }} />}
          >
            Analytics
          </Button>
        </div>
      </div>

      {linksLoading ? (
        <DashboardSkeleton />
      ) : linksError ? (
        <ErrorState
          title="Could not load dashboard links"
          message={linksError}
          onRetry={refreshLinks}
          retryLabel="Retry fetch"
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              label="Total Links"
              value={formatNumber(totalLinks)}
              helper="Short addresses returned by /api/link/my-links"
              icon={<LinkRoundedIcon fontSize="small" />}
            />
            <StatCard
              label="Total Clicks"
              value={formatNumber(totalClicks)}
              helper="Aggregate clicks summed across your links"
              icon={<AdsClickRoundedIcon fontSize="small" />}
              accent
            />
            <StatCard
              label="Dynamic Links"
              value={formatNumber(dynamicCount)}
              helper="Links flagged as dynamic for destination updates"
              icon={<BoltRoundedIcon fontSize="small" />}
            />
          </div>

          <RecentLinks links={links} onCreateLink={openCreateModal} />

          <div className="flex items-start gap-3.5 rounded-2xl border border-[#26332B] bg-[#0D110F] p-5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#26332B] bg-[#111613] text-[#A1A1AA]">
              <InfoOutlinedIcon fontSize="small" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[#F5F5F5]">
                Aggregate click telemetry only
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
                The current Express backend stores an aggregate <code className="text-[#F5F5F5]">clicks</code> count per link and does not expose historical daily series, device breakdowns, or visitor records. No placeholder charts are shown here.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
