import usePageMetadata from "../../hooks/usePageMetadata.jsx";

const sections = [
  {
    title: "1. Placeholder status",
    body: "These Terms of Service serve as a structured placeholder for the Hoplink SaaS application. Replace this document with legally reviewed terms prior to commercial launch.",
  },
  {
    title: "2. Acceptable use of shortened links",
    body: "You are responsible for the destination URLs attached to your short links. Links must use valid HTTP or HTTPS destinations and must not be used for phishing, malware distribution, spam, or unlawful redirects.",
  },
  {
    title: "3. Dynamic link updates and availability",
    body: "Dynamic links allow you to change the destination URL without altering the short code. Service availability, redirect latency, and data retention depend on your hosting and backend infrastructure configuration.",
  },
  {
    title: "4. Authentication and account security",
    body: "Access to workspace routes is authenticated through Clerk. You are responsible for safeguarding your login credentials and connected OAuth accounts.",
  },
  {
    title: "5. Limitation and updates",
    body: "No legal warranties or uptime service-level guarantees are implied by this placeholder document. Customize these terms to reflect your actual product commitments.",
  },
];

export default function TermsPage() {
  usePageMetadata(
    "Terms of Service",
    "Structured placeholder Terms of Service for the Hoplink dynamic URL shortener."
  );

  return (
    <section className="border-b border-[#26332B] bg-[#090B0A] py-16 sm:py-24">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8">
        <div className="rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-4 py-3 text-xs leading-5 text-[#F59E0B]">
          Draft Placeholder: Replace these Terms of Service with legally reviewed language before production launch.
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-[-0.045em] text-[#F5F5F5] sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-[#A1A1AA]">Template status: Draft for review</p>

        <div className="mt-10 space-y-8 border-t border-[#26332B] pt-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-[#F5F5F5]">{section.title}</h2>
              <p className="mt-2.5 text-sm leading-7 text-[#A1A1AA]">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
