import { Route, Routes } from "react-router";
import { Toaster } from "react-hot-toast";
import PublicLayout from "@/components/layout/PublicLayout";
import AuthLayout from "@/components/layout/AuthLayout";
import AppLayout from "@/components/layout/AppLayout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import GuestOnlyRoute from "@/components/auth/GuestOnlyRoute";
import PageHeader from "@/components/common/PageHeader";
import SignInPage from "@/pages/auth/SignInPage";
import SignUpPage from "@/pages/auth/SignUpPage";
import SSOCallbackPage from "@/pages/auth/SSOCallbackPage";
import { colors } from "@/components/theme";

function PhasePlaceholder({ title, phase }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader title={title} subtitle={`Scheduled for ${phase}. Foundation shell is active.`} />
    </section>
  );
}

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3800,
          style: {
            background: colors.background.elevated,
            color: colors.text.primary,
            border: `1px solid ${colors.border.default}`,
            borderRadius: "10px",
            fontSize: "0.875rem",
          },
          success: {
            iconTheme: {
              primary: colors.success.main,
              secondary: colors.background.elevated,
            },
          },
          error: {
            iconTheme: {
              primary: colors.error.main,
              secondary: colors.background.elevated,
            },
          },
        }}
      />

      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<PhasePlaceholder title="HopLink Home" phase="Phase 3" />} />
          <Route path="/about" element={<PhasePlaceholder title="About HopLink" phase="Phase 3" />} />
          <Route path="/contact" element={<PhasePlaceholder title="Contact Developer" phase="Phase 3" />} />
          <Route path="*" element={<PhasePlaceholder title="404 — Page Not Found" phase="Phase 3" />} />
        </Route>

        {/* Public Short-Link Redirect */}
        <Route
          path="/r/:shortCode"
          element={<PhasePlaceholder title="Redirecting…" phase="Phase 3" />}
        />

        {/* Guest-Only Auth Routes */}
        <Route element={<GuestOnlyRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
          </Route>
        </Route>

        {/* Clerk OAuth Callback */}
        <Route path="/sso-callback" element={<SSOCallbackPage />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<PhasePlaceholder title="Dashboard" phase="Phase 4" />} />
            <Route path="/links" element={<PhasePlaceholder title="My Links" phase="Phase 5" />} />
            <Route path="/analytics" element={<PhasePlaceholder title="Analytics" phase="Phase 6" />} />
            <Route path="/settings" element={<PhasePlaceholder title="Settings" phase="Phase 6" />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
