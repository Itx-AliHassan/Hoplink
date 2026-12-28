import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import toast from "react-hot-toast";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Typography,
} from "@mui/material";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AdsClickRoundedIcon from "@mui/icons-material/AdsClickRounded";
import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded";
import LinkTypeChip from "./LinkTypeChip";
import { getLinkInfo } from "@/components/functions/linkFunctions";
import { extractSingleLink } from "@/lib/linkStats";
import {
  copyToClipboard,
  extractErrorMessage,
  formatDate,
  formatNumber,
  getShortLinkUrl,
  isSafeHttpUrl,
} from "@/lib/formatters";

export default function LinkDetailDialog({ open, link, onClose, onEdit }) {
  const { getToken } = useAuth();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchWarning, setFetchWarning] = useState("");

  useEffect(() => {
    if (!open || !link?.shortCode) return;
    let active = true;

    async function fetchInfo() {
      setLoading(true);
      setFetchWarning("");
      try {
        const token = await getToken();
        const response = await getLinkInfo({ shortCode: link.shortCode, token });
        if (!active) return;
        const fresh = extractSingleLink(response);
        if (fresh) {
          setDetails(fresh);
        }
      } catch (err) {
        if (!active) return;
        setFetchWarning(
          extractErrorMessage(err, "Showing cached record details because live lookup failed.")
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchInfo();
    return () => {
      active = false;
    };
  }, [getToken, link?.shortCode, open]);

  const record = details ? { ...link, ...details } : link;
  const shortUrl = getShortLinkUrl(record);
  const isDynamic = record?.isDynamic === true;

  const handleCopy = async (value, label) => {
    if (!value) return;
    const ok = await copyToClipboard(value);
    if (ok) {
      toast.success(`${label} copied.`);
    } else {
      toast.error(`Could not copy ${label.toLowerCase()}.`);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="link-detail-dialog-title"
    >
      <DialogTitle id="link-detail-dialog-title" sx={{ pb: 1, pr: 6 }}>
        <div className="flex items-center gap-2">
          <span className="font-bold">Link Details</span>
          {loading && <CircularProgress size={16} color="primary" />}
        </div>
        <IconButton
          aria-label="Close details"
          onClick={onClose}
          size="small"
          sx={{ position: "absolute", right: 12, top: 14, color: "text.secondary" }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent className="flex flex-col gap-4">
        {fetchWarning && <Alert severity="warning">{fetchWarning}</Alert>}

        {/* Short Link Box */}
        <Box className="rounded-xl border border-amber-400/25 bg-bg-sidebar p-4">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <Typography variant="caption" sx={{ color: "text.muted", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Short Link
            </Typography>
            <LinkTypeChip isDynamic={record?.isDynamic} isPrivate={record?.isPrivate} />
          </div>
          <div className="flex items-center justify-between gap-2">
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                fontFamily: "monospace",
                color: "primary.light",
                wordBreak: "break-all",
              }}
            >
              {shortUrl || "—"}
            </Typography>
            {shortUrl && (
              <div className="flex shrink-0 items-center">
                <IconButton
                  size="small"
                  aria-label="Copy short link"
                  onClick={() => handleCopy(shortUrl, "Short link")}
                  sx={{ color: "text.secondary", "&:hover": { color: "primary.light" } }}
                >
                  <ContentCopyRoundedIcon fontSize="small" />
                </IconButton>
                {isSafeHttpUrl(shortUrl) && (
                  <IconButton
                    size="small"
                    aria-label="Open short link"
                    component="a"
                    href={shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: "text.secondary", "&:hover": { color: "text.primary" } }}
                  >
                    <OpenInNewRoundedIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            )}
          </div>
        </Box>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <Box className="rounded-xl border border-border-default bg-bg-paper p-3.5">
            <div className="flex items-center gap-1.5 text-text-muted">
              <AdsClickRoundedIcon sx={{ fontSize: 16 }} />
              <Typography variant="caption">Total Clicks</Typography>
            </div>
            <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.5, color: "text.primary" }}>
              {typeof record?.clicks === "number" ? formatNumber(record.clicks) : "—"}
            </Typography>
          </Box>
          <Box className="rounded-xl border border-border-default bg-bg-paper p-3.5">
            <div className="flex items-center gap-1.5 text-text-muted">
              <CalendarTodayRoundedIcon sx={{ fontSize: 15 }} />
              <Typography variant="caption">Created</Typography>
            </div>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 0.75, color: "text.primary" }}>
              {formatDate(record?.createdAt)}
            </Typography>
          </Box>
        </div>

        <Divider />

        {/* Destination & Code */}
        <div className="flex flex-col gap-3 text-sm">
          <div>
            <Typography variant="caption" sx={{ color: "text.muted", display: "block", mb: 0.5 }}>
              Destination URL
            </Typography>
            <div className="flex items-start justify-between gap-2 rounded-lg border border-border-default bg-bg-sidebar p-3">
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", wordBreak: "break-all" }}
              >
                {record?.originalUrl || "—"}
              </Typography>
              {isSafeHttpUrl(record?.originalUrl) && (
                <IconButton
                  size="small"
                  aria-label="Open destination"
                  component="a"
                  href={record.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "text.secondary", flexShrink: 0 }}
                >
                  <OpenInNewRoundedIcon fontSize="small" />
                </IconButton>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Typography variant="caption" sx={{ color: "text.muted" }}>
              Short Code
            </Typography>
            <code className="rounded border border-border-default bg-bg-sidebar px-2 py-0.5 font-mono text-xs text-text-primary">
              {record?.shortCode || "—"}
            </code>
          </div>
        </div>

        <Typography variant="caption" sx={{ color: "text.muted" }}>
          Historical time-series click charts are not provided by the backend yet; click count
          reflects the cumulative total stored on this link.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>
        {isDynamic && onEdit && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<EditRoundedIcon fontSize="small" />}
            onClick={() => {
              onClose?.();
              onEdit(record);
            }}
          >
            Edit destination
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
