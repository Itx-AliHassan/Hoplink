import { useEffect } from "react";
import { useParams } from "react-router";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import { ButtonLink, Logo } from "../components/common";
import { getRedirectUrl } from "../services/linkService";
import usePageMetadata from "../hooks/usePageMetadata";

export function RedirectPage() {
  const { shortCode } = useParams();
  usePageMetadata(`Opening ${shortCode}`, "Hoplink is sending you to the current short-link destination.");
  useEffect(() => {
    window.location.assign(getRedirectUrl(shortCode));
  }, [shortCode]);
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 text-center" id="main-content">
      <Logo />
      <span className="mt-12 size-7 animate-spin rounded-full border-2 border-[#26332B] border-t-[#22C55E]" role="status" aria-label="Opening link" />
      <h1 className="mt-6 text-xl font-semibold text-[#F5F5F5]">Opening your link</h1>
      <p className="mt-2 max-w-sm text-sm leading-6 text-[#A1A1AA]">Hoplink is sending you to the current destination.</p>
      <p className="mt-6 font-mono text-xs text-[#64748B]">{shortCode}</p>
      <noscript><p className="mt-5 text-sm text-[#F87171]">JavaScript is required to continue to this short link.</p></noscript>
    </main>
  );
}

export function NotFoundPage() {
  usePageMetadata("Page not found", "This Hoplink address could not be found. Return home or use your workspace to manage short links.");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 text-center" id="main-content">
      <Logo />
      <p className="mt-12 font-mono text-sm text-[#22C55E]">404 / ROUTE NOT FOUND</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-[#F5F5F5]">This address has no route.</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#A1A1AA]">The page may have moved, or the link may be incorrect. Your Hoplink addresses are managed from your workspace.</p>
      <ButtonLink className="mt-7" to="/"><ArrowBackRounded fontSize="small" /> Back to Hoplink</ButtonLink>
    </main>
  );
}

export function ServerErrorPage() {
  usePageMetadata("Service error", "Hoplink could not complete the request. Your data has not been changed by this screen.");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 text-center" id="main-content">
      <Logo />
      <p className="mt-12 font-mono text-sm text-[#F59E0B]">SERVICE / TEMPORARILY UNAVAILABLE</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#F5F5F5]">Hoplink can’t reach the service.</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#A1A1AA]">Your data has not been changed by this screen. Check the API connection and try the request again.</p>
      <ButtonLink className="mt-7" to="/" variant="secondary">Return home</ButtonLink>
    </main>
  );
}

export function ServiceUnavailablePage() {
  usePageMetadata("Service unavailable", "The Hoplink API reported that the service is currently unavailable.");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 text-center" id="main-content">
      <Logo />
      <p className="mt-12 font-mono text-sm text-[#F59E0B]">503 / SERVICE UNAVAILABLE</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#F5F5F5]">This service is taking a pause.</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#A1A1AA]">The API has reported an unavailable service. Your existing links and account have not been changed by this page.</p>
      <ButtonLink className="mt-7" to="/" variant="secondary">Return home</ButtonLink>
    </main>
  );
}

export function LegalPage({ kind }) {
  const privacy = kind === "privacy";
  const title = privacy ? "Privacy policy" : "Terms of service";
  usePageMetadata(title, privacy
    ? "Read the Hoplink privacy policy draft. This placeholder must be replaced with legally reviewed content before launch."
    : "Read the Hoplink terms draft. This placeholder must be replaced with legally reviewed content before launch.");
  const sections = privacy
    ? [
        ["Draft status", "This is a placeholder for a legally reviewed privacy policy. It is not legal advice and does not describe a finalized data-retention or privacy program."],
        ["Information handled", "Hoplink uses Clerk for authentication and a backend service to store account profile details and link records. Link records include the destination URL, short code, click count, privacy and dynamic flags, and timestamps."],
        ["Service providers", "Authentication is provided by Clerk. The API uses MongoDB to persist application records. Consult those providers’ current terms and documentation for their own data practices."],
        ["Contact and updates", "Replace this section with the operator’s legal contact, applicable jurisdiction, data-subject request process, retention details, and an effective date before launch."],
      ]
    : [
        ["Draft status", "This is a placeholder terms document and is not a legal agreement. It contains no invented warranties, guarantees, or service-level commitments."],
        ["Using Hoplink", "The service is intended to create and manage short links. Users remain responsible for the destinations they submit and share."],
        ["Availability and changes", "No uptime, retention, or feature availability guarantee is stated here. Replace this document with terms reviewed for the actual service and jurisdiction."],
        ["Before launch", "Add the operator’s legal identity, contact, governing law, acceptable-use policy, account terms, and effective date after legal review."],
      ];
  return (
    <article className="mx-auto min-h-[65vh] max-w-[860px] px-5 py-16 sm:px-8 sm:py-24">
      <p className="section-kicker">Legal / draft placeholder</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-[#F5F5F5] sm:text-5xl">{title}</h1>
      <p className="mt-4 text-sm text-[#F59E0B]">This content must be replaced with legally reviewed copy before public launch.</p>
      <div className="mt-10 divide-y divide-[#26332B] border-y border-[#26332B]">
        {sections.map(([heading, text]) => <section className="py-6" key={heading}><h2 className="font-semibold text-[#F5F5F5]">{heading}</h2><p className="mt-2 text-sm leading-7 text-[#A1A1AA]">{text}</p></section>)}
      </div>
    </article>
  );
}

export function SetupRequiredPage() {
  usePageMetadata("Frontend setup required", "Configure the Clerk publishable key and backend API URL before using the Hoplink workspace.");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 text-center" id="main-content">
      <Logo />
      <h1 className="mt-10 text-2xl font-semibold text-[#F5F5F5]">Frontend setup required</h1>
      <p className="mt-2 max-w-lg text-sm leading-6 text-[#A1A1AA]">Set <code className="text-[#22C55E]">VITE_CLERK_PUBLISHABLE_KEY</code> in your local environment. <code className="text-[#22C55E]">VITE_API_BASE_URL</code> defaults to <code>http://localhost:8000</code> and can be overridden.</p>
    </main>
  );
}
