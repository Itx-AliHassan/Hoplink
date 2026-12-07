import { useState } from "react";
import toast from "react-hot-toast";
import Modal from "../common/Modal.jsx";
import Input, { ToggleSwitch } from "../common/Input.jsx";
import Button from "../common/Button.jsx";
import useLinks from "../../hooks/useLinks.jsx";
import { updateLinkSchema } from "../../lib/schema.js";
import {
  buildPublicShortUrl,
  extractShortCode,
  getApiErrorMessage,
  getZodFieldErrors,
} from "../../lib/utils.jsx";

function EditLinkForm({ link, onClose, submitting, setSubmitting }) {
  const { updateShortLink } = useLinks();

  const [url, setUrl] = useState(link.originalUrl || "");
  const [isDynamic, setIsDynamic] = useState(Boolean(link.isDynamic));
  const [isPrivate, setIsPrivate] = useState(Boolean(link.isPrivate));
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const shortCode = extractShortCode(link);
  const shortUrl = buildPublicShortUrl(shortCode);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!link || !shortCode) return;

    setFieldErrors({});
    setSubmitError("");

    const payload = {};
    if (url.trim() !== (link.originalUrl || "").trim()) {
      payload.url = url.trim();
    }
    if (Boolean(isDynamic) !== Boolean(link.isDynamic)) {
      payload.isDynamic = Boolean(isDynamic);
    }
    if (Boolean(isPrivate) !== Boolean(link.isPrivate)) {
      payload.isPrivate = Boolean(isPrivate);
    }

    const parsed = updateLinkSchema.safeParse(payload);
    if (!parsed.success) {
      const errors = getZodFieldErrors(parsed.error);
      setFieldErrors(errors);
      if (errors._form) setSubmitError(errors._form);
      return;
    }

    setSubmitting(true);
    try {
      await updateShortLink(shortCode, parsed.data);
      toast.success("Link destination updated. Short URL preserved.");
      onClose?.();
    } catch (error) {
      const message = getApiErrorMessage(
        error,
        "Unable to update this link. Check backend validation or ownership rules."
      );
      setSubmitError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="rounded-xl border border-[#26332B] bg-[#0D110F] p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
          Fixed Short URL (read-only)
        </p>
        <p className="mt-1 truncate font-mono text-sm font-medium text-[#22C55E]">
          {shortUrl || `/r/${shortCode}`}
        </p>
      </div>

      {!link?.isDynamic && (
        <div className="rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-4 py-3 text-xs leading-5 text-[#F59E0B]">
          This link is currently marked static. You can enable the Dynamic toggle below if the backend permits updating it.
        </div>
      )}

      <Input
        label="New destination URL"
        type="url"
        required
        value={url}
        onChange={(e) => {
          setUrl(e.target.value);
          if (fieldErrors.url) setFieldErrors((prev) => ({ ...prev, url: "" }));
        }}
        error={fieldErrors.url}
        placeholder="https://example.com/updated-destination"
        disabled={submitting}
      />

      <ToggleSwitch
        label="Dynamic link"
        description="Keep the short code constant while rerouting future destinations."
        checked={isDynamic}
        onChange={setIsDynamic}
        disabled={submitting}
      />

      <ToggleSwitch
        label="Private link flag"
        description="Stored boolean metadata flag on the link record."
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
          Save Changes
        </Button>
      </div>
    </form>
  );
}

export default function EditLinkModal({ link, open, onClose }) {
  const [submitting, setSubmitting] = useState(false);

  return (
    <Modal
      open={open}
      onClose={() => {
        if (!submitting) onClose?.();
      }}
      title="Edit short link"
      description="Update destination or flags while keeping the short URL unchanged."
      closeDisabled={submitting}
    >
      {open && link && (
        <EditLinkForm
          key={link._id || extractShortCode(link)}
          link={link}
          onClose={onClose}
          submitting={submitting}
          setSubmitting={setSubmitting}
        />
      )}
    </Modal>
  );
}
