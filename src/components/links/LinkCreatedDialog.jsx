import { useState } from "react";
import toast from "react-hot-toast";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import LinkTypeChip from "./LinkTypeChip";
import { copyToClipboard, formatDisplayUrl, getShortLinkUrl, isSafeHttpUrl } from "@/lib/formatters";

export default function LinkCreatedDialog({ open, link, onClose }) {
  const [copied, setCopied] = useState(false);

  const shortUrl = getShortLinkUrl(link);
  const destination = link?.originalUrl || "";
  const canOpenShort = isSafeHttpUrl(shortUrl);

  const handleCopy = async () => {
    if (!shortUrl) return;
    const ok = await copyToClipboard(shortUrl);
    if (ok) {
      setCopied(true);
      toast.success("Short link copied to clipboard.");
      setTimeout(() => setCopied(false), 1800);
    } else {
      toast.error("Could not copy link.");
    }
  };

  const handleClose = () => {
    setCopied(false);
    onClose?.();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="link-created-dialog-title"
    >
      <DialogTitle id="link-created-dialog-title" sx={{ pb: 1 }}>
        <div className="flex items-center gap-2.5">
          <CheckCircleRoundedIcon sx={{ color: "success.main", fontSize: 26 }} />
          <span className="font-bold">Short link created</span>
        </div>
      </DialogTitle>

      <DialogContent className="flex flex-col gap-4">
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Your link is live. Copy it below to share.
        </Typography>

        <Box className="flex items-center justify-between gap-2 rounded-xl border border-amber-400/30 bg-bg-sidebar px-4 py-3">
          <Typography
            variant="body1"
            sx={{
              fontWeight: 600,
              color: "primary.light",
              fontFamily: "monospace",
              wordBreak: "break-all",
            }}
          >
            {shortUrl || "Link created (no short URL returned by server)"}
          </Typography>
          {shortUrl && (
            <IconButton
              aria-label="Copy short link"
              onClick={handleCopy}
              color={copied ? "success" : "primary"}
              sx={{ flexShrink: 0 }}
            >
              {copied ? <CheckRoundedIcon fontSize="small" /> : <ContentCopyRoundedIcon fontSize="small" />}
            </IconButton>
          )}
        </Box>

        <div className="flex flex-col gap-2 rounded-xl border border-border-default bg-bg-paper p-3.5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-text-muted">Type</span>
            <LinkTypeChip isDynamic={link?.isDynamic} isPrivate={link?.isPrivate} />
          </div>
          {destination && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-text-muted">Destination</span>
              <span className="max-w-[300px] truncate text-text-secondary" title={destination}>
                {formatDisplayUrl(destination, 44)}
              </span>
            </div>
          )}
          {link?.shortCode && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-text-muted">Short code</span>
              <code className="font-mono text-xs text-text-primary">{link.shortCode}</code>
            </div>
          )}
        </div>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1, flexWrap: "wrap", gap: 1 }}>
        {canOpenShort && (
          <Button
            variant="outlined"
            component="a"
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<OpenInNewRoundedIcon fontSize="small" />}
          >
            Open link
          </Button>
        )}
        <div className="flex-1" />
        <Button variant="outlined" onClick={handleClose}>
          Done
        </Button>
        {shortUrl && (
          <Button
            variant="contained"
            color="primary"
            startIcon={copied ? <CheckRoundedIcon fontSize="small" /> : <ContentCopyRoundedIcon fontSize="small" />}
            onClick={handleCopy}
          >
            {copied ? "Copied" : "Copy link"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
