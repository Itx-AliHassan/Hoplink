import { Link } from "react-router";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import EmptyState from "../common/EmptyState.jsx";
import { extractShortCode, formatNumber } from "../../lib/utils.jsx";

export default function TopLinks({ links = [], onCreateLink }) {
  if (!links.length) {
    return (
      <EmptyState
        title="No link performance data yet"
        description="Create short links and share them to start recording aggregate click totals."
        actionLabel="Create Link"
        onAction={onCreateLink}
      />
    );
  }

  const ranked = [...links]
    .sort((a, b) => Number(b.clicks || 0) - Number(a.clicks || 0))
    .slice(0, 8);

  const maxClicks = Math.max(1, ...ranked.map((item) => Number(item.clicks || 0)));

  return (
    <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26332B] pb-4">
        <div>
          <h2 className="text-base font-semibold text-[#F5F5F5]">
            Top-performing links
          </h2>
          <p className="text-xs text-[#A1A1AA]">
            Ranked strictly by recorded aggregate click count
          </p>
        </div>
        <span className="rounded-full border border-[#26332B] bg-[#0D110F] px-2.5 py-1 text-[11px] font-medium text-[#A1A1AA]">
          Top {ranked.length}
        </span>
      </div>

      <ul className="mt-5 space-y-4">
        {ranked.map((link, index) => {
          const code = extractShortCode(link);
          const clicks = Number(link.clicks || 0);
          const pct = clicks > 0 ? Math.max(4, Math.round((clicks / maxClicks) * 100)) : 0;

          return (
            <li key={link._id || code} className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#A1A1AA]">
                      #{index + 1}
                    </span>
                    <Link
                      to={`/analytics/${code}`}
                      className="inline-flex items-center gap-1 font-mono text-sm font-semibold text-[#22C55E] hover:underline"
                    >
                      <span>/r/{code}</span>
                      <ArrowForwardRoundedIcon sx={{ fontSize: 13 }} />
                    </Link>
                  </div>
                  <p className="mt-0.5 truncate font-mono text-xs text-[#A1A1AA]">
                    {link.originalUrl}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold tabular-nums text-[#F5F5F5]">
                    {formatNumber(clicks)}
                  </p>
                  <p className="text-[11px] text-[#A1A1AA]">clicks</p>
                </div>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0D110F]">
                <div
                  className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
