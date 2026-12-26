import { useNavigate } from "react-router";
import { HandleSSOCallback } from "@clerk/react";
import toast from "react-hot-toast";
import LoadingScreen from "@/components/common/LoadingScreen";
import { registerUser } from "@/components/functions/userFunctions";

export default function SSOCallbackPage() {
  const navigate = useNavigate();

  const handleNavigateToApp = async ({ session, decorateUrl }) => {
    const needsRegister = sessionStorage.getItem("hoplink_needs_register") === "1";

    if (needsRegister) {
      sessionStorage.removeItem("hoplink_needs_register");
      try {
        const token = await session?.getToken?.();
        if (token) {
          await registerUser({ token });
        }
      } catch (err) {
        // Ignore already-registered conflicts so returning Google users proceed cleanly
        const status = err?.response?.status;
        if (status && status !== 409) {
          toast.error("Signed in, but workspace sync failed. You can refresh from the dashboard.");
        }
      }
    }

    const destination = decorateUrl("/dashboard");
    if (destination.startsWith("http")) {
      window.location.href = destination;
      return;
    }
    navigate(destination, { replace: true });
  };

  return (
    <div className="hl-amber-glow flex min-h-screen flex-col items-center justify-center bg-bg-default px-4">
      <LoadingScreen label="Completing Google sign-in…" fullScreen={false} />
      <div className="mt-4">
        <HandleSSOCallback
          navigateToApp={handleNavigateToApp}
          navigateToSignIn={() => navigate("/sign-in", { replace: true })}
          navigateToSignUp={() => navigate("/sign-up", { replace: true })}
        />
      </div>
    </div>
  );
}
