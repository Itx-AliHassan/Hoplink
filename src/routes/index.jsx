import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import PublicLayout from "../layouts/PublicLayout.jsx";
import LandingPage from "../pages/landing/landing.jsx";
import { PageLoader } from "../components/common/Loader.jsx";
import AuthRoutes from "./authRoutes.jsx";
import AppRoutes from "./appRoutes.jsx";

const FeaturesPage = lazy(() => import("../pages/features/features.jsx"));
const HowItWorksPage = lazy(() => import("../pages/how-it-works/howItWorks.jsx"));
const PricingPage = lazy(() => import("../pages/pricing/pricing.jsx"));
const ContactPage = lazy(() => import("../pages/contact/contact.jsx"));
const PrivacyPage = lazy(() => import("../pages/legal/privacy.jsx"));
const TermsPage = lazy(() => import("../pages/legal/terms.jsx"));
const RedirectPage = lazy(() => import("../pages/redirect/redirect.jsx"));
const NotFoundPage = lazy(() => import("../pages/errors/notFound.jsx"));
const ServerErrorPage = lazy(() => import("../pages/errors/serverError.jsx"));
const ServiceUnavailablePage = lazy(() => import("../pages/errors/serviceUnavailable.jsx"));

function lazyPage(element) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#090B0A]">
          <PageLoader title="Loading page" subtitle="Preparing Hoplink content." />
        </div>
      }
    >
      {element}
    </Suspense>
  );
}

export default function RootRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/features" element={lazyPage(<FeaturesPage />)} />
        <Route path="/how-it-works" element={lazyPage(<HowItWorksPage />)} />
        <Route path="/pricing" element={lazyPage(<PricingPage />)} />
        <Route path="/contact" element={lazyPage(<ContactPage />)} />
        <Route path="/privacy" element={lazyPage(<PrivacyPage />)} />
        <Route path="/terms" element={lazyPage(<TermsPage />)} />
      </Route>

      {AuthRoutes()}
      {AppRoutes()}

      <Route path="/r/:shortCode" element={lazyPage(<RedirectPage />)} />
      <Route path="/error" element={lazyPage(<ServerErrorPage />)} />
      <Route path="/unavailable" element={lazyPage(<ServiceUnavailablePage />)} />
      <Route path="*" element={lazyPage(<NotFoundPage />)} />
    </Routes>
  );
}
