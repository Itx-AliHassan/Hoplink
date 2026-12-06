import { Link, NavLink, Outlet, useLocation } from "react-router";
import { ButtonLink, Logo } from "./components/common";

const publicLinks = [
  ["Features", "/features"],
  ["How it works", "/how-it-works"],
  ["Pricing", "/pricing"],
];

export function PublicLayout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-[#090B0A]">
      <header className="site-header">
        <div className="mx-auto flex h-19 max-w-330 items-center justify-between px-5 sm:px-8">
          <Logo />
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {publicLinks.map(([label, to]) => (
              <NavLink className={({ isActive }) => `site-nav-link ${isActive ? "site-nav-active" : ""}`} key={to} to={to}>{label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <ButtonLink className="hidden sm:inline-flex" to="/auth/sign-in" variant="quiet">Sign in</ButtonLink>
            <ButtonLink to="/auth/sign-up">Get started <span aria-hidden="true" className="arrow-nudge">↗</span></ButtonLink>
          </div>
        </div>
        <div className="border-t border-[#26332B]/70 px-5 py-2.5 md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-330 gap-6 overflow-x-auto">
            {publicLinks.map(([label, to]) => (
              <NavLink className={`whitespace-nowrap text-xs ${pathname === to ? "text-[#22C55E]" : "text-[#A1A1AA]"}`} key={to} to={to}>{label}</NavLink>
            ))}
            <Link className="whitespace-nowrap text-xs text-[#A1A1AA]" to="/contact">Contact</Link>
          </nav>
        </div>
      </header>
      <main id="main-content"><Outlet /></main>
      <PublicFooter />
    </div>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-[#26332B] bg-[#0D110F]">
      <div className="mx-auto grid max-w-330 gap-10 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#A1A1AA]">Short links. More control. Keep the address, change where it leads.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#A1A1AA]">
          <Link className="utility-link" to="/features">Features</Link>
          <Link className="utility-link" to="/contact">Contact</Link>
          <Link className="utility-link" to="/privacy">Privacy</Link>
          <Link className="utility-link" to="/terms">Terms</Link>
        </div>
        <p className="text-xs text-[#A1A1AA] md:col-span-2">© {new Date().getFullYear()} Hoplink. Short links, with room to change.</p>
      </div>
    </footer>
  );
}
