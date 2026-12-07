import { SignIn } from "@clerk/react";
import { Link } from "react-router";
import LockResetRoundedIcon from "@mui/icons-material/LockResetRounded";
import AuthLayout from "../../layouts/AuthLayout.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import { useClerkConfig } from "../../context/contexts.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";
import { clerkAppearance } from "../../lib/clerkTheme.jsx";

export default function ForgotPasswordPage() {
  usePageMetadata(
    "Password Recovery",
    "Recover or reset your Hoplink account password securely through Clerk."
  );
  const { isConfigured } = useClerkConfig();

  return (
    <AuthLayout
      kicker="Account recovery"
      title="Reset your password"
      subtitle="Enter your email inside the Clerk sign-in form and select Forgot password to receive a verification code."
    >
      <div className="mb-5 flex items-start gap-3 rounded-xl border border-[#26332B] bg-[#111613] p-4">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#22C55E]/15 text-[#22C55E]">
          <LockResetRoundedIcon fontSize="small" />
        </span>
        <p className="text-xs leading-5 text-[#A1A1AA]">
          Hoplink delegates all password verification, reset codes, and recovery sessions directly to Clerk.
        </p>
      </div>

      {!isConfigured ? (
        <ErrorState
          variant="unavailable"
          title="Clerk publishable key not configured"
          message="Password recovery requires VITE_CLERK_PUBLISHABLE_KEY to be configured."
        />
      ) : (
        <SignIn
          appearance={clerkAppearance}
          signUpUrl="/auth/sign-up"
          forceRedirectUrl="/dashboard"
          fallbackRedirectUrl="/dashboard"
        />
      )}

      <p className="mt-4 text-center text-xs text-[#A1A1AA]">
        Remembered your credentials?{" "}
        <Link to="/auth/sign-in" className="hl-inline-link">
          Return to Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
