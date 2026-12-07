import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import Button from "../../components/common/Button.jsx";
import CTA from "../../components/landing/CTA.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

const stages = [
  {
    number: "01",
    title: "Create a short link",
    summary:
      "Open the Create Link modal from your dashboard or My Links page, enter any HTTP or HTTPS destination, and choose whether the link is dynamic or flagged private.",
    endpoint: "POST /api/link/create-link",
  },
  {
    number: "02",
    title: "Share the fixed Hoplink URL",
    summary:
      "Copy your short address and publish it anywhere. When someone visits your Hoplink URL, the waiting screen routes them straight to the backend HTTP 302 redirect endpoint.",
    endpoint: "GET /api/link/redirect/:shortCode",
  },
  {
    number: "03",
    title: "Change the destination when needed",
    summary:
      "Open Edit Link on an existing entry and enter a new destination URL. The short code stays identical, so links you already shared continue working immediately.",
    endpoint: "PUT /api/link/update-link/:shortCode",
  },
  {
    number: "04",
    title: "Monitor available click statistics",
    summary:
      "Check your dashboard summary or individual link analytics page to inspect total recorded clicks, creation dates, and the latest update timestamp.",
    endpoint: "GET /api/link/link/:shortCode",
  },
];

export default function HowItWorksPage() {
  usePageMetadata(
    "How It Works",
    "Learn how Hoplink creates short links, handles HTTP 302 redirects, updates dynamic destinations, and tracks total clicks."
  );

  return (
    <>
      <section className="border-b border-[#26332B] bg-[#090B0A] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
                Workflow
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-[-0.045em] text-[#F5F5F5] sm:text-5xl">
                One stable address. Full destination control.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#A1A1AA] sm:text-lg">
                Hoplink separates the short link you share with visitors from the destination URL stored in your workspace, letting you update targets without breaking published references.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  to="/auth/sign-up"
                  variant="primary"
                  size="md"
                  trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
                >
                  Create your first link
                </Button>
                <Button to="/features" variant="secondary" size="md">
                  View feature scope
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                Redirect Architecture
              </p>
              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-[#26332B] bg-[#0D110F] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">Visitor opens</p>
                  <p className="mt-1 font-mono text-sm text-[#F5F5F5]">/r/your-short-code</p>
                </div>
                <div className="flex items-center justify-center gap-2 text-xs text-[#22C55E]">
                  <SwapHorizRoundedIcon sx={{ fontSize: 18 }} />
                  <span>Direct browser handoff (HTTP 302)</span>
                </div>
                <div className="rounded-xl border border-[#26332B] bg-[#0D110F] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">Backend resolves</p>
                  <p className="mt-1 font-mono text-sm text-[#22C55E]">
                    /api/link/redirect/your-short-code
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ol className="mt-14 space-y-5">
            {stages.map((item) => (
              <li
                key={item.number}
                className="grid gap-5 rounded-2xl border border-[#26332B] bg-[#111613] p-6 sm:p-8 lg:grid-cols-[120px_1fr_280px] lg:items-center"
              >
                <span className="font-mono text-2xl font-semibold text-[#22C55E]">
                  {item.number}
                </span>
                <div>
                  <h2 className="text-xl font-semibold text-[#F5F5F5]">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">{item.summary}</p>
                </div>
                <div className="rounded-xl border border-[#26332B] bg-[#0D110F] px-4 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    API Route
                  </p>
                  <p className="mt-1 truncate font-mono text-xs text-[#F5F5F5]">{item.endpoint}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CTA />
    </>
  );
}
