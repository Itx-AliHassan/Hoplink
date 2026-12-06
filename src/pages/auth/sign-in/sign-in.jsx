import { SignIn } from "@clerk/react";
import { Link } from "react-router";
import { Logo } from "../../../components/common";
import usePageMetadata from "../../../hooks/usePageMetadata";

const appearance = {
  variables: {
    colorPrimary: "#22C55E",
    colorBackground: "#111613",
    colorInputBackground: "#0D110F",
    colorInputText: "#F5F5F5",
    colorText: "#F5F5F5",
    colorTextSecondary: "#A1A1AA",
    colorDanger: "#EF4444",
    borderRadius: "0.75rem",
    fontFamily: "Inter, sans-serif",
  },
  elements: {
    card: "border border-[#26332B] shadow-none",
    footer: "hidden",
    formButtonPrimary: "hover:bg-[#16A34A]",
    socialButtonsBlockButton: "border-[#26332B] hover:bg-[#171D19]",
    formFieldInput: "border-[#26332B]",
  },
};

export default function SignInPage() {
  return (
    <AuthFrame title="Welcome back" subtitle="Sign in to manage your Hoplink addresses.">
      <SignIn appearance={appearance} forceRedirectUrl="/registering" signUpUrl="/auth/sign-up" />
      <p className="mt-5 text-center text-xs text-[#64748B]">Password recovery and Google sign-in are handled securely by Clerk.</p>
    </AuthFrame>
  );
}

export function AuthFrame({ title, subtitle, children }) {
  usePageMetadata(title, subtitle);
  return (
    <main className="grid min-h-screen bg-[#090B0A] lg:grid-cols-[1fr_.85fr]" id="main-content">
      <section className="flex flex-col px-5 py-7 sm:px-10 lg:px-16">
        <Logo className="w-fit" />
        <div className="mx-auto my-auto w-full max-w-[430px] py-12" id="auth-main">
          <p className="section-kicker">Hoplink account</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#F5F5F5]">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">{subtitle}</p>
          <div className="mt-7">{children}</div>
          <p className="mt-8 text-center text-xs text-[#64748B]">By continuing, you agree to our <Link className="underline underline-offset-4 hover:text-[#F5F5F5]" to="/terms">Terms</Link> and <Link className="underline underline-offset-4 hover:text-[#F5F5F5]" to="/privacy">Privacy Policy</Link>.</p>
        </div>
      </section>
      <aside className="relative hidden overflow-hidden border-l border-[#26332B] bg-[#0D110F] p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="max-w-md">
          <p className="text-sm text-[#22C55E]">Short links. More control.</p>
          <p className="mt-4 text-4xl font-medium leading-tight tracking-[-0.055em] text-[#F5F5F5]">Keep the address you shared. Change the destination when you need to.</p>
        </div>
        <div className="route-graphic">
          <div className="route-node"><span>hop.link/a8Kp2vQ</span></div>
          <div className="route-line" />
          <div className="route-node route-node-destination"><span>your current destination</span></div>
        </div>
        <p className="text-xs text-[#64748B]">A short address that stays yours to manage.</p>
      </aside>
    </main>
  );
}
