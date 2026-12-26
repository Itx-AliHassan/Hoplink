import { Box, CircularProgress, Typography } from "@mui/material";
import Logo from "./Logo";

export default function LoadingScreen({
  label = "Loading HopLink…",
  fullScreen = true,
  showLogo = true,
}) {
  return (
    <Box
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-4 px-4 text-center ${
        fullScreen ? "hl-amber-glow min-h-screen bg-bg-default" : "min-h-[260px]"
      }`}
    >
      {showLogo && <Logo size="lg" to={null} />}
      <CircularProgress size={28} thickness={4} color="primary" />
      {label && (
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {label}
        </Typography>
      )}
    </Box>
  );
}
