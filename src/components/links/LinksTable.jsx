import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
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

export default function LinksTable({ links, onCopy, onViewDetails, onEdit, onDelete }) {
  return (
    <TableContainer className="hl-surface-card overflow-x-auto">
      <Table aria-label="Links table" sx={{ minWidth: 720 }}>
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Destination</TableCell>
            <TableCell>Type</TableCell>
            <TableCell align="right">Clicks</TableCell>
            <TableCell>Created</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {links.map((link, index) => {
            const shortUrl = getShortLinkUrl(link);
            const isDynamic = link?.isDynamic === true;
            const key = link.shortCode || shortUrl || index;

            return (
              <TableRow key={key} hover>
                <TableCell>
                  <button
                    type="button"
                    onClick={() => onViewDetails?.(link)}
                    className="cursor-pointer font-mono text-xs font-semibold text-amber-300 hover:underline"
                    title={shortUrl}
                  >
                    {formatDisplayUrl(shortUrl || `/r/${link.shortCode}`, 30)}
                  </button>
                </TableCell>
                <TableCell>
                  <span
                    className="block max-w-[240px] truncate text-sm text-text-secondary"
                    title={link?.originalUrl}
                  >
                    {formatDisplayUrl(link?.originalUrl, 40)}
                  </span>
                </TableCell>
                <TableCell>
                  <LinkTypeChip isDynamic={link?.isDynamic} isPrivate={link?.isPrivate} />
                </TableCell>
                <TableCell align="right">
                  <span className="font-semibold text-text-primary">
                    {typeof link?.clicks === "number" ? formatNumber(link.clicks) : "—"}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="whitespace-nowrap text-xs text-text-muted">
                    {formatDate(link?.createdAt)}
                  </span>
                </TableCell>
                <TableCell align="right">
                  <div className="inline-flex items-center gap-0.5">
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
                    <Tooltip title="Details">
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
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
