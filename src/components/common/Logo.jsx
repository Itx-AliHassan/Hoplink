import { Link } from "react-router";
import { cn } from "../../lib/utils.jsx";

export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl border border-[#26332B] bg-[#111613] p-1.5",
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
        <path
          d="M27 22h-6a10 10 0 0 0 0 20h10a9.9 9.9 0 0 0 8.5-4.8"
          stroke="#F5F5F5"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M37 42h6a10 10 0 0 0 0-20H33a9.9 9.9 0 0 0-8.5 4.8"
          stroke="#22C55E"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function Logo({
  to = "/",
  compact = false,
  size = "md",
  asLink = true,
  className = "",
}) {
  const sizes = {
    sm: { mark: "h-8 w-8", text: "text-base" },
    md: { mark: "h-9 w-9", text: "text-lg" },
    lg: { mark: "h-11 w-11", text: "text-xl" },
  };
  const activeSize = sizes[size] || sizes.md;

  const inner = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <LogoMark className={activeSize.mark} />
      {!compact && (
        <span className={cn("font-semibold tracking-[-0.04em] text-[#F5F5F5]", activeSize.text)}>
          hop<span className="text-[#22C55E]">link</span>
        </span>
      )}
    </span>
  );

  if (!asLink) return inner;

  return (
    <Link
      to={to}
      aria-label="Hoplink home"
      className="inline-flex min-h-[44px] items-center rounded-xl transition-opacity duration-200 hover:opacity-90"
    >
      {inner}
    </Link>
  );
}
