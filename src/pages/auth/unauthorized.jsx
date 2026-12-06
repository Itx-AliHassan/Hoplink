import { ButtonLink, Logo } from "../../components/common";
import usePageMetadata from "../../hooks/usePageMetadata";

export default function UnauthorizedPage() {
  usePageMetadata("Sign in required", "Sign in with the account that owns the Hoplink workspace you are trying to reach.");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 text-center" id="main-content">
      <Logo />
      <p className="mt-10 font-mono text-sm text-[#22C55E]">401 / ACCESS REQUIRED</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#F5F5F5]">Sign in to continue.</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#A1A1AA]">This area is for your Hoplink workspace. Sign in with the account that owns these links.</p>
      <ButtonLink className="mt-6" to="/auth/sign-in">Go to sign in</ButtonLink>
    </main>
  );
}
