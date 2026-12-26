import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import LinkOffRoundedIcon from "@mui/icons-material/LinkOffRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import Logo from "@/components/common/Logo";
import { redirectUser } from "@/components/functions/linkFunctions";
import { extractErrorMessage, isSafeHttpUrl } from "@/lib/formatters";
import { SITE_CONFIG } from "@/lib/siteConfig";

function extractRedirectUrl(response) {
  const data = response?.data;
  if (typeof data === "string") return data.trim();
  if (!data || typeof data !== "object") return "";

  const candidates = [
    data.originalUrl,
    data.redirectUrl,
    data.url,
    data.destination,
    data.data?.originalUrl,
    data.data?.redirectUrl,
    data.data?.url,
    data.data?.destination,
  ];

  return candidates.find((value) => typeof value === "string" && value.trim())?.trim() || "";
}

export default function RedirectPage() {
  const { shortCode } = useParams();
  const navigate = useNavigate();

  const [state, setState] = useState({
    status: "loading", // "loading" | "redirecting" | "error"
    message: "",
    statusCode: null,
  });

  const resolveLink = useCallback(async () => {
    if (!shortCode || !shortCode.trim()) {
      setState({
        status: "error",
        message: "No short code was provided.",
        statusCode: 400,
      });
      return;
    }

    setState({ status: "loading", message: "", statusCode: null });

    try {
      const response = await redirectUser({ shortCode });
      const destination = extractRedirectUrl(response);

      if (!isSafeHttpUrl(destination)) {
        setState({
          status: "error",
          message: "The backend did not return a valid destination URL for this link.",
          statusCode: response?.status || null,
        });
        return;
      }

      setState({ status: "redirecting", message: "", statusCode: null });
      window.location.replace(destination);
    } catch (error) {
      const statusCode = error?.response?.status ?? null;
      const fallback =
        statusCode === 404
          ? "This short link does not exist or may have been deleted."
          : statusCode === 401 || statusCode === 403
          ? "This link is private or requires permission to access."
          : "Unable to resolve this short link right now.";

      setState({
        status: "error",
        message: extractErrorMessage(error, fallback),
        statusCode,
      });
    }
  }, [shortCode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      resolveLink();
    }, 0);
    return () => clearTimeout(timer);
  }, [resolveLink]);

  const isRestricted = state.statusCode === 401 || state.statusCode === 403;

  return (
    <div className="hl-amber-glow flex min-h-screen flex-col items-center justify-center bg-bg-default px-4 py-12 text-center">
      <div className="mb-8">
        <Logo size="lg" to="/" />
      </div>

      <Box className="hl-surface-card w-full max-w-md p-8">
        {state.status === "loading" || state.status === "redirecting" ? (
          <div className="flex flex-col items-center gap-4">
            <CircularProgress size={36} thickness={4} color="primary" />
            <div>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
                {state.status === "redirecting"
                  ? "Taking you to your destination…"
                  : "Resolving short link…"}
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.75, color: "text.secondary" }}>
                {SITE_CONFIG.tagline}
              </Typography>
            </div>
            {shortCode && (
              <code className="rounded-md border border-border-default bg-bg-sidebar px-3 py-1 font-mono text-xs text-amber-300">
                /r/{shortCode}
              </code>
            )}
          </div>
        ) : (
          <div role="alert" className="flex flex-col items-center gap-4">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                isRestricted
                  ? "border-amber-400/30 bg-amber-400/12 text-amber-300"
                  : "border-error-main/30 bg-error-main/12 text-error-light"
              }`}
            >
              {isRestricted ? (
                <LockRoundedIcon sx={{ fontSize: 28 }} />
              ) : (
                <LinkOffRoundedIcon sx={{ fontSize: 28 }} />
              )}
            </div>

            <div>
              <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary" }}>
                {isRestricted ? "Link unavailable" : "Short link not found"}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, color: "text.secondary", lineHeight: 1.6 }}>
                {state.message}
              </Typography>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
              {isRestricted ? (
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<LoginRoundedIcon />}
                  onClick={() => navigate("/sign-in")}
                >
                  Sign in
                </Button>
              ) : (
                <Button
                  variant="outlined"
                  startIcon={<RefreshRoundedIcon />}
                  onClick={resolveLink}
                >
                  Try again
                </Button>
              )}
              <Button
                variant={isRestricted ? "outlined" : "contained"}
                color="primary"
                startIcon={<HomeRoundedIcon />}
                onClick={() => navigate("/")}
              >
                Go Home
              </Button>
            </div>
          </div>
        )}
      </Box>
    </div>
  );
}
