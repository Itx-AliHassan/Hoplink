import { Box, Button, Typography } from "@mui/material";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

export default function ErrorState({
  title = "Could not load data",
  message = "Something went wrong while contacting the server. Please try again.",
  onRetry,
  retryLabel = "Try again",
  action,
  className = "",
}) {
  return (
    <Box
      role="alert"
      className={`hl-surface-card flex flex-col items-center justify-center border-error-main/30 px-6 py-10 text-center ${className}`}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-error-main/25 bg-error-main/10 text-error-light">
        <ErrorOutlineRoundedIcon sx={{ fontSize: 26 }} />
      </div>
      <Typography variant="h6" sx={{ color: "text.primary", fontWeight: 600 }}>
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{ mt: 0.75, maxWidth: "46ch", color: "text.secondary" }}
      >
        {message}
      </Typography>
      {(onRetry || action) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {onRetry && (
            <Button
              variant="outlined"
              startIcon={<RefreshRoundedIcon />}
              onClick={onRetry}
            >
              {retryLabel}
            </Button>
          )}
          {action}
        </div>
      )}
    </Box>
  );
}
