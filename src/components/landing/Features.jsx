import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import TableChartRoundedIcon from "@mui/icons-material/TableChartRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Button from "../common/Button.jsx";

const featureList = [
  {
    icon: BoltRoundedIcon,
    title: "Dynamic destination updates",
    tag: "Core capability",
    description:
      "Change where a dynamic short link points after you have already printed, emailed, or published it. The short code stays identical.",
  },
  {
    icon: LinkRoundedIcon,
    title: "Instant short URL creation",
    tag: "HTTP & HTTPS",
    description:
      "Validate and shorten long destinations into clean, shareable Hoplink routes with HTTP 302 redirection.",
  },
  {
    icon: BarChartRoundedIcon,
    title: "Aggregate click tracking",
    tag: "Live counter",
    description:
      "Monitor total recorded redirects across your portfolio and inspect click totals for each individual short code.",
  },
  {
    icon: LockOutlinedIcon,
    title: "Dynamic & private link flags",
    tag: "Link metadata",
    description:
      "Mark links as dynamic when destinations will evolve, and store private link flags alongside your workspace entries.",
  },
  {
    icon: TableChartRoundedIcon,
    title: "Centralized link ledger",
    tag: "Search, sort, filter",
    description:
      "Search by destination or short code, filter by dynamic or private status, copy short URLs in one click, and remove retired routes.",
  },
];

export default function Features() {
  return (
    <section className="border-b border-[#26332B] bg-[#090B0A] py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
              Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl">
              Built around keeping the address fixed while targets evolve.
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-[#A1A1AA]">
              Every feature in Hoplink maps directly to real API workflows: creating short links, updating eligible destinations, organizing your ledger, and reading recorded click totals.
            </p>
            <div className="mt-7">
              <Button
                to="/features"
                variant="secondary"
                size="md"
                trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
              >
                Explore all features
              </Button>
            </div>
          </div>

          <div className="divide-y divide-[#26332B] overflow-hidden rounded-2xl border border-[#26332B] bg-[#111613]">
            {featureList.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="flex flex-col gap-4 p-6 transition-colors duration-200 hover:bg-[#171D19] sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#26332B] bg-[#0D110F] text-[#22C55E]">
                      <Icon fontSize="small" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base font-semibold text-[#F5F5F5]">
                          {feature.title}
                        </h3>
                        <span className="rounded-full border border-[#26332B] bg-[#0D110F] px-2.5 py-0.5 text-[11px] font-medium text-[#A1A1AA]">
                          {feature.tag}
                        </span>
                      </div>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-[#A1A1AA]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
