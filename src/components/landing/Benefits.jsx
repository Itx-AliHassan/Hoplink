import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";

const useCases = [
  {
    context: "Product launches",
    heading: "Point v1 documentation to v2 without broken backlinks",
    summary:
      "When release docs move to a new path, update the destination inside Hoplink rather than hunting down every published link.",
  },
  {
    context: "Printed materials",
    heading: "Keep physical packaging and handouts accurate",
    summary:
      "Short codes printed on flyers, packaging, or conference slides can be redirected to updated landing pages long after printing.",
  },
  {
    context: "Creator & team profiles",
    heading: "One fixed link for changing campaigns",
    summary:
      "Swap your short link between a product demo, registration form, or portfolio release from a single modal.",
  },
];

const guarantees = [
  "Same short code preserved after destination updates",
  "Strict HTTP/HTTPS URL validation before submission",
  "Clerk-backed authentication and Google sign-in",
  "Fast HTTP 302 server redirect handling",
];

export default function Benefits() {
  return (
    <section className="border-b border-[#26332B] bg-[#090B0A] py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
              Why dynamic links matter
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#F5F5F5]">
              Control after publishing, not just before.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
              Standard URL shorteners freeze the destination at creation time. Hoplink separates the public address you share from the target URL behind it.
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#26332B] pt-6">
              {guarantees.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-[#F5F5F5]">
                  <CheckCircleOutlineRoundedIcon
                    sx={{ fontSize: 18 }}
                    className="mt-0.5 shrink-0 text-[#22C55E]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            {useCases.map((item) => (
              <article
                key={item.context}
                className="hl-card-hover rounded-2xl border border-[#26332B] bg-[#111613] p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                  {item.context}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#F5F5F5]">
                  {item.heading}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
