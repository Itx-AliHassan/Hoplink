import { Link } from "react-router";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import LinkActions from "./LinkActions.jsx";
import { extractShortCode, formatDate, formatNumber } from "../../lib/utils.jsx";

export default function LinkRow({ link, onEdit, onDelete }) {
  const code = extractShortCode(link);

  return (
    <tr className="transition-colors hover:bg-[#171D19]/70">
      <td className="px-5 py-4">
        <div className="flex flex-col">
          <Link
            to={`/r/${code}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-semibold text-[#22C55E] hover:underline"
          >
            <span>/r/{code}</span>
            <OpenInNewRoundedIcon sx={{ fontSize: 13 }} />
          </Link>
          <span className="mt-0.5 font-mono text-[11px] text-[#A1A1AA]">
            code: {code}
          </span>
        </div>
      </td>

      <td className="max-w-[300px] px-5 py-4">
        <a
          href={link.originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={link.originalUrl}
          className="block truncate font-mono text-xs text-[#F5F5F5] hover:text-[#22C55E]"
        >
          {link.originalUrl}
        </a>
      </td>

      <td className="px-5 py-4 text-right font-semibold tabular-nums text-[#F5F5F5]">
        {formatNumber(link.clicks)}
      </td>

      <td className="px-5 py-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={
              link.isDynamic
                ? "rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#22C55E]"
                : "rounded-full border border-[#26332B] bg-[#0D110F] px-2.5 py-0.5 text-[11px] font-medium text-[#A1A1AA]"
            }
          >
            {link.isDynamic ? "Dynamic" : "Static"}
          </span>
          {link.isPrivate && (
            <span className="rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#F59E0B]">
              Private
            </span>
          )}
        </div>
      </td>

      <td className="px-5 py-4 text-xs text-[#A1A1AA]">
        {formatDate(link.createdAt)}
      </td>

      <td className="px-5 py-4 text-right">
        <LinkActions link={link} onEdit={onEdit} onDelete={onDelete} />
      </td>
    </tr>
  );
}
