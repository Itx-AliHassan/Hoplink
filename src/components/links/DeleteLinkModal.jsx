import { useState } from "react";
import toast from "react-hot-toast";
import ConfirmDialog from "../common/ConfirmDialog.jsx";
import useLinks from "../../hooks/useLinks.jsx";
import { buildPublicShortUrl, extractShortCode, getApiErrorMessage } from "../../lib/utils.jsx";

export default function DeleteLinkModal({ link, open, onClose }) {
  const { removeShortLink } = useLinks();
  const [deleting, setDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const shortCode = extractShortCode(link);
  const shortUrl = buildPublicShortUrl(shortCode);

  async function handleConfirmDelete() {
    if (!shortCode) return;
    setDeleting(true);
    setErrorMessage("");
    try {
      await removeShortLink(shortCode);
      toast.success("Short link permanently deleted.");
      onClose?.();
    } catch (error) {
      const msg = getApiErrorMessage(error, "Unable to delete this short link.");
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <ConfirmDialog
      open={open}
      onClose={() => {
        if (!deleting) {
          setErrorMessage("");
          onClose?.();
        }
      }}
      onConfirm={handleConfirmDelete}
      title="Delete short link permanently?"
      description="This action permanently deletes the short code and its recorded click count. Shared URLs using this short code will stop redirecting."
      confirmLabel="Delete Link"
      cancelLabel="Keep Link"
      variant="danger"
      loading={deleting}
    >
      {link && (
        <div className="rounded-xl border border-[#26332B] bg-[#0D110F] p-3.5 text-xs">
          <p className="font-mono font-semibold text-[#F5F5F5]">{shortUrl}</p>
          <p className="mt-1 truncate font-mono text-[#A1A1AA]">{link.originalUrl}</p>
        </div>
      )}
      {errorMessage && (
        <p role="alert" className="text-xs font-medium text-[#EF4444]">
          {errorMessage}
        </p>
      )}
    </ConfirmDialog>
  );
}
