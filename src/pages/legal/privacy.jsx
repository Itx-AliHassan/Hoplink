import usePageMetadata from "../../hooks/usePageMetadata.jsx";

const sections = [
  {
    title: "1. Purpose of this placeholder policy",
    body: "This Privacy Policy is a structured placeholder document for the Hoplink frontend application. Before public production launch, replace this text with legal copy reviewed for your operating jurisdiction.",
  },
  {
    title: "2. Account and authentication data",
    body: "User registration, sign-in, password recovery, and Google OAuth authentication are managed through Clerk. Your synchronized profile stores basic account identifiers (first name, last name, email address, and Clerk user ID) in MongoDB.",
  },
  {
    title: "3. Short link and click counter data",
    body: "When you create or update a link, Hoplink stores the destination URL, generated short code, dynamic and private boolean flags, owner identifier, timestamps, and an aggregate total clicks counter.",
  },
  {
    title: "4. Analytics scope",
    body: "The current backend tracks only an aggregate click count per short link. It does not collect or expose per-click IP histories, device fingerprints, browser reports, or geographic visitor profiles in the dashboard.",
  },
  {
    title: "5. Account deletion",
    body: "Account deletion requests are coordinated through your Settings page and require confirmation. Review and confirm both backend MongoDB and Clerk cleanup procedures prior to production deployment.",
  },
];

export default function PrivacyPage() {
  usePageMetadata(
    "Privacy Policy",
    "Structured placeholder Privacy Policy for the Hoplink URL shortener platform."
  );

  return (
    <section className="border-b border-[#26332B] bg-[#090B0A] py-16 sm:py-24">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8">
        <div className="rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-4 py-3 text-xs leading-5 text-[#F59E0B]">
          Draft Placeholder: Replace this document with legally reviewed privacy terms before public launch.
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-[-0.045em] text-[#F5F5F5] sm:text-5xl">
          Privacy Policy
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
