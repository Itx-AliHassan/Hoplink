import { Chip } from "@mui/material";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import PushPinRoundedIcon from "@mui/icons-material/PushPinRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";

export default function LinkTypeChip({ isDynamic, isPrivate = false, size = "small" }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {isDynamic === true ? (
        <Chip
          size={size}
          color="primary"
          icon={<SwapHorizRoundedIcon sx={{ fontSize: 15 }} />}
          label="Dynamic"
          sx={{ height: size === "small" ? 24 : 28 }}
        />
      ) : isDynamic === false ? (
        <Chip
          size={size}
          color="secondary"
          icon={<PushPinRoundedIcon sx={{ fontSize: 14 }} />}
          label="Static"
          sx={{ height: size === "small" ? 24 : 28 }}
        />
      ) : (
        <Chip
          size={size}
          color="secondary"
          label="Unknown"
          sx={{ height: size === "small" ? 24 : 28 }}
        />
      )}

      {isPrivate === true && (
        <Chip
          size={size}
          color="warning"
          icon={<LockRoundedIcon sx={{ fontSize: 13 }} />}
          label="Private"
          sx={{ height: size === "small" ? 24 : 28 }}
        />
      )}
    </span>
  );
}
