import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@clerk/react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { toast } from "react-hot-toast";
import { ButtonLink, ErrorState, Logo, Loader } from "../../components/common";
import { getErrorMessage } from "../../lib/utils";
import { getProfile, registerUser } from "../../services/userService";
import usePageMetadata from "../../hooks/usePageMetadata";

function getSafeNext(search) {
  const value = new URLSearchParams(search).get("next");
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/dashboard";
}

export default function RegisteringPage() {
  usePageMetadata("Setting up your account", "Hoplink is synchronizing your Clerk account with the application profile.");
  const { isLoaded, isSignedIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const attempted = useRef(false);
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");
  const next = getSafeNext(location.search);

  const synchronize = useCallback(async () => {
    if (!isLoaded || !isSignedIn || attempted.current) return;
    attempted.current = true;
    setStatus("loading");
    setMessage("");
    try {
      try {
        await getProfile();
        navigate(next, { replace: true });
        return;
      } catch (error) {
        if (error?.response?.status !== 404) throw error;
      }
      await registerUser();
      toast.success("Your Hoplink workspace is ready.");
      setStatus("success");
      navigate(next, { replace: true });
    } catch (error) {
      attempted.current = false;
      setStatus("error");
      setMessage(getErrorMessage(error, "We couldn’t finish setting up your account."));
    }
  }, [isLoaded, isSignedIn, navigate, next]);

  useEffect(() => {
    void Promise.resolve().then(synchronize);
  }, [synchronize]);

  if (isLoaded && !isSignedIn) return <Navigate replace to="/auth/sign-in" />;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5" id="main-content">
      <div className="w-full max-w-[460px] text-center">
        <Logo className="mx-auto w-fit" />
        {status === "loading" && (
          <>
            <div className="mx-auto mt-12 grid size-14 place-items-center rounded-2xl border border-[#26332B] bg-[#111613]">
              <span className="size-6 animate-spin rounded-full border-2 border-[#26332B] border-t-[#22C55E]" />
            </div>
            <h1 className="mt-6 text-2xl font-semibold tracking-[-0.04em] text-[#F5F5F5]">Setting up your workspace</h1>
            <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">We’re syncing your Clerk account with Hoplink. This only takes a moment.</p>
            {!isLoaded && <Loader label="Checking your session" />}
          </>
        )}
        {status === "success" && <p className="mt-8 text-sm text-[#22C55E]">Workspace ready. Taking you to Hoplink…</p>}
        {status === "error" && (
          <div className="mt-10 text-left">
            <ErrorState
              title="Your account wasn’t synced"
              message={message}
              onRetry={synchronize}
              action={<ButtonLink to="/" variant="quiet">Return home</ButtonLink>}
            />
          </div>
        )}
      </div>
    </main>
  );
}
