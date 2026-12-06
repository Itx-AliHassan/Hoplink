import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { useClerk, UserButton } from "@clerk/react";
import AddRounded from "@mui/icons-material/AddRounded";
import AnalyticsOutlined from "@mui/icons-material/AnalyticsOutlined";
import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import LinkOutlined from "@mui/icons-material/LinkOutlined";
import MenuRounded from "@mui/icons-material/MenuRounded";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { ButtonLink, Logo } from "./common";

const items = [
  { to: "/dashboard", label: "Overview", icon: DashboardOutlined, end: true },
  { to: "/links", label: "My links", icon: LinkOutlined },
  { to: "/analytics", label: "Analytics", icon: AnalyticsOutlined },
  { to: "/settings", label: "Settings", icon: SettingsOutlined },
];

function SidebarContent({ onNavigate }) {
  const { signOut } = useClerk();
  return (
    <>
      <div className="border-b border-[#26332B] px-5 py-5"><Logo /></div>
      <div className="px-3 pt-7">
        <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Workspace</p>
        <nav aria-label="Dashboard navigation" className="space-y-1">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              className={({ isActive }) => `nav-item ${isActive ? "nav-item-active" : ""}`}
              end={end}
              key={to}
              onClick={onNavigate}
              to={to}
            >
              <Icon fontSize="small" /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="mt-auto border-t border-[#26332B] p-4">
        <div className="mb-4 flex items-center gap-2.5 rounded-xl bg-[#111613] p-3">
          <span className="grid size-8 place-items-center rounded-lg bg-[#22C55E]/10 text-xs font-bold text-[#22C55E]">HL</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-[#F5F5F5]">Hoplink workspace</p>
            <p className="mt-0.5 text-[11px] text-[#64748B]">Personal account</p>
          </div>
        </div>
        <button className="nav-item w-full text-left" onClick={() => signOut({ redirectUrl: "/" })} type="button">
          <span className="grid size-5 place-items-center text-base">↗</span><span>Sign out</span>
        </button>
      </div>
    </>
  );
}

export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const title = items.find((item) => item.to === pathname)?.label
    || (pathname.startsWith("/analytics/") ? "Link analytics" : "Account settings");

  return (
    <div className="min-h-screen bg-[#090B0A]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[252px] flex-col border-r border-[#26332B] bg-[#0D110F] lg:flex">
        <SidebarContent />
      </aside>
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 lg:hidden" onClick={() => setMenuOpen(false)}>
          <aside className="flex h-full w-[min(84vw,310px)] flex-col border-r border-[#26332B] bg-[#0D110F]" onClick={(event) => event.stopPropagation()}>
            <div className="flex justify-end p-3"><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><CloseRounded /></button></div>
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}
      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between border-b border-[#26332B] bg-[#090B0A]/95 px-4 backdrop-blur sm:px-7 lg:px-10">
          <div className="flex items-center gap-3">
            <button aria-label="Open navigation" className="icon-button lg:hidden" onClick={() => setMenuOpen(true)}><MenuRounded /></button>
            <div>
              <p className="text-[11px] text-[#64748B]">Workspace <span className="px-1">/</span> <span className="text-[#A1A1AA]">{title}</span></p>
              <h1 className="mt-0.5 text-lg font-semibold tracking-[-0.03em] text-[#F5F5F5]">{title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ButtonLink className="hidden sm:inline-flex" to="/links?create=1"><AddRounded fontSize="small" /> Create link</ButtonLink>
            <div className="rounded-full ring-1 ring-[#26332B]"><UserButton /></div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10" id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
