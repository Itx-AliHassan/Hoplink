import { useState } from "react";
import { Link } from "react-router";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import toast from "react-hot-toast";
import EmptyState from "../common/EmptyState.jsx";
import Button from "../common/Button.jsx";
import {
  buildPublicShortUrl,
  copyToClipboard,
  extractShortCode,
  formatDate,
  formatNumber,
} from "../../lib/utils.jsx";

export default function RecentLinks({ links = [], onCreateLink }) {
  const [copiedCode, setCopiedCode] = useState("");

  async function handleCopy(shortCode) {
    const shortUrl = buildPublicShortUrl(shortCode);
    try {
      await copyToClipboard(shortUrl);
      setCopiedCode(shortCode);
      toast.success("Short link copied");
      window.setTimeout(() => setCopiedCode(""), 1600);
    } catch {
      toast.error("Failed to copy link");
    }
  }

  if (!links.length) {
    return (
      <EmptyState
        title="No short links created yet"
        description="Create your first dynamic or static short link to start routing traffic and tracking total clicks."
        actionLabel="Create your first link"
        onAction={onCreateLink}
      />
    );
  }

  const recent = [...links]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 6);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#26332B] bg-[#111613]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26332B] bg-[#0D110F] px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-[#F5F5F5]">Recent links</h2>
          <p className="text-xs text-[#A1A1AA]">
            Showing your latest {recent.length} of {links.length} shortened addresses
          </p>
        </div>
        <Button
          to="/links"
          variant="ghost"
          size="sm"
          trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />}
        >
          View all links
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#26332B] text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
              <th className="px-5 py-3">Short address</th>
              <th className="px-5 py-3">Destination</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3 text-right">Clicks</th>
              <th className="px-5 py-3">Created</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#26332B] text-sm">
            {recent.map((link) => {
              const code = extractShortCode(link);
              const shortUrl = buildPublicShortUrl(code);
              const isCopied = copiedCode === code;

              return (
                <tr key={link._id || code} className="transition-colors hover:bg-[#171D19]/70">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/r/${code}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#22C55E] hover:underline"
                      >
                        <span>/r/{code}</span>
                        <OpenInNewRoundedIcon sx={{ fontSize: 13 }} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleCopy(code)}
                        aria-label={`Copy ${shortUrl}`}
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#26332B] bg-[#0D110F] text-[#A1A1AA] hover:border-[#22C55E]/50 hover:text-[#F5F5F5]"
                      >
                        {isCopied ? (
                          <CheckRoundedIcon sx={{ fontSize: 14 }} className="text-[#22C55E]" />
                        ) : (
                          <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />
                        )}
                      </button>
                    </div>
                  </td>

                  <td className="max-w-[260px] px-5 py-3.5">
                    <p className="truncate font-mono text-xs text-[#F5F5F5]" title={link.originalUrl}>
                      {link.originalUrl}
                    </p>
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={
                          link.isDynamic
                            ? "rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-2 py-0.5 text-[11px] font-medium text-[#22C55E]"
                            : "rounded-full border border-[#26332B] bg-[#0D110F] px-2 py-0.5 text-[11px] font-medium text-[#A1A1AA]"
                        }
                      >
                        {link.isDynamic ? "Dynamic" : "Static"}
                      </span>
                      {link.isPrivate && (
                        <span className="rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2 py-0.5 text-[11px] font-medium text-[#F59E0B]">
                          Private
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-[#F5F5F5]">
                    {formatNumber(link.clicks)}
                  </td>

                  <td className="px-5 py-3.5 text-xs text-[#A1A1AA]">
                    {formatDate(link.createdAt)}
                  </td>

                  <td className="px-5 py-3.5 text-right">
                    <Link
                      to={`/analytics/${code}`}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-[#26332B] bg-[#0D110F] px-2.5 text-xs font-medium text-[#A1A1AA] transition hover:border-[#22C55E]/50 hover:text-[#F5F5F5]"
                    >
                      <InsightsRoundedIcon sx={{ fontSize: 14 }} />
                      <span>Details</span>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
