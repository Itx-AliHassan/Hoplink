import { Navigate, Outlet } from "react-router";
import { useAuth } from "@clerk/react";
import LoadingScreen from "@/components/common/LoadingScreen";

export default function GuestOnlyRoute() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <LoadingScreen label="Preparing authentication…" />;
  }

  if (isSignedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
