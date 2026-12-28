import { Box, Button, Typography } from "@mui/material";
import LinkOffRoundedIcon from "@mui/icons-material/LinkOffRounded";

export default function EmptyState({
  icon = <LinkOffRoundedIcon sx={{ fontSize: 28 }} />,
  title = "Nothing here yet",
  description,
  actionLabel,
  onAction,
  secondaryAction,
  className = "",
}) {
  return (
    <Box
      className={`hl-surface-card flex flex-col items-center justify-center px-6 py-12 text-center ${className}`}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
        {icon}
      </div>
      <Typography variant="h6" sx={{ color: "text.primary", fontWeight: 600 }}>
        {title}
      </Typography>
      {description && (
        <Typography
          variant="body2"
          sx={{ mt: 1, maxWidth: "42ch", color: "text.secondary" }}
        >
          {description}
        </Typography>
      )}
      {(actionLabel && onAction) || secondaryAction ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {actionLabel && onAction && (
            <Button variant="contained" color="primary" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryAction}
        </div>
      ) : null}
    </Box>
  );
}
