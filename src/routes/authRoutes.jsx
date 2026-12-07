import { lazy, Suspense } from "react";
import { Route } from "react-router";
import { PageLoader } from "../components/common/Loader.jsx";

const SignInPage = lazy(() => import("../pages/auth/sign-in/sign-in.jsx"));
const SignUpPage = lazy(() => import("../pages/auth/sign-up/sign-up.jsx"));
const ForgotPasswordPage = lazy(() => import("../pages/auth/forgot-password.jsx"));
const SSOCallbackPage = lazy(() => import("../pages/auth/sso-callback.jsx"));
const UnauthorizedPage = lazy(() => import("../pages/auth/unauthorized.jsx"));
const RegisteringPage = lazy(() => import("../pages/registering/registering.jsx"));

function withSuspense(element) {
  return (
    <Suspense
      fallback={
        <main id="main-content" className="min-h-screen bg-[#090B0A]">
          <PageLoader title="Loading authentication" subtitle="Preparing Clerk authentication flow." />
        </main>
      }
    >
      {element}
    </Suspense>
  );
}

export default function AuthRoutes() {
  return (
    <>
      <Route path="/auth/sign-in/*" element={withSuspense(<SignInPage />)} />
      <Route path="/auth/sign-up/*" element={withSuspense(<SignUpPage />)} />
      <Route path="/auth/forgot-password" element={withSuspense(<ForgotPasswordPage />)} />
      <Route path="/auth/sso-callback" element={withSuspense(<SSOCallbackPage />)} />
      <Route path="/auth/unauthorized" element={withSuspense(<UnauthorizedPage />)} />
      <Route path="/registering" element={withSuspense(<RegisteringPage />)} />
    </>
  );
}
