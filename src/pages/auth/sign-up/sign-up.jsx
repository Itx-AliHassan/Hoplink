import { useEffect } from "react";
import { Navigate, useSearchParams } from "react-router";
import { SignUp } from "@clerk/react";
import AuthLayout from "../../../layouts/AuthLayout.jsx";
import ErrorState from "../../../components/common/ErrorState.jsx";
import { PageLoader } from "../../../components/common/Loader.jsx";
import { useClerkConfig } from "../../../context/contexts.jsx";
import useUserProfile from "../../../hooks/useUser.jsx";
import usePageMetadata from "../../../hooks/usePageMetadata.jsx";
import { clerkAppearance } from "../../../lib/clerkTheme.jsx";
import { httpUrlSchema } from "../../../lib/schema.js";

export default function SignUpPage() {
  usePageMetadata("Create Account", "Create a Hoplink account with Clerk to build and control dynamic short links.");
  const { isConfigured } = useClerkConfig();
  const { isAuthLoaded, isSignedIn, needsRegistration } = useUserProfile();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const pending = searchParams.get("pendingUrl");
    if (pending && httpUrlSchema.safeParse(pending).success) {
      try {
        window.sessionStorage.setItem("hoplink_pending_url", pending);
      } catch {
        // Ignore storage errors in restricted environments
      }
    }
  }, [searchParams]);

  if (isConfigured && !isAuthLoaded) {
    return (
      <AuthLayout title="Create your account" subtitle="Preparing Clerk registration...">
        <PageLoader title="Loading Clerk registration" subtitle="Initializing authentication provider." />
      </AuthLayout>
    );
  }

  if (isConfigured && isSignedIn) {
    return <Navigate to={needsRegistration ? "/registering" : "/dashboard"} replace />;
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Register with Clerk or Google, then synchronize your Hoplink workspace."
    >
      {!isConfigured ? (
        <ErrorState
          variant="unavailable"
          title="Clerk publishable key not configured"
          message="Set VITE_CLERK_PUBLISHABLE_KEY in your .env.local file to enable Clerk registration and Google sign-in."
        />
      ) : (
        <SignUp
          appearance={clerkAppearance}
          routing="path"
          path="/auth/sign-up"
          signInUrl="/auth/sign-in"
          forceRedirectUrl="/registering"
          fallbackRedirectUrl="/registering"
        />
      )}
    </AuthLayout>
  );
}
