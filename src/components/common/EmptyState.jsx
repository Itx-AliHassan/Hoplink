import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import Button from "./Button.jsx";
import { cn } from "../../lib/utils.jsx";

export default function EmptyState({
  icon,
  title = "Nothing here yet",
  description = "Create your first item to get started.",
  actionLabel,
  onAction,
  actionTo,
  secondaryAction,
  className = "",
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-[#26332B] bg-[#111613] px-6 py-14 text-center",
        className
      )}
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#26332B] bg-[#171D19] text-[#22C55E]">
        {icon || <LinkRoundedIcon fontSize="small" />}
      </span>
      <h3 className="mt-4 text-base font-semibold text-[#F5F5F5]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-6 text-[#A1A1AA]">{description}</p>
      {(actionLabel || secondaryAction) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {actionLabel && (
            <Button
              variant="primary"
              size="md"
              to={actionTo}
              onClick={onAction}
            >
              {actionLabel}
            </Button>
          )}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
