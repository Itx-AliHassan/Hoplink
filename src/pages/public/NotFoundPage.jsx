import { useNavigate } from "react-router";
import { useAuth } from "@clerk/react";
import { Box, Button, Typography } from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import iconLogo from "@/assets/icon-logo.png";
import { MetaData } from "@/components/common/MetaData";

export default function NotFoundPage() {
  const { isLoaded, isSignedIn } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <MetaData
        title="HopLink – Page Not Found"
        description="The page you're looking for doesn't exist or may have been moved. Return to HopLink and create, manage, and share your short links."
        image="https://i.ibb.co/PZpTxYqm/icon-logo.png"
        url={window.location.href}
        index={false}
      />

      <section className="hl-amber-glow flex min-h-[calc(100vh-12rem)] items-center justify-center px-4 py-20 text-center">
        <Box className="flex max-w-lg flex-col items-center">
          <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10">
            <img
              src={iconLogo}
              alt=""
              aria-hidden="true"
              className="h-11 w-11 object-contain opacity-90"
            />
          </div>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "4.5rem", sm: "6rem" },
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              color: "primary.main",
            }}
          >
            404
          </Typography>

          <Typography
            variant="h5"
            component="h2"
            sx={{ mt: 2, fontWeight: 700, color: "text.primary" }}
          >
            Oops! Page not found
          </Typography>

          <Typography
            variant="body2"
            sx={{ mt: 1, maxWidth: "42ch", color: "text.secondary", lineHeight: 1.65 }}
          >
            The page you&apos;re looking for doesn&apos;t exist, was moved, or the link may be
            incomplete.
          </Typography>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<HomeRoundedIcon />}
              onClick={() => navigate("/")}
            >
              Go back home
            </Button>
            {isLoaded && isSignedIn && (
              <Button
                variant="outlined"
                size="large"
                startIcon={<DashboardRoundedIcon />}
                onClick={() => navigate("/dashboard")}
              >
                Dashboard
              </Button>
            )}
          </div>
        </Box>
      </section>
    </>
  );
}
