import { Link } from "react-router";
import Logo from "../common/Logo.jsx";

const productLinks = [
  { to: "/features", label: "Features" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
];

const accountLinks = [
  { to: "/auth/sign-in", label: "Sign In" },
  { to: "/auth/sign-up", label: "Create Account" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/links", label: "My Links" },
];

const legalLinks = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#26332B] bg-[#0D110F]">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo to="/" size="md" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#A1A1AA]">
              Short links. More control. Create short addresses and update their destinations without breaking the link you already shared.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
              Product
            </h3>
            <ul className="mt-4 space-y-1.5">
              {productLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[32px] items-center text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
              Workspace
            </h3>
            <ul className="mt-4 space-y-1.5">
              {accountLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[32px] items-center text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
              Legal
            </h3>
            <ul className="mt-4 space-y-1.5">
              {legalLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[32px] items-center text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#26332B] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>&copy; {year} Hoplink. All rights reserved.</p>
          <p>Built with Clerk authentication and Express/MongoDB routing.</p>
        </div>
      </div>
    </footer>
  );
}
