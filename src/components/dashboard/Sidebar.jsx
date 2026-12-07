import { useEffect } from "react";
import { NavLink } from "react-router";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useClerk } from "@clerk/react";
import Logo from "../common/Logo.jsx";
import { cn } from "../../lib/utils.jsx";
import { useClerkConfig } from "../../context/contexts.jsx";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: DashboardRoundedIcon, end: true },
  { to: "/links", label: "My Links", icon: LinkRoundedIcon, end: false },
  { to: "/analytics", label: "Analytics", icon: InsightsRoundedIcon, end: false },
  { to: "/settings", label: "Settings", icon: SettingsRoundedIcon, end: false },
];

function ClerkLogoutButton({ onAfterClick }) {
  const { signOut } = useClerk();
  return (
    <button
      type="button"
      onClick={() => {
        onAfterClick?.();
        signOut({ redirectUrl: "/" });
      }}
      className="flex min-h-[44px] w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3.5 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:border-[#EF4444]/30 hover:bg-[#EF4444]/10 hover:text-[#EF4444]"
    >
      <LogoutRoundedIcon fontSize="small" />
      <span>Logout</span>
    </button>
  );
}

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const { isConfigured } = useClerkConfig();

  useEffect(() => {
    if (!mobileOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === "Escape") onCloseMobile?.();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#0D110F] px-4 py-5">
      <div>
        <div className="flex items-center justify-between px-1.5">
          <Logo to="/dashboard" size="md" />
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#26332B] text-[#A1A1AA] hover:text-[#F5F5F5] lg:hidden"
          >
            <CloseRoundedIcon fontSize="small" />
          </button>
        </div>

        <nav aria-label="Workspace navigation" className="mt-8 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-[44px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "border-[#22C55E]/40 bg-[#22C55E]/12 text-[#22C55E]"
                      : "border-transparent text-[#A1A1AA] hover:border-[#26332B] hover:bg-[#111613] hover:text-[#F5F5F5]"
                  )
                }
              >
                <Icon fontSize="small" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-[#26332B] pt-4">
        <div className="rounded-xl border border-[#26332B] bg-[#111613] p-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">
            Routing engine
          </p>
          <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
            Dynamic links keep one fixed short code even when you change the destination.
          </p>
        </div>

        {isConfigured ? (
          <ClerkLogoutButton onAfterClick={onCloseMobile} />
        ) : (
          <NavLink
            to="/"
            className="flex min-h-[44px] w-full items-center gap-3 rounded-xl border border-transparent px-3.5 py-2.5 text-sm font-medium text-[#A1A1AA] transition hover:bg-[#111613] hover:text-[#F5F5F5]"
          >
            <LogoutRoundedIcon fontSize="small" />
            <span>Back to home</span>
          </NavLink>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-[#26332B] bg-[#0D110F] lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile workspace navigation">
          <div
            className="fixed inset-0 bg-[#090B0A]/80 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-[#26332B] bg-[#0D110F]">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
