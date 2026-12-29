import { useNavigate } from "react-router";
import { useAuth } from "@clerk/react";
import { Box, Button, Chip, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import PushPinRoundedIcon from "@mui/icons-material/PushPinRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import iconLogo from "@/assets/icon-logo.png";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { MetaDate } from "@/components/common/MetaDate";

const CAPABILITIES = [
  {
    icon: SwapHorizRoundedIcon,
    title: "Dynamic destinations",
    description:
      "Update where a dynamic short link points at any time while keeping the exact same shared URL.",
  },
  {
    icon: VisibilityOffRoundedIcon,
    title: "Privacy toggle",
    description:
      "Choose per-link privacy settings when creating or managing links so you stay in control of visibility.",
  },
  {
    icon: InsightsRoundedIcon,
    title: "Honest click totals",
    description:
      "Track cumulative clicks on every link directly from your workspace without noisy fluff or guesswork.",
  },
  {
    icon: VerifiedUserRoundedIcon,
    title: "Clerk-secured access",
    description:
      "Protect your workspace with email/password authentication, email verification, or Google sign-in.",
  },
];

export default function HomePage() {
  const { isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();

  const primaryLabel = isLoaded && isSignedIn ? "Go to dashboard" : "Sign in";
  const primaryTarget = isLoaded && isSignedIn ? "/dashboard" : "/sign-in";

  return (
    <>
      <MetaDate
        title="HopLink — Short links. More control"
        description="Create short links with more control. Manage your URLs, update destinations anytime, and keep your links organized with HopLink."
        image="https://github.com/Itx-AliHassan/Hoplink/blob/main/src/assets/Full-logo.png?raw=true"
        url="https://hoplink.netlify.app/"
      />

      <main className="bg-bg-default">
        {/* Hero */}
        <section className="hl-amber-glow relative overflow-hidden border-b border-border-default/60">
          <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-1.5">
              <img src={iconLogo} alt="" aria-hidden="true" className="h-4 w-4 object-contain" />
              <span className="text-xs font-semibold tracking-wide text-amber-300 uppercase">
                {SITE_CONFIG.tagline}
              </span>
            </div>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.35rem", sm: "3.5rem", md: "4.25rem" },
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                maxWidth: "16ch",
              }}
            >
              <span className="text-text-primary">One short link.</span>{" "}
              <span className="hl-text-gradient">Change where it goes.</span>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                mt: 3,
                maxWidth: "54ch",
                color: "text.secondary",
                fontSize: { xs: "1rem", sm: "1.125rem" },
                lineHeight: 1.65,
              }}
            >
              HopLink gives you clean short links with a clear choice: lock a static destination
              forever, or create a dynamic link you can reroute anytime without republishing it.
            </Typography>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="contained"
                color="primary"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() => navigate(primaryTarget)}
                sx={{ px: 3.5, py: 1.4 }}
              >
                {primaryLabel}
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate("/about")}
                sx={{ px: 3, py: 1.4 }}
              >
                How it works
              </Button>
            </div>
          </div>
        </section>

        {/* Static vs Dynamic */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-12 text-center">
            <Typography
              variant="overline"
              sx={{ color: "primary.light", fontWeight: 700, letterSpacing: "0.12em" }}
            >
              Two Link Modes
            </Typography>
            <Typography
              variant="h2"
              sx={{
                mt: 1,
                fontSize: { xs: "1.75rem", sm: "2.25rem" },
                fontWeight: 700,
                letterSpacing: "-0.025em",
              }}
            >
              Built around intentional link control
            </Typography>
            <Typography variant="body2" sx={{ mt: 1.5, color: "text.secondary", maxWidth: "52ch", mx: "auto" }}>
              Choose the right behavior the moment you create a link. HopLink enforces the distinction
              clearly so permanent URLs stay permanent and flexible URLs stay editable.
            </Typography>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Dynamic Card */}
            <Box className="hl-surface-card relative flex flex-col border-amber-400/30 p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/12 text-amber-300">
                  <SwapHorizRoundedIcon />
                </div>
                <Chip label="Editable" color="primary" size="small" />
              </div>
              <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary" }}>
                Dynamic Links
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, color: "text.secondary", lineHeight: 1.65 }}>
                Ideal for bios, printed QR codes, campaigns, and docs that evolve over time. Change
                the destination URL without changing the short link itself.
              </Typography>
              <ul className="mt-6 flex flex-col gap-2.5 text-sm text-text-secondary">
                {[
                  "Update the destination URL anytime",
                  "Keep the same generated short code",
                  "Preserve cumulative click totals across updates",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircleRoundedIcon
                      sx={{ fontSize: 18, color: "primary.light", mt: "2px", flexShrink: 0 }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Box>

            {/* Static Card */}
            <Box className="hl-surface-card flex flex-col p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-silver-main/20 bg-silver-main/10 text-silver-light">
                  <PushPinRoundedIcon />
                </div>
                <Chip label="Fixed" color="secondary" size="small" />
              </div>
              <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary" }}>
                Static Links
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, color: "text.secondary", lineHeight: 1.65 }}>
                Designed for permanent references where trust and immutability matter. Once created,
                a static link&apos;s destination URL cannot be modified.
              </Typography>
              <ul className="mt-6 flex flex-col gap-2.5 text-sm text-text-secondary">
                {[
                  "Destination stays permanently locked",
                  "Safe for archival docs and citations",
                  "Simple management with delete & click totals",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <LockRoundedIcon
                      sx={{ fontSize: 17, color: "secondary.main", mt: "2px", flexShrink: 0 }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Box>
          </div>
        </section>

        {/* Capabilities */}
        <section className="border-t border-border-default/70 bg-bg-sidebar/50">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="mb-12 text-center">
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "1.75rem", sm: "2.25rem" },
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                }}
              >
                Everything you need, nothing you don&apos;t
              </Typography>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <Box
                    key={item.title}
                    className="hl-surface-card p-5 transition-colors hover:border-border-hover"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10 text-amber-300">
                      <Icon fontSize="small" />
                    </div>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "text.primary" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1, color: "text.secondary", lineHeight: 1.6 }}>
                      {item.description}
                    </Typography>
                  </Box>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <Box className="hl-amber-glow hl-surface-card flex flex-col items-center border-amber-400/25 px-6 py-14 text-center sm:px-10">
            <img
              src={iconLogo}
              alt=""
              aria-hidden="true"
              className="mb-5 h-12 w-12 object-contain"
            />
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: "1.6rem", sm: "2.1rem" },
                fontWeight: 700,
                letterSpacing: "-0.025em",
              }}
            >
              Take control of your short links
            </Typography>
            <Typography variant="body2" sx={{ mt: 1.5, maxWidth: "46ch", color: "text.secondary" }}>
              {isLoaded && isSignedIn
                ? "Your workspace is ready. Jump back in to create, search, and update your links."
                : "Sign in to manage static and dynamic links from one focused dark workspace."}
            </Typography>
            <Button
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => navigate(primaryTarget)}
              sx={{ mt: 4, px: 3.5, py: 1.35 }}
            >
              {primaryLabel}
            </Button>
          </Box>
        </section>
      </main>
    </>
  );
}
