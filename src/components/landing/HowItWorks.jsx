import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Button from "../common/Button.jsx";

const steps = [
  {
    step: "01",
    title: "Create your short link",
    detail:
      "Paste any valid HTTP or HTTPS destination, choose dynamic or private flags, and generate your short code.",
  },
  {
    step: "02",
    title: "Share one stable URL",
    detail:
      "Distribute your Hoplink route across docs, social bios, decks, or printed material without worrying about future URL edits.",
  },
  {
    step: "03",
    title: "Reroute when plans change",
    detail:
      "Update the destination URL for dynamic links inside My Links. Visitors opening the same short link are routed to the new target.",
  },
  {
    step: "04",
    title: "Monitor total clicks",
    detail:
      "Review aggregate click counts across your dashboard and inspect individual link summaries anytime.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-b border-[#26332B] bg-[#0D110F] py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl">
              Four steps from long URL to controllable route.
            </h2>
          </div>
          <Button
            to="/how-it-works"
            variant="outline"
            size="md"
            trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
          >
            Read full workflow
          </Button>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <li
              key={item.step}
              className="hl-card-hover flex flex-col justify-between rounded-2xl border border-[#26332B] bg-[#111613] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#22C55E]">
                    STEP {item.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]/70" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#A1A1AA]">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
