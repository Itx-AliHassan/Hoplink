import { Link } from "react-router";
import iconLogo from "@/assets/icon-logo.png";
import { SITE_CONFIG } from "@/lib/siteConfig";

const SIZE_MAP = {
  sm: { icon: "h-7 w-7", text: "text-base" },
  md: { icon: "h-8 w-8", text: "text-lg" },
  lg: { icon: "h-10 w-10", text: "text-2xl" },
};

export default function Logo({
  size = "md",
  showWordmark = true,
  to = "/",
  className = "",
}) {
  const dims = SIZE_MAP[size] || SIZE_MAP.md;

  const content = (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={iconLogo}
        alt={`${SITE_CONFIG.name} logo`}
        className={`${dims.icon} shrink-0 object-contain`}
      />
      {showWordmark && (
        <span className={`${dims.text} font-bold tracking-tight text-text-primary`}>
          Hop<span className="text-amber-300">Link</span>
        </span>
      )}
    </span>
  );

  if (to === null) {
    return content;
  }

  return (
    <Link
      to={to}
      className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2"
      aria-label={`${SITE_CONFIG.name} home`}
    >
      {content}
    </Link>
  );
}
