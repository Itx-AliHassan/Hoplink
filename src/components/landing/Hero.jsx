import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { animate, stagger } from "animejs";
import toast from "react-hot-toast";
import Button from "../common/Button.jsx";
import { httpUrlSchema } from "../../lib/schema.js";
import { buildPublicShortUrl, copyToClipboard, extractShortCode, getApiErrorMessage, prefersReducedMotion } from "../../lib/utils.jsx";
import useUserProfile from "../../hooks/useUser.jsx";
import useLinks from "../../hooks/useLinks.jsx";

const routePresets = [
  {
    id: "v1",
    label: "v1.0 Launch Docs",
    destination: "https://docs.acme-product.io/v1/quickstart",
    status: "Initial target",
  },
  {
    id: "v2",
    label: "v2.0 Release Notes",
    destination: "https://docs.acme-product.io/v2/migration-guide",
    status: "Rerouted live",
  },
  {
    id: "webinar",
    label: "Live Workshop Room",
    destination: "https://events.acme-product.io/live-session",
    status: "Rerouted live",
  },
];

export default function Hero() {
  const navigate = useNavigate();
  const { isSignedIn } = useUserProfile();
  const { createShortLink } = useLinks();

  const [urlInput, setUrlInput] = useState("");
  const [urlError, setUrlError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [createdShortUrl, setCreatedShortUrl] = useState("");
  const [copiedCreated, setCopiedCreated] = useState(false);
  const [activePresetIndex, setActivePresetIndex] = useState(1);

  const heroRef = useRef(null);
  const pulseDotRef = useRef(null);
  const destCardRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current || prefersReducedMotion()) return;
    const items = heroRef.current.querySelectorAll("[data-hero-reveal]");
    const introAnim = animate(items, {
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 520,
      delay: stagger(65),
      ease: "outCubic",
    });

    let pulseAnim;
    if (pulseDotRef.current) {
      pulseAnim = animate(pulseDotRef.current, {
        translateX: [0, 12, 0],
        opacity: [0.55, 1, 0.55],
        duration: 2400,
        loop: true,
        ease: "inOutSine",
      });
    }

    return () => {
      introAnim?.pause?.();
      pulseAnim?.pause?.();
    };
  }, []);

  function handlePresetSelect(index) {
    setActivePresetIndex(index);
    if (destCardRef.current && !prefersReducedMotion()) {
      animate(destCardRef.current, {
        opacity: [0.65, 1],
        translateY: [6, 0],
        duration: 260,
        ease: "outCubic",
      });
    }
  }

  async function handleShortenSubmit(event) {
    event.preventDefault();
    setUrlError("");
    setCreatedShortUrl("");

    const parsed = httpUrlSchema.safeParse(urlInput);
    if (!parsed.success) {
      setUrlError(parsed.error.issues[0]?.message || "Enter a valid HTTP or HTTPS URL");
      return;
    }

    if (!isSignedIn) {
      navigate(`/auth/sign-up?pendingUrl=${encodeURIComponent(parsed.data)}`);
      return;
    }

    setSubmitting(true);
    try {
      const result = await createShortLink({
        url: parsed.data,
        isDynamic: true,
        isPrivate: false,
      });
      const code = extractShortCode(result.link);
      const shortUrl = code ? buildPublicShortUrl(code) : result.link?.shortLink || "";
      setCreatedShortUrl(shortUrl);
      toast.success("Dynamic short link created.");
      setUrlInput("");
    } catch (error) {
      const message = getApiErrorMessage(error, "Could not create short link.");
      setUrlError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCreated() {
    if (!createdShortUrl) return;
    try {
      await copyToClipboard(createdShortUrl);
      setCopiedCreated(true);
      toast.success("Short link copied");
      window.setTimeout(() => setCopiedCreated(false), 1800);
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  }

  const activePreset = routePresets[activePresetIndex];

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-[#26332B] bg-[#090B0A]"
    >
      <div className="hl-grid-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1360px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14 lg:py-24">
        <div className="min-w-0">
          <div
            data-hero-reveal
            className="inline-flex items-center gap-2 rounded-full border border-[#26332B] bg-[#111613] px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA]"
          >
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
            <span>Dynamic URL routing without broken links</span>
          </div>

          <h1
            data-hero-reveal
            className="mt-6 text-4xl font-bold tracking-[-0.045em] text-[#F5F5F5] sm:text-6xl lg:text-[64px] lg:leading-[1.04]"
          >
            Short links.{" "}
            <span className="text-[#22C55E]">More control.</span>
          </h1>

          <p
            data-hero-reveal
            className="mt-5 max-w-xl text-base leading-7 text-[#A1A1AA] sm:text-lg"
          >
            Create a compact short address you only have to share once. When a launch document, campaign, or destination moves, reroute the link without changing the short URL.
          </p>

          <form
            data-hero-reveal
            onSubmit={handleShortenSubmit}
            noValidate
            className="mt-8 rounded-2xl border border-[#26332B] bg-[#111613] p-2.5 sm:p-3"
          >
            <label htmlFor="hero-url-input" className="sr-only">
              Destination URL to shorten
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <input
                id="hero-url-input"
                type="url"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (urlError) setUrlError("");
                }}
                placeholder="https://example.com/your-long-destination-url"
                aria-invalid={Boolean(urlError)}
                aria-describedby={urlError ? "hero-url-error" : undefined}
                className="min-h-[46px] flex-1 rounded-xl border border-[#26332B] bg-[#0D110F] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA] focus:border-[#22C55E] focus:outline-none"
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={submitting}
                trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />}
                className="min-h-[46px] shrink-0 px-5"
              >
                {isSignedIn ? "Shorten URL" : "Shorten & Sign Up"}
              </Button>
            </div>

            {urlError && (
              <p id="hero-url-error" role="alert" className="mt-2.5 px-1 text-xs font-medium text-[#EF4444]">
                {urlError}
              </p>
            )}

            {createdShortUrl && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22C55E]/40 bg-[#171D19] px-4 py-2.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#22C55E]">
                    Short link ready
                  </p>
                  <p className="truncate font-mono text-sm text-[#F5F5F5]">{createdShortUrl}</p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyCreated}
                  icon={
                    copiedCreated ? (
                      <CheckRoundedIcon sx={{ fontSize: 15 }} className="text-[#22C55E]" />
                    ) : (
                      <ContentCopyRoundedIcon sx={{ fontSize: 15 }} />
                    )
                  }
                >
                  {copiedCreated ? "Copied" : "Copy"}
                </Button>
              </div>
            )}
          </form>

          <div data-hero-reveal className="mt-6 flex flex-wrap items-center gap-4">
            <Button
              to={isSignedIn ? "/dashboard" : "/auth/sign-up"}
              variant="secondary"
              size="md"
            >
              {isSignedIn ? "Open Workspace" : "Create free account"}
            </Button>
            <Button
              to="/how-it-works"
              variant="ghost"
              size="md"
              trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
            >
              How dynamic routing works
            </Button>
          </div>
        </div>

        {/* Signature Product Preview: Fixed Address, Moving Destination */}
        <div
          data-hero-reveal
          aria-label="Interactive Hoplink routing preview"
          className="min-w-0 w-full rounded-2xl border border-[#26332B] bg-[#111613] p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26332B] pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                Product Preview
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#F5F5F5]">
                Interactive destination swap
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-2.5 py-1 text-[11px] font-medium text-[#22C55E]">
                <BoltRoundedIcon sx={{ fontSize: 14 }} />
                Dynamic
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#26332B] bg-[#171D19] px-2.5 py-1 text-[11px] font-medium text-[#A1A1AA]">
                <LockOutlinedIcon sx={{ fontSize: 13 }} />
                Flagged
              </span>
            </div>
          </div>

          {/* Preset switcher */}
          <div className="mt-5">
            <p className="text-xs text-[#A1A1AA]">
              Select a destination to preview how the short code stays locked:
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3" role="group" aria-label="Destination presets">
              {routePresets.map((preset, index) => {
                const isActive = index === activePresetIndex;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetSelect(index)}
                    aria-pressed={isActive}
                    className={
                      isActive
                        ? "hl-primary-action min-h-[40px] cursor-pointer rounded-xl border border-[#22C55E] bg-[#22C55E]/15 px-3 py-2 text-left text-xs font-semibold text-[#F5F5F5] hover:bg-[#22C55E]/25"
                        : "hl-primary-action min-h-[40px] cursor-pointer rounded-xl border border-[#26332B] bg-[#0D110F] px-3 py-2 text-left text-xs font-medium text-[#A1A1AA] hover:border-[#22C55E]/50 hover:bg-[#171D19] hover:text-[#F5F5F5]"
                    }
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fixed Short Code -> Rerouted Destination */}
          <div className="mt-6 space-y-3">
            <div className="rounded-xl border border-[#26332B] bg-[#0D110F] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">
                  1. Fixed short address (never changes)
                </span>
                <span className="font-mono text-[11px] text-[#22C55E]">LOCKED</span>
              </div>
              <p className="mt-1.5 font-mono text-base font-semibold text-[#F5F5F5]">
                hoplink.app/r/a8Kp2vQ
              </p>
            </div>

            <div className="flex items-center gap-3 px-2 py-1" aria-hidden="true">
              <div className="h-px flex-1 bg-[#26332B]" />
              <div className="inline-flex items-center gap-2 rounded-full border border-[#26332B] bg-[#171D19] px-3 py-1 text-xs text-[#22C55E]">
                <SwapHorizRoundedIcon sx={{ fontSize: 16 }} />
                <span ref={pulseDotRef} className="inline-block h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
              </div>
              <div className="h-px flex-1 bg-[#26332B]" />
            </div>

            <div
              ref={destCardRef}
              className="rounded-xl border border-[#22C55E]/50 bg-[#171D19] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">
                  2. Editable destination
                </span>
                <span className="text-[11px] font-medium text-[#22C55E]">
                  {activePreset.status}
                </span>
              </div>
              <p className="mt-1.5 truncate font-mono text-sm font-medium text-[#22C55E]">
                {activePreset.destination}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#26332B] pt-4 text-xs text-[#A1A1AA]">
            <span>Sample preview state</span>
            <span>Aggregate clicks tracked per short code</span>
          </div>
        </div>
      </div>
    </section>
  );
}
