import { useEffect, useId, useRef } from "react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { animate } from "animejs";
import { cn, prefersReducedMotion } from "../../lib/utils.jsx";

export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  size = "md",
  closeDisabled = false,
}) {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (panelRef.current && !prefersReducedMotion()) {
      animate(panelRef.current, {
        opacity: [0, 1],
        scale: [0.97, 1],
        translateY: [8, 0],
        duration: 220,
        ease: "outCubic",
      });
    }

    const focusTimer = window.setTimeout(() => {
      if (!panelRef.current) return;
      const focusable = panelRef.current.querySelector(
        'input:not([disabled]), button:not([disabled]), [href], select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable) {
        focusable.focus();
      } else {
        panelRef.current.focus();
      }
    }, 10);

    function handleKeyDown(event) {
      if (event.key === "Escape" && !closeDisabled) {
        event.preventDefault();
        onClose?.();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose, closeDisabled]);

  if (!open) return null;

  const sizeMap = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
    >
      <div
        className="fixed inset-0 bg-[#090B0A]/80 backdrop-blur-[2px]"
        aria-hidden="true"
        onClick={() => {
          if (!closeDisabled) onClose?.();
        }}
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          "relative z-10 w-full rounded-2xl border border-[#26332B] bg-[#171D19] p-6 shadow-2xl focus:outline-none",
          sizeMap[size] || sizeMap.md
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#26332B] pb-4">
          <div>
            {title && (
              <h2 id={titleId} className="text-lg font-semibold tracking-tight text-[#F5F5F5]">
                {title}
              </h2>
            )}
            {description && (
              <p id={descId} className="mt-1 text-sm text-[#A1A1AA]">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            aria-label="Close modal"
            disabled={closeDisabled}
            onClick={() => onClose?.()}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-transparent text-[#A1A1AA] transition hover:border-[#26332B] hover:bg-[#111613] hover:text-[#F5F5F5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CloseRoundedIcon fontSize="small" />
          </button>
        </div>

        <div className="pt-5">{children}</div>
      </div>
    </div>
  );
}
