import { lazy, Suspense } from "react";
import { useLocation } from "react-router";

const PublicApp = lazy(() => import("../PublicApp"));
const AuthenticatedApp = lazy(() => import("../AuthenticatedApp"));
const privateRoots = ["/dashboard", "/links", "/analytics", "/settings"];

function requiresAuthentication(pathname) {
  return pathname.startsWith("/auth")
    || pathname === "/registering"
    || pathname === "/unauthorized"
    || privateRoots.some((root) => pathname === root || pathname.startsWith(`${root}/`));
}

export default function AppRoutesRoot() {
  const { pathname } = useLocation();
  const PageTree = requiresAuthentication(pathname) ? AuthenticatedApp : PublicApp;
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#090B0A]" role="status" aria-label="Loading Hoplink" />}>
      <PageTree />
    </Suspense>
  );
}
