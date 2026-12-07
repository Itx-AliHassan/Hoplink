import { cn } from "../../lib/utils.jsx";

export default function AnalyticsCard({
  title,
  value,
  subtitle,
  badge,
  children,
  className = "",
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-[#26332B] bg-[#111613] p-5 sm:p-6",
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#A1A1AA]">
            {title}
          </p>
          {value !== undefined && (
            <p className="mt-2.5 text-3xl font-bold tracking-[-0.04em] text-[#F5F5F5] tabular-nums">
              {value}
            </p>
          )}
          {subtitle && (
            <p className="mt-1.5 text-xs leading-5 text-[#A1A1AA]">{subtitle}</p>
          )}
        </div>
        {badge}
      </div>

      {children && <div className="mt-5">{children}</div>}
    </section>
  );
}
