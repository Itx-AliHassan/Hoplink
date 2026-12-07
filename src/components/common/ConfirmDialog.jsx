import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import Modal from "./Modal.jsx";
import Button from "./Button.jsx";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Confirm action",
  description = "This action cannot be undone.",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "danger",
  loading = false,
  children,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      closeDisabled={loading}
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3.5 rounded-xl border border-[#26332B] bg-[#111613] p-4">
          <span
            className={
              variant === "danger"
                ? "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EF4444]/15 text-[#EF4444]"
                : "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#F59E0B]"
            }
          >
            <WarningAmberRoundedIcon fontSize="small" />
          </span>
          <p className="text-sm leading-6 text-[#A1A1AA]">{description}</p>
        </div>

        {children}

        <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            size="md"
            disabled={loading}
            onClick={onClose}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant === "danger" ? "danger" : "primary"}
            size="md"
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
