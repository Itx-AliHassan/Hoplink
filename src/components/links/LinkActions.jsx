import { useState } from "react";
import { Link } from "react-router";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import toast from "react-hot-toast";
import { buildPublicShortUrl, copyToClipboard, extractShortCode } from "../../lib/utils.jsx";

export default function LinkActions({ link, onEdit, onDelete }) {
  const [copied, setCopied] = useState(false);
  const code = extractShortCode(link);
  const shortUrl = buildPublicShortUrl(code);

  async function handleCopy() {
    try {
      await copyToClipboard(shortUrl);
      setCopied(true);
      toast.success("Short link copied");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Failed to copy short link");
    }
  }

  return (
    <div className="flex items-center justify-end gap-1.5">
      <button
        type="button"
        onClick={handleCopy}
        title="Copy short URL"
        aria-label={`Copy short URL for ${code}`}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#26332B] bg-[#0D110F] text-[#A1A1AA] transition hover:border-[#22C55E]/50 hover:text-[#F5F5F5]"
      >
        {copied ? (
          <CheckRoundedIcon sx={{ fontSize: 16 }} className="text-[#22C55E]" />
        ) : (
          <ContentCopyRoundedIcon sx={{ fontSize: 16 }} />
        )}
      </button>

      <Link
        to={`/analytics/${code}`}
        title="View link analytics"
        aria-label={`View analytics for ${code}`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26332B] bg-[#0D110F] text-[#A1A1AA] transition hover:border-[#22C55E]/50 hover:text-[#22C55E]"
      >
        <InsightsRoundedIcon sx={{ fontSize: 16 }} />
      </Link>

      <button
        type="button"
        onClick={() => onEdit?.(link)}
        title="Edit destination"
        aria-label={`Edit ${code}`}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#26332B] bg-[#0D110F] text-[#A1A1AA] transition hover:border-[#22C55E]/50 hover:text-[#F5F5F5]"
      >
        <EditOutlinedIcon sx={{ fontSize: 16 }} />
      </button>

      <button
        type="button"
        onClick={() => onDelete?.(link)}
        title="Delete link"
        aria-label={`Delete ${code}`}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#26332B] bg-[#0D110F] text-[#A1A1AA] transition hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 hover:text-[#EF4444]"
      >
        <DeleteOutlineRoundedIcon sx={{ fontSize: 16 }} />
      </button>
    </div>
  );
}
