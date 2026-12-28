import { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { createLinkSchema } from "@/lib/schema";
import { extractErrorMessage } from "@/lib/formatters";

export default function CreateLinkDialog({ open, onClose, onCreate }) {
  const [url, setUrl] = useState("");
  const [isDynamic, setIsDynamic] = useState(true);
  const [isPrivate, setIsPrivate] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const reset = () => {
    setUrl("");
    setIsDynamic(true);
    setIsPrivate(false);
    setUrlError("");
    setFormError("");
  };

  const handleClose = () => {
    if (submitting) return;
    reset();
    onClose?.();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setUrlError("");
    setFormError("");

    const parsed = createLinkSchema.safeParse({ url, isDynamic, isPrivate });
    if (!parsed.success) {
      setUrlError(parsed.error.issues[0]?.message || "Enter a valid URL.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await onCreate?.(parsed.data);
      reset();
      onClose?.();
      return created;
    } catch (err) {
      setFormError(extractErrorMessage(err, "Could not create short link."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="create-link-dialog-title"
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="create-link-dialog-title" sx={{ fontWeight: 700, pb: 1 }}>
          Create Short Link
        </DialogTitle>

        <DialogContent className="flex flex-col gap-4">
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Short codes are generated automatically by HopLink. Choose whether this link can be
            updated later.
          </Typography>

          {formError && <Alert severity="error">{formError}</Alert>}

          <TextField
            autoFocus
            fullWidth
            label="Destination URL"
            placeholder="https://example.com/your-page"
            value={url}
            onChange={(event) => {
              setUrl(event.target.value);
              if (urlError) setUrlError("");
            }}
            error={Boolean(urlError)}
            helperText={urlError || "Include http:// or https://"}
            disabled={submitting}
          />

          <div className="flex flex-col gap-2 rounded-xl border border-border-default bg-bg-sidebar p-3.5">
            <FormControlLabel
              control={
                <Switch
                  checked={isDynamic}
                  onChange={(event) => setIsDynamic(event.target.checked)}
                  disabled={submitting}
                />
              }
              label={
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-text-primary">Dynamic link</span>
                  <span className="text-xs text-text-muted">
                    {isDynamic
                      ? "Destination URL can be changed later without breaking the short link."
                      : "Static link — destination URL will be permanently locked."}
                  </span>
                </div>
              }
              sx={{ alignItems: "flex-start", m: 0 }}
            />

            <FormControlLabel
              control={
                <Switch
                  checked={isPrivate}
                  onChange={(event) => setIsPrivate(event.target.checked)}
                  disabled={submitting}
                />
              }
              label={
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-text-primary">Private link</span>
                  <span className="text-xs text-text-muted">
                    Apply backend privacy rules for this link.
                  </span>
                </div>
              }
              sx={{ alignItems: "flex-start", m: 0 }}
            />
          </div>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
          <Button variant="outlined" onClick={handleClose} disabled={submitting}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={submitting}
            startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {submitting ? "Creating…" : "Create link"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
