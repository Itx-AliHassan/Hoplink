import { useEffect } from "react";
import { ClerkProvider, useAuth } from "@clerk/react";
import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router";
import { setTokenProvider } from "./services/api";
import { SetupRequiredPage } from "./pages/utility";
import RegisteringPage from "./pages/registering/registering";
import { AuthRoutes } from "./routes/authRoutes";
import { AppRoutes } from "./routes/appRoutes";

function TokenBridge() {
  const { getToken } = useAuth();
  useEffect(() => {
    setTokenProvider(() => getToken());
    return () => setTokenProvider(null);
  }, [getToken]);
  return null;
}

function AuthenticatedRoutes() {
  return (
    <>
      <TokenBridge />
      <Routes>
        <Route path="/auth/*" element={<AuthRoutes />} />
        <Route path="/registering" element={<RegisteringPage />} />
        <Route path="/unauthorized" element={<Navigate replace to="/auth/unauthorized" />} />
        <Route element={<AppRoutes />} />
      </Routes>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#171D19",
            border: "1px solid #26332B",
            color: "#F5F5F5",
            fontSize: "13px",
          },
          success: { iconTheme: { primary: "#22C55E", secondary: "#090B0A" } },
        }}
      />
    </>
  );
}

export default function AuthenticatedApp() {
  const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
  if (!publishableKey) return <SetupRequiredPage />;
  return (
    <ClerkProvider
      publishableKey={publishableKey}
      signInUrl="/auth/sign-in"
      signUpUrl="/auth/sign-up"
      signInForceRedirectUrl="/registering"
      signUpForceRedirectUrl="/registering"
    >
      <AuthenticatedRoutes />
    </ClerkProvider>
  );
}
