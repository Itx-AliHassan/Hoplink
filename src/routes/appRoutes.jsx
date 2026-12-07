import { lazy, Suspense } from "react";
import { Navigate, Route } from "react-router";
import { PageLoader } from "../components/common/Loader.jsx";
import ErrorState from "../components/common/ErrorState.jsx";
import Button from "../components/common/Button.jsx";
import Logo from "../components/common/Logo.jsx";
import { useClerkConfig } from "../context/contexts.jsx";
import useUserProfile from "../hooks/useUser.jsx";

const AppLayout = lazy(() => import("../layouts/AppLayout.jsx"));
const DashboardPage = lazy(() => import("../pages/dashboard/dashboard.jsx"));
const LinksPage = lazy(() => import("../pages/links/links.jsx"));
const AnalyticsPage = lazy(() => import("../pages/analytics/analytics.jsx"));
const LinkAnalyticsPage = lazy(() => import("../pages/analytics/linkAnalytics.jsx"));
const SettingsPage = lazy(() => import("../pages/settings/settings.jsx"));

function withSuspense(element) {
  return (
    <Suspense
      fallback={
        <main id="main-content" className="min-h-screen bg-[#090B0A]">
          <PageLoader title="Loading workspace" subtitle="Preparing your Hoplink tools." />
        </main>
      }
    >
      {element}
    </Suspense>
  );
}

function ProtectedWorkspace({ children }) {
  const { isConfigured } = useClerkConfig();
  const {
    isAuthLoaded,
    isSignedIn,
    backendUser,
    profileLoading,
    profileError,
    needsRegistration,
    refreshProfile,
  } = useUserProfile();

  if (!isConfigured) {
    return (
      <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#090B0A] px-5 py-16">
        <div className="w-full max-w-lg space-y-6">
          <Logo to="/" size="md" />
          <ErrorState
            variant="unavailable"
            title="Authentication not configured"
            message="Set VITE_CLERK_PUBLISHABLE_KEY in your .env.local file to access protected workspace routes."
            action={<Button to="/" variant="secondary" size="sm">Back to Home</Button>}
          />
        </div>
      </main>
    );
  }

  if (!isAuthLoaded || (isSignedIn && profileLoading && !backendUser && !profileError)) {
    return (
      <main id="main-content" className="min-h-screen bg-[#090B0A]">
        <PageLoader
          title="Verifying workspace session"
          subtitle="Checking your Clerk session and synchronized Hoplink profile."
        />
      </main>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  if (needsRegistration) {
    return <Navigate to="/registering" replace />;
  }

  if (profileError && !backendUser) {
    return (
      <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#090B0A] px-5 py-16">
        <div className="w-full max-w-lg space-y-6">
          <Logo to="/" size="md" />
          <ErrorState
            variant="unavailable"
            title="Unable to verify your backend profile"
            message={profileError}
            onRetry={refreshProfile}
            retryLabel="Retry profile check"
            action={<Button to="/auth/unauthorized" variant="ghost" size="sm">Session info</Button>}
          />
        </div>
      </main>
    );
  }

  return children;
}

export default function AppRoutes() {
  return (
    <Route
      element={
        <ProtectedWorkspace>
          {withSuspense(<AppLayout />)}
        </ProtectedWorkspace>
      }
    >
      <Route path="/dashboard" element={withSuspense(<DashboardPage />)} />
      <Route path="/links" element={withSuspense(<LinksPage />)} />
      <Route path="/analytics" element={withSuspense(<AnalyticsPage />)} />
      <Route path="/analytics/:shortCode" element={withSuspense(<LinkAnalyticsPage />)} />
      <Route path="/settings/*" element={withSuspense(<SettingsPage />)} />
    </Route>
  );
}
