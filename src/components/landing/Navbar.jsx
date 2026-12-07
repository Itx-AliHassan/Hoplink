import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Logo from "../common/Logo.jsx";
import Button from "../common/Button.jsx";
import useUserProfile from "../../hooks/useUser.jsx";
import { cn } from "../../lib/utils.jsx";

const publicLinks = [
  { to: "/features", label: "Features" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthLoaded, isSignedIn } = useUserProfile();

  useEffect(() => {
    if (!mobileOpen) return undefined;
    function handleKeyDown(e) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#26332B] bg-[#090B0A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo to="/" size="md" />

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {publicLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "hl-nav-link inline-flex min-h-[40px] items-center py-1 text-sm font-medium transition-colors",
                  isActive ? "text-[#F5F5F5]" : "text-[#A1A1AA]"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthLoaded && isSignedIn ? (
            <Button
              to="/dashboard"
              variant="primary"
              size="sm"
              trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
              className="min-h-[40px] px-4 text-sm"
            >
              Dashboard
            </Button>
          ) : (
            <>
              <Button to="/auth/sign-in" variant="ghost" size="sm" className="min-h-[40px] px-4 text-sm">
                Sign In
              </Button>
              <Button
                to="/auth/sign-up"
                variant="primary"
                size="sm"
                trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
                className="min-h-[40px] px-4 text-sm"
              >
                Get Started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-public-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#26332B] bg-[#111613] text-[#F5F5F5] transition hover:border-[#22C55E]/50 md:hidden"
        >
          {mobileOpen ? <CloseRoundedIcon fontSize="small" /> : <MenuRoundedIcon fontSize="small" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-public-menu"
          className="border-t border-[#26332B] bg-[#0D110F] px-5 py-5 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {publicLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition",
                    isActive
                      ? "bg-[#22C55E]/12 text-[#22C55E]"
                      : "text-[#A1A1AA] hover:bg-[#111613] hover:text-[#F5F5F5]"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#26332B] pt-4">
            {isAuthLoaded && isSignedIn ? (
              <Button
                to="/dashboard"
                variant="primary"
                size="md"
                onClick={() => setMobileOpen(false)}
                trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
                className="w-full"
              >
                Open Dashboard
              </Button>
            ) : (
              <>
                <Button
                  to="/auth/sign-in"
                  variant="secondary"
                  size="md"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  Sign In
                </Button>
                <Button
                  to="/auth/sign-up"
                  variant="primary"
                  size="md"
                  onClick={() => setMobileOpen(false)}
                  trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
                  className="w-full"
                >
                  Create Free Account
                </Button>
              </>
            )}
            <Link
              to="/privacy"
              onClick={() => setMobileOpen(false)}
              className="mt-1 text-center text-xs text-[#A1A1AA] hover:text-[#A1A1AA]"
            >
              Privacy &amp; Terms
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
