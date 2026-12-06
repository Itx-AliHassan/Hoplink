import { Route, Routes } from "react-router";
import { PublicLayout } from "./layouts";
import { LandingPage, FeaturesPage, HowItWorksPage, PricingPage, ContactPage } from "./pages/public";
import {
  LegalPage,
  NotFoundPage,
  RedirectPage,
  ServiceUnavailablePage,
  ServerErrorPage,
} from "./pages/utility";

export default function PublicApp() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="features" element={<FeaturesPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<LegalPage kind="privacy" />} />
        <Route path="terms" element={<LegalPage kind="terms" />} />
      </Route>
      <Route path="/r/:shortCode" element={<RedirectPage />} />
      <Route path="/service-unavailable" element={<ServiceUnavailablePage />} />
      <Route path="/server-error" element={<ServerErrorPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
