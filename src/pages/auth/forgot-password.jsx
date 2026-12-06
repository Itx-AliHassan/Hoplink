import { SignIn } from "@clerk/react";
import { Link } from "react-router";
import { Logo } from "../../components/common";
import usePageMetadata from "../../hooks/usePageMetadata";

const appearance = {
  variables: {
    colorPrimary: "#22C55E",
    colorBackground: "#111613",
    colorInputBackground: "#0D110F",
    colorInputText: "#F5F5F5",
    colorText: "#F5F5F5",
    colorTextSecondary: "#A1A1AA",
    borderRadius: "0.75rem",
    fontFamily: "Inter, sans-serif",
  },
  elements: { card: "border border-[#26332B] shadow-none", footer: "hidden" },
};

export default function ForgotPasswordPage() {
  usePageMetadata("Reset your password", "Use Clerk’s password recovery flow to regain access to your Hoplink workspace.");
  return (
    <main className="flex min-h-screen flex-col items-center bg-[#090B0A] px-5 py-7" id="main-content">
      <div className="w-full max-w-5xl"><Logo /></div>
      <section className="my-auto w-full max-w-[430px] py-12">
        <p className="section-kicker">Account recovery</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#F5F5F5]">Reset your password</h1>
        <p className="mt-2 mb-7 text-sm leading-6 text-[#A1A1AA]">Use Clerk’s secure password recovery flow below. Choose “Forgot password?” on the sign-in form to receive a recovery code.</p>
        <SignIn appearance={appearance} forceRedirectUrl="/registering" />
        <Link className="mt-6 inline-block text-sm text-[#22C55E] underline underline-offset-4" to="/auth/sign-in">Back to sign in</Link>
      </section>
    </main>
  );
}
