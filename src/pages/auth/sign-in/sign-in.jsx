import { Navigate, Link } from "react-router";
import { SignIn } from "@clerk/react";
import AuthLayout from "../../../layouts/AuthLayout.jsx";
import ErrorState from "../../../components/common/ErrorState.jsx";
import { PageLoader } from "../../../components/common/Loader.jsx";
import { useClerkConfig } from "../../../context/contexts.jsx";
import useUserProfile from "../../../hooks/useUser.jsx";
import usePageMetadata from "../../../hooks/usePageMetadata.jsx";
import { clerkAppearance } from "../../../lib/clerkTheme.jsx";

export default function SignInPage() {
  usePageMetadata("Sign In", "Sign in to your Hoplink account using Clerk or Google.");
  const { isConfigured } = useClerkConfig();
  const { isAuthLoaded, isSignedIn, needsRegistration } = useUserProfile();

  if (isConfigured && !isAuthLoaded) {
    return (
      <AuthLayout title="Welcome back" subtitle="Verifying authentication status...">
        <PageLoader title="Loading Clerk session" subtitle="Checking your current sign-in status." />
      </AuthLayout>
    );
  }

  if (isConfigured && isSignedIn) {
    return <Navigate to={needsRegistration ? "/registering" : "/dashboard"} replace />;
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in with your email or Google account to access your Hoplink workspace."
    >
      {!isConfigured ? (
        <ErrorState
          variant="unavailable"
          title="Clerk publishable key not configured"
          message="Set VITE_CLERK_PUBLISHABLE_KEY in your .env.local file to enable Clerk SignIn, Google authentication, and session management."
        />
      ) : (
        <div className="space-y-4">
          <SignIn
            appearance={clerkAppearance}
            routing="path"
            path="/auth/sign-in"
            signUpUrl="/auth/sign-up"
            forceRedirectUrl="/dashboard"
            fallbackRedirectUrl="/dashboard"
          />
          <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
            <Link to="/auth/forgot-password" className="hl-inline-link">
              Forgot password?
            </Link>
            <span>Secured by Clerk</span>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
