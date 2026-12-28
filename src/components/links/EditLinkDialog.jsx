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
import LinkTypeChip from "./LinkTypeChip";
import { updateLinkSchema } from "@/lib/schema";
import { extractErrorMessage, getShortLinkUrl } from "@/lib/formatters";

export default function EditLinkDialog({ open, link, onClose, onSave }) {
  const [url, setUrl] = useState(link?.originalUrl || "");
  const [isPrivate, setIsPrivate] = useState(Boolean(link?.isPrivate));
  const [urlError, setUrlError] = useState("");
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const isDynamic = link?.isDynamic === true;
  const shortUrl = getShortLinkUrl(link);

  const handleClose = () => {
    if (saving) return;
    onClose?.();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving || !isDynamic || !link?.shortCode) return;

    setUrlError("");
    setFormError("");

    const parsed = updateLinkSchema.safeParse({
      shortCode: String(link.shortCode),
      url,
      isDynamic: true,
      isPrivate,
    });

    if (!parsed.success) {
      setUrlError(parsed.error.issues[0]?.message || "Enter a valid URL.");
      return;
    }

    setSaving(true);
    try {
      await onSave?.(parsed.data);
      onClose?.();
    } catch (err) {
      setFormError(extractErrorMessage(err, "Could not update destination URL."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="edit-link-dialog-title"
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="edit-link-dialog-title" sx={{ fontWeight: 700, pb: 1 }}>
          Edit Dynamic Link
        </DialogTitle>

        <DialogContent className="flex flex-col gap-4">
          {shortUrl && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-default bg-bg-sidebar px-3.5 py-2.5">
              <code className="truncate font-mono text-xs text-amber-300">{shortUrl}</code>
              <LinkTypeChip isDynamic={link?.isDynamic} isPrivate={isPrivate} />
            </div>
          )}

          {!isDynamic ? (
            <Alert severity="warning">
              Static links cannot change their destination URL. Only dynamic links are editable.
            </Alert>
          ) : (
            <>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Update the destination URL below. Your short link will remain unchanged.
              </Typography>

              {formError && <Alert severity="error">{formError}</Alert>}

              <TextField
                autoFocus
                fullWidth
                label="New destination URL"
                placeholder="https://example.com/updated-page"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  if (urlError) setUrlError("");
                }}
                error={Boolean(urlError)}
                helperText={urlError}
                disabled={saving}
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={isPrivate}
                    onChange={(event) => setIsPrivate(event.target.checked)}
                    disabled={saving}
                  />
                }
                label={<span className="text-sm text-text-secondary">Private link</span>}
              />
            </>
          )}
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
          <Button variant="outlined" onClick={handleClose} disabled={saving}>
            Cancel
          </Button>
          {isDynamic && (
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={saving}
              startIcon={saving ? <CircularProgress size={16} color="inherit" /> : null}
            >
              {saving ? "Saving…" : "Save changes"}
            </Button>
          )}
        </DialogActions>
      </form>
    </Dialog>
  );
}
