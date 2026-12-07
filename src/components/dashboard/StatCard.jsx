import { cn } from "../../lib/utils.jsx";

export default function StatCard({
  label,
  value,
  helper,
  icon,
  accent = false,
  className = "",
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-[#111613] p-5 transition-colors duration-200",
        accent ? "border-[#22C55E]/40" : "border-[#26332B]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#A1A1AA]">
          {label}
        </p>
        {icon && (
          <span
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-xl border",
              accent
                ? "border-[#22C55E]/35 bg-[#22C55E]/12 text-[#22C55E]"
                : "border-[#26332B] bg-[#0D110F] text-[#A1A1AA]"
            )}
          >
            {icon}
          </span>
        )}
      </div>

      <p className="mt-3 text-3xl font-bold tracking-[-0.04em] text-[#F5F5F5] tabular-nums">
        {value}
      </p>

      {helper && (
        <p className="mt-2 text-xs leading-5 text-[#A1A1AA]">{helper}</p>
      )}
    </div>
  );
}
