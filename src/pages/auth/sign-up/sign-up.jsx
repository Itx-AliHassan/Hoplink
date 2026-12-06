import { SignUp } from "@clerk/react";
import { useLocation } from "react-router";
import { AuthFrame } from "../sign-in/sign-in";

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

export default function SignUpPage() {
  const { search } = useLocation();
  const searchParams = new URLSearchParams(search);
  const sourceUrl = searchParams.get("url");
  const dynamic = searchParams.get("dynamic");
  const isPrivate = searchParams.get("private");
  const nextPath = sourceUrl
    ? `/links?create=1&url=${encodeURIComponent(sourceUrl)}${dynamic ? `&dynamic=${encodeURIComponent(dynamic)}` : ""}${isPrivate ? `&private=${encodeURIComponent(isPrivate)}` : ""}`
    : "/dashboard";
  const next = `/registering?next=${encodeURIComponent(nextPath)}`;

  return (
    <AuthFrame title="Create your account" subtitle="Set up your workspace and start managing short links.">
      <SignUp appearance={appearance} forceRedirectUrl={next} signInUrl="/auth/sign-in" />
      <p className="mt-5 text-center text-xs text-[#64748B]">Registration and Google authentication are securely handled by Clerk.</p>
    </AuthFrame>
  );
}
