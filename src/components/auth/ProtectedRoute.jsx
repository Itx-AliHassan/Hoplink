import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "@clerk/react";
import LoadingScreen from "@/components/common/LoadingScreen";

export default function ProtectedRoute() {
  const { isLoaded, isSignedIn } = useAuth();
  const location = useLocation();

  if (!isLoaded) {
    return <LoadingScreen label="Checking your session…" />;
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
