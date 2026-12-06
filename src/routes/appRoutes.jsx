import { Navigate, Outlet, Route, Routes } from "react-router";
import { useAuth } from "@clerk/react";
import { AppLayout } from "../components/dashboard";
import { Loader } from "../components/common";
import { AnalyticsPage, DashboardPage, LinkAnalyticsPage, LinksPage, SettingsPage } from "../pages/app";
import { NotFoundPage } from "../pages/utility";

function ProtectedRoutes() {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) return <Loader full label="Checking your session" />;
  if (!isSignedIn) return <Navigate replace to="/auth/sign-in" />;
  return <Outlet />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<ProtectedRoutes />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/links" element={<LinksPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/analytics/:shortCode" element={<LinkAnalyticsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
