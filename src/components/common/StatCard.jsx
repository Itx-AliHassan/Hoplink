import { Box, Skeleton, Typography } from "@mui/material";

const TONE_STYLES = {
  amber: "border-amber-400/20 bg-amber-400/12 text-amber-300",
  silver: "border-silver-main/20 bg-silver-main/10 text-silver-light",
  success: "border-success-main/25 bg-success-main/12 text-success-light",
  info: "border-info-main/25 bg-info-main/12 text-info-light",
};

export default function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "amber",
  loading = false,
}) {
  const toneClass = TONE_STYLES[tone] || TONE_STYLES.amber;

  return (
    <Box
      className="hl-surface-card group flex items-center gap-4 p-4 transition-colors duration-150 hover:border-border-hover sm:p-5"
    >
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${toneClass}`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <Typography
          variant="caption"
          sx={{
            display: "block",
            color: "text.secondary",
            fontWeight: 500,
            fontSize: "0.8rem",
          }}
        >
          {label}
        </Typography>
        {loading ? (
          <Skeleton variant="text" width={64} height={34} />
        ) : (
          <Typography
            variant="h5"
            component="p"
            sx={{
              fontWeight: 700,
              color: "text.primary",
              letterSpacing: "-0.02em",
              lineHeight: 1.25,
              mt: 0.25,
            }}
          >
            {value}
          </Typography>
        )}
        {hint && !loading && (
          <Typography
            variant="caption"
            sx={{ display: "block", color: "text.muted", mt: 0.25 }}
          >
            {hint}
          </Typography>
        )}
      </div>
    </Box>
  );
}
