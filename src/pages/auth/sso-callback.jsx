import { AuthenticateWithRedirectCallback } from "@clerk/react";
import AuthLayout from "../../layouts/AuthLayout.jsx";
import { PageLoader } from "../../components/common/Loader.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import { useClerkConfig } from "../../context/contexts.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

export default function SSOCallbackPage() {
  usePageMetadata("Completing Sign In", "Completing authentication callback with Clerk.");
  const { isConfigured } = useClerkConfig();

  return (
    <AuthLayout
      kicker="Authentication callback"
      title="Completing sign-in"
      subtitle="Finishing your Clerk session handoff."
    >
      {!isConfigured ? (
        <ErrorState
          variant="unavailable"
          title="Clerk is not configured"
          message="Set VITE_CLERK_PUBLISHABLE_KEY before completing SSO callbacks."
        />
      ) : (
        <>
          <PageLoader
            title="Verifying OAuth callback"
            subtitle="Please wait while Clerk finishes authenticating your account."
          />
          <AuthenticateWithRedirectCallback
            signInForceRedirectUrl="/dashboard"
            signUpForceRedirectUrl="/registering"
          />
        </>
      )}
    </AuthLayout>
  );
}
