import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import { animate } from "animejs";
import Logo from "../../components/common/Logo.jsx";
import Button from "../../components/common/Button.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";
import { getRedirectEndpoint } from "../../services/linkService.jsx";
import { prefersReducedMotion } from "../../lib/utils.jsx";

export default function RedirectPage() {
  const { shortCode } = useParams();
  const isValidCode = Boolean(shortCode && /^[A-Za-z0-9_-]{2,64}$/.test(shortCode));

  usePageMetadata(
    isValidCode ? `Redirecting (${shortCode})` : "Invalid Short Link",
    "Redirecting you through Hoplink to your destination URL."
  );

  const [redirectFailed, setRedirectFailed] = useState(false);
  const pulseRef = useRef(null);
  const targetEndpoint = isValidCode ? getRedirectEndpoint(shortCode) : "";

  useEffect(() => {
    if (!pulseRef.current || prefersReducedMotion() || !isValidCode) return;
    const anim = animate(pulseRef.current, {
      translateX: [-6, 6, -6],
      duration: 1200,
      loop: true,
      ease: "inOutSine",
    });
    return () => anim?.pause?.();
  }, [isValidCode]);

  useEffect(() => {
    if (!isValidCode || !targetEndpoint) return undefined;
    let cancelled = false;
    try {
      window.location.assign(targetEndpoint);
    } catch {
      queueMicrotask(() => {
        if (!cancelled) setRedirectFailed(true);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [isValidCode, targetEndpoint]);

  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 py-16 text-[#F5F5F5]"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#26332B] bg-[#111613] p-7 text-center">
        <div className="flex justify-center">
          <Logo to="/" size="md" />
        </div>

        {!isValidCode ? (
          <div className="mt-7 text-left">
            <ErrorState
              title="Invalid short link code"
              message="The requested Hoplink short code is missing or formatted improperly."
              action={
                <Button to="/" variant="primary" size="sm">
                  Back to Hoplink
                </Button>
              }
            />
          </div>
        ) : redirectFailed ? (
          <div className="mt-7 text-left">
            <ErrorState
              title="Automatic redirect blocked"
              message="Your browser prevented automatic navigation to the Hoplink redirect endpoint."
              action={
                <Button
                  href={targetEndpoint}
                  variant="primary"
                  size="sm"
                  trailingIcon={<OpenInNewRoundedIcon sx={{ fontSize: 15 }} />}
                >
                  Continue manually
                </Button>
              }
            />
          </div>
        ) : (
          <div className="mt-8 space-y-5" role="status" aria-live="polite">
            <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-4 py-2 text-[#22C55E]">
              <span ref={pulseRef} className="inline-flex items-center">
                <SwapHorizRoundedIcon fontSize="small" />
              </span>
              <span className="font-mono text-xs font-semibold">/r/{shortCode}</span>
            </div>

            <div>
              <h1 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">
                Redirecting you now
              </h1>
              <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                Handing off to the Hoplink redirect server to resolve the active destination.
              </p>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-[#0D110F]">
              <div className="h-full w-2/3 animate-pulse rounded-full bg-[#22C55E]" />
            </div>

            <div className="pt-2">
              <Button
                href={targetEndpoint}
                variant="secondary"
                size="sm"
                trailingIcon={<OpenInNewRoundedIcon sx={{ fontSize: 15 }} />}
              >
                Open destination directly
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
