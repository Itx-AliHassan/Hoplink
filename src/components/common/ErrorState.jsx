import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import Button from "./Button.jsx";
import { cn } from "../../lib/utils.jsx";

export default function ErrorState({
  title = "Unable to complete request",
  message = "An unexpected error occurred while communicating with the Hoplink API.",
  variant = "error",
  onRetry,
  retryLabel = "Try again",
  retrying = false,
  action,
  className = "",
}) {
  const isUnavailable = variant === "unavailable";

  return (
    <div
      role="alert"
      className={cn(
        "rounded-xl border bg-[#111613] p-6 sm:p-8",
        isUnavailable ? "border-[#F59E0B]/40" : "border-[#EF4444]/40",
        className
      )}
    >
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span
            className={cn(
              "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
              isUnavailable
                ? "border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#F59E0B]"
                : "border-[#EF4444]/35 bg-[#EF4444]/10 text-[#EF4444]"
            )}
          >
            {isUnavailable ? (
              <CloudOffRoundedIcon fontSize="small" />
            ) : (
              <ErrorOutlineRoundedIcon fontSize="small" />
            )}
          </span>
          <div>
            <h3 className="text-base font-semibold text-[#F5F5F5]">{title}</h3>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[#A1A1AA]">{message}</p>
          </div>
        </div>

        {(onRetry || action) && (
          <div className="flex flex-wrap items-center gap-3">
            {onRetry && (
              <Button
                variant="secondary"
                size="sm"
                loading={retrying}
                onClick={onRetry}
                icon={<RefreshRoundedIcon sx={{ fontSize: 16 }} />}
              >
                {retryLabel}
              </Button>
            )}
            {action}
          </div>
        )}
      </div>
    </div>
  );
}
