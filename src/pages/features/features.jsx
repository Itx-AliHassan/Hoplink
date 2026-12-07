import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ManageSearchRoundedIcon from "@mui/icons-material/ManageSearchRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Button from "../../components/common/Button.jsx";
import CTA from "../../components/landing/CTA.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

const supportedCapabilities = [
  {
    icon: LinkRoundedIcon,
    title: "Short URL creation",
    badge: "Available",
    summary:
      "Generate a short code from any valid HTTP or HTTPS URL. Invalid protocols such as javascript: are blocked by Zod schema validation before reaching the API.",
    details: [
      "Validates HTTP and HTTPS URLs cleanly",
      "Returns a shareable short code and redirect path",
      "Instant one-click clipboard copy after creation",
    ],
  },
  {
    icon: BoltRoundedIcon,
    title: "Dynamic destination changes",
    badge: "Available",
    summary:
      "When a link is marked dynamic, you can edit its destination URL later inside the My Links modal while keeping the exact same short code.",
    details: [
      "Short code remains fixed across updates",
      "Edit destination URL, dynamic toggle, or private toggle",
      "Updates apply through PUT /api/link/update-link/:shortCode",
    ],
  },
  {
    icon: BarChartRoundedIcon,
    title: "Total click tracking",
    badge: "Aggregate only",
    summary:
      "Hoplink tracks the total number of clicks recorded per short link and summarizes total clicks across your account.",
    details: [
      "Aggregate clicks counter per short code",
      "Portfolio total clicks and top links ranking",
      "Individual link detail view via /analytics/:shortCode",
    ],
  },
  {
    icon: LockOutlinedIcon,
    title: "Private link flag",
    badge: "Metadata flag",
    summary:
      "Links can be flagged as private when created or updated so you can organize internal or restricted entries in your ledger.",
    details: [
      "Filterable inside My Links",
      "Stored alongside each link record in MongoDB",
      "Note: the current backend redirect handler does not enforce access blocking on this flag yet",
    ],
  },
  {
    icon: ManageSearchRoundedIcon,
    title: "Link management ledger",
    badge: "Available",
    summary:
      "Search, filter, sort, paginate, inspect, edit, and permanently delete links from a structured desktop-first table.",
    details: [
      "Client-side search across short codes and destination URLs",
      "Modal workflows for creating, editing, and deleting links",
      "Clear confirmation dialog before permanent deletion",
    ],
  },
];

const futureCapabilities = [
  "Historical time-series click charts and daily breakdowns",
  "Unique visitor, device, browser, referrer, and geographic analytics",
  "Custom short code aliases and link expiration schedules",
  "Password-enforced private redirects and QR code exports",
];

export default function FeaturesPage() {
  usePageMetadata(
    "Features",
    "Explore Hoplink capabilities: short URL creation, dynamic destination updates, total click tracking, private link flags, and link management."
  );

  return (
    <>
      <section className="border-b border-[#26332B] bg-[#090B0A] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
              Platform capabilities
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-[-0.045em] text-[#F5F5F5] sm:text-5xl">
              Focused URL control built on real backend capabilities.
            </h1>
            <p className="mt-4 text-base leading-7 text-[#A1A1AA] sm:text-lg">
              Hoplink focuses on the core primitives of reliable link management: shortening URLs, rerouting dynamic destinations without changing the short code, and reading aggregate click counts.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                to="/auth/sign-up"
                variant="primary"
                size="md"
                trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
              >
                Start Managing Links
              </Button>
              <Button to="/how-it-works" variant="secondary" size="md">
                See How It Works
              </Button>
            </div>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {supportedCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="hl-card-hover rounded-2xl border border-[#26332B] bg-[#111613] p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#26332B] bg-[#0D110F] text-[#22C55E]">
                      <Icon fontSize="small" />
                    </span>
                    <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-1 text-[11px] font-medium text-[#22C55E]">
                      {item.badge}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-[#A1A1AA]">{item.summary}</p>
                  <ul className="mt-5 space-y-2 border-t border-[#26332B] pt-4">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-xs leading-5 text-[#A1A1AA]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-[#26332B] bg-[#0D110F] p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                  Future roadmap
                </p>
                <h2 className="mt-2 text-xl font-semibold text-[#F5F5F5]">
                  Capabilities not yet exposed by the backend
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                  To keep the workspace accurate, Hoplink never fabricates unsupported charts or controls. These capabilities are reserved for future backend releases:
                </p>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:max-w-xl">
                {futureCapabilities.map((future) => (
                  <li
                    key={future}
                    className="rounded-xl border border-[#26332B] bg-[#111613] px-4 py-3 text-xs leading-5 text-[#A1A1AA]"
                  >
                    {future}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
