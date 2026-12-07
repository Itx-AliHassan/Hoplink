import { useEffect, useRef } from "react";
import { animate } from "animejs";
import { LogoMark } from "./Logo.jsx";
import { cn, prefersReducedMotion } from "../../lib/utils.jsx";

export function InlineLoader({ label = "Loading...", className = "" }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center gap-2.5 text-sm text-[#A1A1AA]", className)}
    >
      <span
        className="h-4 w-4 animate-spin rounded-full border-2 border-[#22C55E] border-t-transparent"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}

export function PageLoader({
  title = "Preparing your Hoplink workspace",
  subtitle = "Verifying your session and route index.",
}) {
  const pulseRef = useRef(null);

  useEffect(() => {
    if (!pulseRef.current || prefersReducedMotion()) return;
    const anim = animate(pulseRef.current, {
      scale: [0.96, 1.04, 0.96],
      opacity: [0.85, 1, 0.85],
      duration: 1800,
      loop: true,
      ease: "inOutSine",
    });
    return () => {
      anim?.pause?.();
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div ref={pulseRef}>
        <LogoMark className="h-14 w-14" />
      </div>
      <h2 className="mt-6 text-lg font-semibold tracking-tight text-[#F5F5F5]">
        {title}
      </h2>
      <p className="mt-2 max-w-sm text-sm text-[#A1A1AA]">{subtitle}</p>
      <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-[#171D19]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[#22C55E]" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div
      role="status"
      aria-label="Loading links table"
      className="overflow-hidden rounded-xl border border-[#26332B] bg-[#111613]"
    >
      <div className="border-b border-[#26332B] bg-[#0D110F] px-5 py-3.5">
        <div className="h-4 w-44 animate-pulse rounded bg-[#171D19]" />
      </div>
      <div className="divide-y divide-[#26332B]">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="space-y-2">
              <div className="h-4 w-36 animate-pulse rounded bg-[#171D19]" />
              <div className="h-3 w-64 max-w-full animate-pulse rounded bg-[#171D19]" />
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <div className="h-6 w-16 animate-pulse rounded-full bg-[#171D19]" />
              <div className="h-8 w-20 animate-pulse rounded-lg bg-[#171D19]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard data" className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-[#26332B] bg-[#111613] p-5"
          >
            <div className="h-3.5 w-24 animate-pulse rounded bg-[#171D19]" />
            <div className="mt-4 h-8 w-20 animate-pulse rounded bg-[#171D19]" />
            <div className="mt-3 h-3 w-40 animate-pulse rounded bg-[#171D19]" />
          </div>
        ))}
      </div>
      <TableSkeleton rows={4} />
    </div>
  );
}

export default PageLoader;
