import { useState } from "react";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import toast from "react-hot-toast";
import Button from "../../components/common/Button.jsx";
import { copyToClipboard } from "../../lib/utils.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

const SUPPORT_EMAIL = "support@hoplink.app";

export default function ContactPage() {
  usePageMetadata(
    "Contact",
    "Get in touch regarding Hoplink account questions, workspace issues, or API support."
  );

  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await copyToClipboard(SUPPORT_EMAIL);
      setCopied(true);
      toast.success("Support address copied");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy email address");
    }
  }

  return (
    <section className="border-b border-[#26332B] bg-[#090B0A] py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.045em] text-[#F5F5F5] sm:text-5xl">
            Reach the Hoplink team.
          </h1>
          <p className="mt-4 text-base leading-7 text-[#A1A1AA] sm:text-lg">
            Need help with short link redirects, Clerk session sign-in, or your workspace setup? Use the direct contact channels below.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-6 sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#26332B] bg-[#0D110F] text-[#22C55E]">
              <EmailOutlinedIcon fontSize="small" />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-[#F5F5F5]">Direct support email</h2>
            <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
              Send bug reports, redirect questions, or feedback directly using your email client.
            </p>
            <p className="mt-4 font-mono text-sm font-medium text-[#22C55E]">{SUPPORT_EMAIL}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`mailto:${SUPPORT_EMAIL}`} variant="primary" size="md">
                Open Email App
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={handleCopyEmail}
                icon={
                  copied ? (
                    <CheckRoundedIcon sx={{ fontSize: 16 }} className="text-[#22C55E]" />
                  ) : (
                    <ContentCopyRoundedIcon sx={{ fontSize: 16 }} />
                  )
                }
              >
                {copied ? "Copied" : "Copy Address"}
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#26332B] bg-[#0D110F] p-6 sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#26332B] bg-[#111613] text-[#F59E0B]">
              <InfoOutlinedIcon fontSize="small" />
            </span>
            <h2 className="mt-5 text-xl font-semibold text-[#F5F5F5]">
              Direct messaging endpoint status
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
              An in-app contact submission endpoint is not configured on the current Express backend. Rather than displaying a simulated form submission, this page provides direct email options so your message never goes into an unmonitored void.
            </p>
            <div className="mt-6 border-t border-[#26332B] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Helpful to include
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-5 text-[#A1A1AA]">
                <li>Affected short code (if reporting a redirect issue)</li>
                <li>Your Clerk account email address</li>
                <li>Any API error message shown in the dashboard</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
