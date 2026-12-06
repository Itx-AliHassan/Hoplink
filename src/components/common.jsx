import { useEffect, useRef } from "react";
import { Link } from "react-router";
import CloseRounded from "@mui/icons-material/CloseRounded";
import LinkRounded from "@mui/icons-material/LinkRounded";

export function Logo({ compact = false, light = false, className = "" }) {
  return (
    <Link
      className={`inline-flex items-center gap-2.5 rounded-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22C55E] ${className}`}
      to="/"
      aria-label="Hoplink home"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-[#171D19] text-[#22C55E]">
        <LinkRounded fontSize="small" />
      </span>
      {!compact && (
        <span className={`text-lg font-semibold tracking-[-0.04em] ${light ? "text-[#F5F5F5]" : "text-white"}`}>
          hop<span className="text-[#22C55E]">link</span>
        </span>
      )}
    </Link>
  );
}

const buttonBase = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] disabled:cursor-not-allowed disabled:opacity-55 active:scale-[0.98]";

function buttonClasses(variant, className) {
  const styles = variant === "primary"
    ? "bg-[#22C55E] !text-[#090B0A] hover:bg-[#16A34A] hover:shadow-[0_8px_24px_rgba(34,197,94,0.12)]"
    : variant === "quiet"
      ? "bg-transparent !text-[#A1A1AA] hover:bg-[#171D19] hover:!text-[#F5F5F5]"
      : "border border-[#26332B] bg-[#111613] !text-[#F5F5F5] hover:border-[#22C55E] hover:bg-[#171D19]";
  return `${buttonBase} ${styles} ${className}`;
}

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  return <button className={buttonClasses(variant, className)} type={type} {...props}>{children}</button>;
}

export function ButtonLink({ children, to, variant = "primary", className = "", ...props }) {
  return <Link className={buttonClasses(variant, className)} to={to} {...props}>{children}</Link>;
}

export function Loader({ label = "Loading", full = false }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-sm text-[#A1A1AA] ${full ? "min-h-[65vh]" : "py-8"}`} role="status">
      <span className="size-4 animate-spin rounded-full border-2 border-[#26332B] border-t-[#22C55E]" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorState({ title = "We couldn’t load this", message, onRetry, action }) {
  return (
    <section className="panel p-6 sm:p-8" role="alert">
      <span className="mb-4 grid size-10 place-items-center rounded-xl bg-[#EF4444]/10 text-[#EF4444]">!</span>
      <h2 className="text-lg font-semibold text-[#F5F5F5]">{title}</h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-[#A1A1AA]">{message}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {onRetry && <Button onClick={onRetry} variant="secondary">Try again</Button>}
        {action}
      </div>
    </section>
  );
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="px-5 py-14 text-center">
      <span className="mx-auto mb-4 grid size-11 place-items-center rounded-2xl border border-[#26332B] bg-[#0D110F] text-[#22C55E]">
        <LinkRounded fontSize="small" />
      </span>
      <h3 className="font-semibold text-[#F5F5F5]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#A1A1AA]">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Modal({ title, description, onClose, children, wide = false }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const focusable = () => [...(dialogRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) || [])];
    focusable()[0]?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby={description ? "modal-description" : undefined}
        className={`panel my-auto w-full animate-[modal-in_180ms_ease-out] p-5 sm:p-7 ${wide ? "max-w-2xl" : "max-w-lg"}`}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        <header className="mb-6 flex items-start justify-between gap-5">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.03em] text-[#F5F5F5]" id="modal-title">{title}</h2>
            {description && <p className="mt-1.5 text-sm leading-6 text-[#A1A1AA]" id="modal-description">{description}</p>}
          </div>
          <button aria-label="Close dialog" className="icon-button" onClick={onClose} type="button"><CloseRounded fontSize="small" /></button>
        </header>
        {children}
      </section>
    </div>
  );
}

export function Field({ label, error, className = "", hint, ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium text-[#D4D4D8]">{label}</span>
      <input className={`field ${error ? "border-[#EF4444] focus:border-[#EF4444]" : ""}`} {...props} />
      {error && <span className="mt-1.5 block text-xs text-[#F87171]">{error}</span>}
      {!error && hint && <span className="mt-1.5 block text-xs leading-5 text-[#64748B]">{hint}</span>}
    </label>
  );
}

export function Toggle({ label, description, checked, onChange, disabled = false }) {
  return (
    <label className={`flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#26332B] bg-[#0D110F] p-4 ${disabled ? "cursor-not-allowed opacity-60" : ""}`}>
      <span>
        <span className="block text-sm font-medium text-[#F5F5F5]">{label}</span>
        {description && <span className="mt-1 block text-xs leading-5 text-[#A1A1AA]">{description}</span>}
      </span>
      <input
        aria-label={label}
        checked={checked}
        className="toggle"
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
    </label>
  );
}
