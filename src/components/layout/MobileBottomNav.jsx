import { NavLink } from "react-router";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

const ITEMS = [
  { label: "Overview", to: "/dashboard", icon: HomeRoundedIcon },
  { label: "Links", to: "/links", icon: LinkRoundedIcon },
  { label: "Analytics", to: "/analytics", icon: BarChartRoundedIcon },
  { label: "Settings", to: "/settings", icon: SettingsRoundedIcon },
];

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile app navigation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-border-default bg-bg-sidebar/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid h-16 grid-cols-4">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive ? "text-amber-300" : "text-text-muted hover:text-text-primary"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                      isActive ? "bg-amber-400/15" : ""
                    }`}
                  >
                    <Icon sx={{ fontSize: 21 }} />
                  </span>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
