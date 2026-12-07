import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import SyncRoundedIcon from "@mui/icons-material/SyncRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { animate } from "animejs";
import toast from "react-hot-toast";
import Logo from "../../components/common/Logo.jsx";
import Button from "../../components/common/Button.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import { PageLoader } from "../../components/common/Loader.jsx";
import { useClerkConfig } from "../../context/contexts.jsx";
import useUserProfile from "../../hooks/useUser.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";
import { getUserProfile, registerUser } from "../../services/userService.jsx";
import { getApiErrorMessage, prefersReducedMotion } from "../../lib/utils.jsx";

export default function RegisteringPage() {
  usePageMetadata(
    "Synchronizing Account",
    "Synchronizing your Clerk authentication with your Hoplink backend profile."
  );

  const navigate = useNavigate();
  const { isConfigured } = useClerkConfig();
  const {
    isAuthLoaded,
    isSignedIn,
    backendUser,
    setBackendUser,
    setNeedsRegistration,
    refreshProfile,
  } = useUserProfile();

  const [status, setStatus] = useState("checking"); // checking | registering | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const inFlightRef = useRef(false);
  const completedRef = useRef(false);
  const spinnerRef = useRef(null);

  useEffect(() => {
    if (!spinnerRef.current || prefersReducedMotion() || status === "success" || status === "error") {
      return;
    }
    const anim = animate(spinnerRef.current, {
      rotate: 360,
      duration: 1400,
      loop: true,
      ease: "linear",
    });
    return () => anim?.pause?.();
  }, [status]);

  const synchronizeAccount = useCallback(async () => {
    if (!isConfigured || !isAuthLoaded || !isSignedIn) return;
    if (inFlightRef.current || completedRef.current) return;

    inFlightRef.current = true;
    setErrorMessage("");
    setStatus("checking");

    try {
      // 1. Check whether backend profile already exists so we do not repeatedly register existing users
      try {
        const existing = await getUserProfile();
        if (existing?.user) {
          completedRef.current = true;
          setBackendUser(existing.user);
          setNeedsRegistration(false);
          setStatus("success");
          window.setTimeout(() => navigate("/dashboard", { replace: true }), 450);
          return;
        }
      } catch (profileErr) {
        const httpStatus = profileErr?.response?.status;
        if (httpStatus && httpStatus !== 404) {
          throw profileErr;
        }
        if (!httpStatus) {
          throw profileErr;
        }
      }

      // 2. No backend profile found (404): call POST /api/user/register-user with NO body
      setStatus("registering");
      const registered = await registerUser();
      if (registered?.user) {
        setBackendUser(registered.user);
      } else {
        await refreshProfile();
      }
      setNeedsRegistration(false);
      completedRef.current = true;
      setStatus("success");
      toast.success("Account synchronized with Hoplink.");
      window.setTimeout(() => navigate("/dashboard", { replace: true }), 650);
    } catch (error) {
      const msg = getApiErrorMessage(
        error,
        "Unable to synchronize your account with the Hoplink backend."
      );
      setErrorMessage(msg);
      setStatus("error");
    } finally {
      inFlightRef.current = false;
    }
  }, [
    isConfigured,
    isAuthLoaded,
    isSignedIn,
    navigate,
    refreshProfile,
    setBackendUser,
    setNeedsRegistration,
  ]);

  useEffect(() => {
    if (!isConfigured || !isAuthLoaded || !isSignedIn) return;
    if (backendUser && !completedRef.current) {
      completedRef.current = true;
      setNeedsRegistration(false);
      setStatus("success");
      const timer = window.setTimeout(() => navigate("/dashboard", { replace: true }), 350);
      return () => window.clearTimeout(timer);
    }
    synchronizeAccount();
  }, [isConfigured, isAuthLoaded, isSignedIn, backendUser, navigate, setNeedsRegistration, synchronizeAccount]);

  if (!isConfigured) {
    return (
      <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#090B0A] px-5 py-16">
        <div className="w-full max-w-lg space-y-6">
          <Logo to="/" size="md" />
          <ErrorState
            variant="unavailable"
            title="Clerk configuration required"
            message="Configure VITE_CLERK_PUBLISHABLE_KEY in your environment before running registration synchronization."
            action={<Button to="/" variant="secondary" size="sm">Return Home</Button>}
          />
        </div>
      </main>
    );
  }

  if (!isAuthLoaded) {
    return (
      <main id="main-content" className="min-h-screen bg-[#090B0A]">
        <PageLoader title="Checking Clerk authentication" subtitle="Preparing account synchronization." />
      </main>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 py-16"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#26332B] bg-[#111613] p-6 sm:p-8">
        <Logo to="/" size="md" />

        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
            Account synchronization
          </p>

          {status === "error" ? (
            <div className="mt-4 space-y-5">
              <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                Synchronization paused
              </h1>
              <ErrorState
                title="Could not finish setting up your profile"
                message={errorMessage}
                onRetry={() => {
                  completedRef.current = false;
                  synchronizeAccount();
                }}
                retryLabel="Retry synchronization"
                action={
                  <Button to="/" variant="ghost" size="sm">
                    Home
                  </Button>
                }
              />
            </div>
          ) : status === "success" ? (
            <div className="mt-4 space-y-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#22C55E]/15 text-[#22C55E]">
                  <CheckCircleRoundedIcon />
                </span>
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    Workspace ready
                  </h1>
                  <p className="text-sm text-[#A1A1AA]">
                    Your Clerk account is synced with Hoplink. Redirecting to dashboard...
                  </p>
                </div>
              </div>
              <Button
                to="/dashboard"
                variant="primary"
                size="md"
                trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
              >
                Continue to Dashboard
              </Button>
            </div>
          ) : (
            <div className="mt-4 space-y-5" role="status" aria-live="polite">
              <div className="flex items-center gap-4">
                <span
                  ref={spinnerRef}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]"
                >
                  <SyncRoundedIcon />
                </span>
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    {status === "checking"
                      ? "Checking your Hoplink profile"
                      : "Registering your workspace account"}
                  </h1>
                  <p className="mt-1 text-sm text-[#A1A1AA]">
                    {status === "checking"
                      ? "Verifying whether your MongoDB profile is already provisioned."
                      : "Creating your profile with your authenticated Clerk session token."}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 rounded-xl border border-[#26332B] bg-[#0D110F] p-4 text-xs">
                <div className="flex items-center justify-between text-[#F5F5F5]">
                  <span>1. Clerk session verified</span>
                  <span className="font-medium text-[#22C55E]">Done</span>
                </div>
                <div className="flex items-center justify-between text-[#A1A1AA]">
                  <span>2. Synchronizing backend profile</span>
                  <span className="font-medium text-[#22C55E]">In progress</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
