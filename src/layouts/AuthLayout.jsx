import { Link } from "react-router";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import Logo from "../components/common/Logo.jsx";

export default function AuthLayout({
  title,
  subtitle,
  kicker = "Hoplink account",
  children,
}) {
  return (
    <div className="grid min-h-screen bg-[#090B0A] lg:grid-cols-[1.05fr_0.95fr]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="flex flex-col justify-between px-5 py-6 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between gap-4">
          <Logo to="/" size="md" />
          <Link
            to="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#26332B] bg-[#111613] px-3.5 text-xs font-medium text-[#A1A1AA] transition hover:border-[#22C55E]/50 hover:text-[#F5F5F5]"
          >
            <ArrowBackRoundedIcon sx={{ fontSize: 15 }} />
            <span>Home</span>
          </Link>
        </div>

        <main id="main-content" tabIndex={-1} className="mx-auto my-auto w-full max-w-[430px] py-10 focus:outline-none">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#22C55E]">
            {kicker}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2.5 text-sm leading-6 text-[#A1A1AA]">{subtitle}</p>
          )}

          <div className="mt-7">{children}</div>

          <p className="mt-8 text-center text-xs leading-5 text-[#A1A1AA]">
            By continuing, you agree to the{" "}
            <Link to="/terms" className="hl-inline-link">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="hl-inline-link">
              Privacy Policy
            </Link>
            .
          </p>
        </main>

        <p className="text-xs text-[#A1A1AA]">
          Authentication, Google sign-in, and session security powered by Clerk.
        </p>
      </div>

      <aside className="relative hidden overflow-hidden border-l border-[#26332B] bg-[#0D110F] p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="hl-grid-bg pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="relative z-10 max-w-md">
          <p className="text-sm font-medium text-[#22C55E]">Short links. More control.</p>
          <p className="mt-4 text-4xl font-semibold leading-[1.15] tracking-[-0.04em] text-[#F5F5F5]">
            Keep the address you shared. Change the destination when you need to.
          </p>
        </div>

        <div className="relative z-10 my-auto rounded-2xl border border-[#26332B] bg-[#111613] p-6">
          <div className="flex items-center justify-between border-b border-[#26332B] pb-4">
            <span className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
              Dynamic Routing Preview
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#22C55E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
              Dynamic
            </span>
          </div>

          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#26332B] bg-[#0D110F] p-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">
                Fixed short URL
              </p>
              <p className="mt-1 font-mono text-sm font-medium text-[#F5F5F5]">
                hoplink.app/r/a8Kp2vQ
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-[#22C55E]">
              <span className="h-px flex-1 bg-[#26332B]" />
              <SwapHorizRoundedIcon sx={{ fontSize: 18 }} />
              <span className="font-medium">Reroutes without changing short code</span>
              <span className="h-px flex-1 bg-[#26332B]" />
            </div>

            <div className="rounded-xl border border-[#22C55E]/40 bg-[#171D19] p-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">
                Active destination
              </p>
              <p className="mt-1 truncate font-mono text-sm text-[#22C55E]">
                https://launch.example.com/release-v2
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-[#A1A1AA]">
          <span>Aggregate click tracking</span>
          <span>Dynamic &amp; private flags</span>
        </div>
      </aside>
    </div>
  );
}
