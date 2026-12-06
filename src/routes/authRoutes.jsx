import { Navigate, Route, Routes, useLocation } from "react-router";
import { useAuth } from "@clerk/react";
import { Loader } from "../components/common";
import ForgotPasswordPage from "../pages/auth/forgot-password";
import SignInPage from "../pages/auth/sign-in/sign-in";
import SignUpPage from "../pages/auth/sign-up/sign-up";
import UnauthorizedPage from "../pages/auth/unauthorized";

export function AuthRoutes() {
  const { isLoaded, isSignedIn } = useAuth();
  const location = useLocation();
  if (!isLoaded) return <Loader full label="Checking your account" />;
  if (isSignedIn) {
    const params = new URLSearchParams(location.search);
    const sourceUrl = params.get("url");
    const next = sourceUrl
      ? `/links?create=1&url=${encodeURIComponent(sourceUrl)}${params.has("dynamic") ? `&dynamic=${encodeURIComponent(params.get("dynamic"))}` : ""}${params.has("private") ? `&private=${encodeURIComponent(params.get("private"))}` : ""}`
      : "/dashboard";
    return <Navigate replace to={`/registering?next=${encodeURIComponent(next)}`} />;
  }
  return (
    <Routes>
      <Route path="sign-in" element={<SignInPage />} />
      <Route path="sign-up" element={<SignUpPage />} />
      <Route path="forgot-password" element={<ForgotPasswordPage />} />
      <Route path="password-recovery" element={<ForgotPasswordPage />} />
      <Route path="unauthorized" element={<UnauthorizedPage />} />
      <Route index element={<Navigate replace to="/auth/sign-in" />} />
      <Route path="*" element={<Navigate replace to="/auth/sign-in" />} />
    </Routes>
  );
}
