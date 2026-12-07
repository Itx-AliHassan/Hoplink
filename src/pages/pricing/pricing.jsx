import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Button from "../../components/common/Button.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

const includedNow = [
  "Create short URLs from HTTP and HTTPS links",
  "Dynamic destination updates with unchanged short codes",
  "Aggregate click tracking per link and across your account",
  "Dynamic and private link flags in your link ledger",
  "Clerk-secured authentication and Google sign-in",
];

export default function PricingPage() {
  usePageMetadata(
    "Pricing",
    "Hoplink pricing tiers are coming soon. Access current dynamic URL shortening features during early release."
  );

  return (
    <section className="border-b border-[#26332B] bg-[#090B0A] py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3.5 py-1 text-xs font-medium text-[#F59E0B]">
            <AccessTimeRoundedIcon sx={{ fontSize: 15 }} />
            <span>Plans coming soon</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[#F5F5F5] sm:text-5xl">
            Pricing is not published yet.
          </h1>
          <p className="mt-4 text-base leading-7 text-[#A1A1AA] sm:text-lg">
            Hoplink does not currently expose subscription plans or billing endpoints. During this release, you can create an account and use all documented link management features without checkout or card requirements.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#22C55E]">
              Current Workspace Access
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#F5F5F5]">
              Available today with your account
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
              Sign up with Clerk to manage short links, reroute dynamic destinations, and monitor available click counts.
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#26332B] pt-6">
              {includedNow.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#F5F5F5]">
                  <CheckRoundedIcon sx={{ fontSize: 18 }} className="mt-0.5 shrink-0 text-[#22C55E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                to="/auth/sign-up"
                variant="primary"
                size="md"
                trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
              >
                Create Account
              </Button>
              <Button to="/features" variant="secondary" size="md">
                Review Features
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#26332B] bg-[#0D110F] p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                Future Billing Tiers
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#F5F5F5]">
                Paid tiers coming soon
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
                Plan limits, billing integration, and team tiers will be announced once backend subscription support and extended analytics are finalized.
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-[#26332B] bg-[#111613] p-4">
              <p className="text-xs font-medium text-[#F5F5F5]">Have a question about deployment?</p>
              <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
                Visit our contact page for direct channels while automated billing is under development.
              </p>
              <Button to="/contact" variant="outline" size="sm" className="mt-4">
                Contact info
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
