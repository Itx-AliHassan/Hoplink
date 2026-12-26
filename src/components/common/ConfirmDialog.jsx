import { useState } from "react";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmColor = "error",
  requireText,
  loading = false,
  onConfirm,
  onClose,
}) {
  const [typedText, setTypedText] = useState("");
  const requiresMatch = Boolean(requireText);
  const matches = !requiresMatch || typedText === requireText;

  const handleClose = () => {
    if (loading) return;
    setTypedText("");
    onClose?.();
  };

  const handleConfirm = async () => {
    if (!matches || loading) return;
    await onConfirm?.();
    setTypedText("");
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby="confirm-dialog-title"
    >
      <DialogTitle id="confirm-dialog-title" sx={{ fontWeight: 700, pb: 1 }}>
        {title}
      </DialogTitle>
      <DialogContent>
        {description && (
          <DialogContentText sx={{ color: "text.secondary", fontSize: "0.925rem" }}>
            {description}
          </DialogContentText>
        )}
        {requiresMatch && (
          <div className="mt-4">
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1 }}>
              Type <strong className="text-text-primary">{requireText}</strong> to confirm.
            </Typography>
            <TextField
              autoFocus
              fullWidth
              size="small"
              value={typedText}
              onChange={(event) => setTypedText(event.target.value)}
              placeholder={requireText}
              disabled={loading}
              slotProps={{ htmlInput: { "aria-label": `Type ${requireText} to confirm` } }}
            />
          </div>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
        <Button variant="outlined" onClick={handleClose} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button
          variant="contained"
          color={confirmColor}
          onClick={handleConfirm}
          disabled={!matches || loading}
          startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
        >
          {loading ? "Processing…" : confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
