import { Button, CircularProgress } from "@mui/material";

function GoogleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
      />
      <path
        fill="#34A853"
        d="M3.5 7.4l3.2 2.4C7.5 7.7 9.6 6 12 6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4c-3.7 0-6.9 2.1-8.5 5z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.6c2.6 0 4.8-.9 6.4-2.4l-3-2.5c-.8.6-1.9 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2l-3.2 2.5c1.6 3.3 5 5.6 8.8 5.6z"
      />
      <path
        fill="#4285F4"
        d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.2-1 2.2-2.1 2.9l3 2.5c1.7-1.6 2.8-4.1 2.8-7.7z"
      />
    </svg>
  );
}

export default function GoogleAuthButton({
  label = "Continue with Google",
  loading = false,
  disabled = false,
  onClick,
}) {
  return (
    <Button
      fullWidth
      variant="outlined"
      size="large"
      disabled={disabled || loading}
      onClick={onClick}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <GoogleIcon />}
      sx={{
        py: 1.25,
        borderColor: "divider",
        backgroundColor: "rgba(255, 255, 255, 0.02)",
        color: "text.primary",
        "&:hover": {
          borderColor: "rgba(214, 166, 75, 0.45)",
          backgroundColor: "rgba(214, 166, 75, 0.06)",
        },
      }}
    >
      {loading ? "Redirecting to Google…" : label}
    </Button>
  );
}
