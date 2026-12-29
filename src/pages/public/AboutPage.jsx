import { useNavigate } from "react-router";
import { useAuth } from "@clerk/react";
import { Box, Button, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";
import PageHeader from "@/components/common/PageHeader";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { MetaDate } from "@/components/common/MetaDate";

const PRINCIPLES = [
  {
    icon: SwapHorizRoundedIcon,
    title: "Explicit link behavior",
    description:
      "Every link clearly declares whether it is Dynamic (editable destination) or Static (permanently locked). You never have to guess whether a shared URL can be changed later.",
  },
  {
    icon: SecurityRoundedIcon,
    title: "Clean security boundaries",
    description:
      "Account authentication is powered by Clerk, authenticated workspace requests require a session JWT, and public redirects resolve strictly through the dedicated redirect endpoint.",
  },
  {
    icon: FactCheckRoundedIcon,
    title: "Honest reporting",
    description:
      "HopLink V1 displays cumulative per-link click totals directly from the backend database—no fabricated charts, synthetic trends, or vanity metrics.",
  },
];

export default function AboutPage() {
  const { isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <MetaDate
        title="About Us | HopLink — Short links. More control."
        description="Learn more about HopLink, a link management platform built to make creating, managing, and updating short links simple and convenient."
        image="https://ibb.co/bg0SV2BX"
        url="https://hoplink.com/about"
      />

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <PageHeader
          title={`About ${SITE_CONFIG.name}`}
          subtitle={SITE_CONFIG.description}
        />

        <Box className="hl-surface-card mt-10 p-6 sm:p-8">
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
            Why dynamic short links matter
          </Typography>
          <Typography variant="body1" sx={{ mt: 2, color: "text.secondary", lineHeight: 1.75 }}>
            Most link shorteners treat every short URL as a throwaway redirect. Once it appears in a
            presentation, profile bio, printed flyer, or shared message, moving the destination means
            starting over with a new URL.
          </Typography>
          <Typography variant="body1" sx={{ mt: 2, color: "text.secondary", lineHeight: 1.75 }}>
            HopLink solves that with a single deliberate toggle. Mark a link as{" "}
            <strong className="text-amber-300">Dynamic</strong> when you want the freedom to reroute
            its destination anytime without changing the short code. Leave it{" "}
            <strong className="text-silver-light">Static</strong> when you want a permanent, locked
            reference that stays pointed at the same URL.
          </Typography>
        </Box>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <Box key={item.title} className="hl-surface-card p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10 text-amber-300">
                  <Icon fontSize="small" />
                </div>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "text.primary" }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, color: "text.secondary", lineHeight: 1.65 }}>
                  {item.description}
                </Typography>
              </Box>
            );
          })}
        </div>

        <Box className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-amber-400/20 bg-amber-400/6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
              {SITE_CONFIG.tagline}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, color: "text.secondary" }}>
              Questions or want to connect with the developer?
            </Typography>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="outlined" onClick={() => navigate("/contact")}>
              Contact developer
            </Button>
            <Button
              variant="contained"
              color="primary"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => navigate(isLoaded && isSignedIn ? "/dashboard" : "/sign-in")}
            >
              {isLoaded && isSignedIn ? "Go to dashboard" : "Sign in"}
            </Button>
          </div>
        </Box>
      </div>
    </>
  );
}
