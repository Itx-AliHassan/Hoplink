import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import { Toaster } from "react-hot-toast";
import PublicLayout from "@/components/layout/PublicLayout";
import AuthLayout from "@/components/layout/AuthLayout";
import AppLayout from "@/components/layout/AppLayout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import GuestOnlyRoute from "@/components/auth/GuestOnlyRoute";
import LoadingScreen from "@/components/common/LoadingScreen";
import HomePage from "@/pages/public/HomePage";
import { colors } from "@/components/theme";

const AboutPage = lazy(() => import("@/pages/public/AboutPage"));
const ContactPage = lazy(() => import("@/pages/public/ContactPage"));
const RedirectPage = lazy(() => import("@/pages/public/RedirectPage"));
const NotFoundPage = lazy(() => import("@/pages/public/NotFoundPage"));

const SignInPage = lazy(() => import("@/pages/auth/SignInPage"));
const SignUpPage = lazy(() => import("@/pages/auth/SignUpPage"));
const SSOCallbackPage = lazy(() => import("@/pages/auth/SSOCallbackPage"));

const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const LinksPage = lazy(() => import("@/pages/dashboard/LinksPage"));
const AnalyticsPage = lazy(() => import("@/pages/dashboard/AnalyticsPage"));
const SettingsPage = lazy(() => import("@/pages/dashboard/SettingsPage"));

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

      <Suspense fallback={<LoadingScreen label="Loading page…" />}>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Public Short-Link Redirect */}
          <Route path="/r/:shortCode" element={<RedirectPage />} />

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
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/links" element={<LinksPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
