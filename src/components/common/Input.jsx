import { forwardRef, useId } from "react";
import { cn } from "../../lib/utils.jsx";

const Input = forwardRef(function Input(
  {
    label,
    helperText,
    error,
    id,
    prefix,
    suffix,
    className = "",
    inputClassName = "",
    required = false,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const describedBy = [
    error ? errorId : null,
    helperText ? helperId : null,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 flex items-center gap-1 text-sm font-medium text-[#F5F5F5]"
        >
          <span>{label}</span>
          {required && <span className="text-[#22C55E]" aria-hidden="true">*</span>}
        </label>
      )}

      <div
        className={cn(
          "flex min-h-[44px] items-center rounded-xl border bg-[#0D110F] transition-colors duration-200 focus-within:border-[#22C55E]",
          error ? "border-[#EF4444]" : "border-[#26332B]"
        )}
      >
        {prefix && (
          <span className="pl-3.5 text-sm text-[#A1A1AA] select-none">{prefix}</span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          required={required}
          className={cn(
            "w-full bg-transparent px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60",
            inputClassName
          )}
          {...props}
        />
        {suffix && <span className="pr-2.5 flex items-center">{suffix}</span>}
      </div>

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-[#EF4444]">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p id={helperId} className="mt-1.5 text-xs text-[#A1A1AA]">
          {helperText}
        </p>
      )}
    </div>
  );
});

export function ToggleSwitch({
  id,
  label,
  description,
  checked,
  onChange,
  disabled = false,
  badge,
}) {
  const generatedId = useId();
  const switchId = id || generatedId;

  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-[#26332B] bg-[#0D110F] p-3.5">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <label
            htmlFor={switchId}
            className="cursor-pointer text-sm font-medium text-[#F5F5F5]"
          >
            {label}
          </label>
          {badge}
        </div>
        {description && (
          <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">{description}</p>
        )}
      </div>
      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
          checked
            ? "border-[#22C55E] bg-[#22C55E]"
            : "border-[#26332B] bg-[#171D19]"
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 rounded-full transition-transform duration-200",
            checked ? "translate-x-5.5 bg-[#090B0A]" : "translate-x-1 bg-[#A1A1AA]"
          )}
        />
      </button>
    </div>
  );
}

export default Input;
