import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LinkTypeChip from "./LinkTypeChip";
import {
  formatDate,
  formatDisplayUrl,
  formatNumber,
  getShortLinkUrl,
  isSafeHttpUrl,
} from "@/lib/formatters";

export default function LinkCard({ link, onCopy, onViewDetails, onEdit, onDelete }) {
  const shortUrl = getShortLinkUrl(link);
  const isDynamic = link?.isDynamic === true;

  return (
    <Box className="hl-surface-card flex flex-col justify-between gap-4 p-4 transition-colors hover:border-border-hover sm:p-5">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10 text-amber-300">
              <LinkRoundedIcon sx={{ fontSize: 18 }} />
            </span>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 700,
                fontFamily: "monospace",
                color: "primary.light",
              }}
              noWrap
              title={shortUrl}
            >
              {formatDisplayUrl(shortUrl || `/r/${link.shortCode}`, 28)}
            </Typography>
          </div>

          <div className="flex shrink-0 items-center">
            <Tooltip title="Copy short link">
              <IconButton
                size="small"
                aria-label="Copy short link"
                onClick={() => onCopy?.(link)}
                sx={{ color: "text.secondary", "&:hover": { color: "primary.light" } }}
              >
                <ContentCopyRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            {isSafeHttpUrl(link?.originalUrl) && (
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
        </div>

        <Typography
          variant="caption"
          sx={{ display: "block", color: "text.secondary", mt: 1.5 }}
          noWrap
          title={link?.originalUrl}
        >
          {formatDisplayUrl(link?.originalUrl, 48)}
        </Typography>

        <div className="mt-3">
          <LinkTypeChip isDynamic={link?.isDynamic} isPrivate={link?.isPrivate} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-border-default pt-3">
        <Typography variant="caption" sx={{ color: "text.muted" }}>
          <strong className="text-text-primary">
            {typeof link?.clicks === "number" ? formatNumber(link.clicks) : "—"}
          </strong>{" "}
          clicks · {formatDate(link?.createdAt)}
        </Typography>

        <div className="flex items-center gap-0.5">
          <Tooltip title="Link details">
            <IconButton
              size="small"
              aria-label="View link details"
              onClick={() => onViewDetails?.(link)}
              sx={{ color: "text.secondary", "&:hover": { color: "text.primary" } }}
            >
              <InfoOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {isDynamic && (
            <Tooltip title="Edit destination">
              <IconButton
                size="small"
                aria-label="Edit destination"
                onClick={() => onEdit?.(link)}
                sx={{ color: "text.secondary", "&:hover": { color: "primary.light" } }}
              >
                <EditRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          <Tooltip title="Delete link">
            <IconButton
              size="small"
              aria-label="Delete link"
              onClick={() => onDelete?.(link)}
              sx={{ color: "text.secondary", "&:hover": { color: "error.light" } }}
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </div>
      </div>
    </Box>
  );
}
