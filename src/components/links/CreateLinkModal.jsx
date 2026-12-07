import { useState } from "react";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import toast from "react-hot-toast";
import Modal from "../common/Modal.jsx";
import Input, { ToggleSwitch } from "../common/Input.jsx";
import Button from "../common/Button.jsx";
import useLinks from "../../hooks/useLinks.jsx";
import { createLinkSchema } from "../../lib/schema.js";
import {
  buildPublicShortUrl,
  copyToClipboard,
  extractShortCode,
  getApiErrorMessage,
  getZodFieldErrors,
} from "../../lib/utils.jsx";

function readPendingUrl() {
  try {
    const pending = window.sessionStorage.getItem("hoplink_pending_url");
    if (pending) {
      window.sessionStorage.removeItem("hoplink_pending_url");
      return pending;
    }
  } catch {
    // Ignore storage access errors
  }
  return "";
}

function CreateLinkModalBody({ onClose, submitting, setSubmitting }) {
  const { createShortLink } = useLinks();

  const [url, setUrl] = useState(() => readPendingUrl());
  const [isDynamic, setIsDynamic] = useState(true);
  const [isPrivate, setIsPrivate] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [createdLink, setCreatedLink] = useState(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFieldErrors({});
    setSubmitError("");

    const parsed = createLinkSchema.safeParse({ url, isDynamic, isPrivate });
    if (!parsed.success) {
      setFieldErrors(getZodFieldErrors(parsed.error));
      return;
    }

    setSubmitting(true);
    try {
      const result = await createShortLink(parsed.data);
      setCreatedLink(result.link);
      toast.success("Short link created successfully.");
    } catch (error) {
      const message = getApiErrorMessage(error, "Unable to create short link.");
      setSubmitError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  const createdCode = extractShortCode(createdLink);
  const generatedShortUrl = createdCode
    ? buildPublicShortUrl(createdCode)
    : createdLink?.shortLink || "";

  async function handleCopy() {
    if (!generatedShortUrl) return;
    try {
      await copyToClipboard(generatedShortUrl);
      setCopied(true);
      toast.success("Short URL copied to clipboard");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Failed to copy short URL");
    }
  }

  if (createdLink) {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-[#22C55E]/45 bg-[#111613] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#22C55E]">
            Generated Short URL
          </p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="truncate font-mono text-sm font-semibold text-[#F5F5F5]">
              {generatedShortUrl}
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={handleCopy}
              icon={
                copied ? (
                  <CheckRoundedIcon sx={{ fontSize: 15 }} />
                ) : (
                  <ContentCopyRoundedIcon sx={{ fontSize: 15 }} />
                )
              }
            >
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
          <p className="mt-3 truncate text-xs text-[#A1A1AA]">
            Destination: <span className="font-mono">{createdLink.originalUrl || url}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            to={`/r/${createdCode}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="sm"
            trailingIcon={<OpenInNewRoundedIcon sx={{ fontSize: 15 }} />}
          >
            Test Redirect
          </Button>

          <div className="flex items-center gap-2.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCreatedLink(null);
                setUrl("");
                setCopied(false);
              }}
            >
              Create Another
            </Button>
            <Button variant="primary" size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input
        label="Destination URL"
        type="url"
        required
        placeholder="https://example.com/launch-page"
        value={url}
        onChange={(e) => {
          setUrl(e.target.value);
          if (fieldErrors.url) setFieldErrors((prev) => ({ ...prev, url: "" }));
        }}
        error={fieldErrors.url}
        helperText="Only HTTP and HTTPS destinations are permitted."
        disabled={submitting}
      />

      <ToggleSwitch
        label="Dynamic link"
        description="Allow changing the destination URL later while keeping the exact same short code."
        checked={isDynamic}
        onChange={setIsDynamic}
        disabled={submitting}
        badge={
          <span className="rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#22C55E]">
            Recommended
          </span>
        }
      />

      <ToggleSwitch
        label="Private link flag"
        description="Marks this link as private in your ledger. Note: the current backend redirect endpoint does not restrict public access by this flag."
        checked={isPrivate}
        onChange={setIsPrivate}
        disabled={submitting}
      />

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 px-4 py-3 text-xs font-medium text-[#EF4444]"
        >
          {submitError}
        </div>
      )}

      <div className="flex flex-col-reverse gap-2.5 border-t border-[#26332B] pt-4 sm:flex-row sm:justify-end">
        <Button
          variant="secondary"
          size="md"
          onClick={onClose}
          disabled={submitting}
        >
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="md" loading={submitting}>
          Create Link
        </Button>
      </div>
    </form>
  );
}

export default function CreateLinkModal({ open, onClose }) {
  const [submitting, setSubmitting] = useState(false);

  return (
    <Modal
      open={open}
      onClose={() => {
        if (!submitting) onClose?.();
      }}
      title="Create new short link"
      description="Enter a valid HTTP or HTTPS destination URL. Short codes are generated automatically."
      closeDisabled={submitting}
    >
      {open && (
        <CreateLinkModalBody
          key="create-link-open"
          onClose={onClose}
          submitting={submitting}
          setSubmitting={setSubmitting}
        />
      )}
    </Modal>
  );
}
