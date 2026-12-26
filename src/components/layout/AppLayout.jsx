import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { useClerk, useUser } from "@clerk/react";
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import Logo from "@/components/common/Logo";
import MobileBottomNav from "./MobileBottomNav";

const NAV_ITEMS = [
  { label: "Overview", to: "/dashboard", icon: HomeRoundedIcon },
  { label: "My Links", to: "/links", icon: LinkRoundedIcon },
  { label: "Analytics", to: "/analytics", icon: BarChartRoundedIcon },
  { label: "Settings", to: "/settings", icon: SettingsRoundedIcon },
];

export default function AppLayout() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const navigate = useNavigate();
  const [menuAnchor, setMenuAnchor] = useState(null);

  const displayName =
    user?.firstName || user?.fullName || user?.primaryEmailAddress?.emailAddress?.split("@")[0] || "Account";
  const email = user?.primaryEmailAddress?.emailAddress || "";

  const handleSignOut = async () => {
    setMenuAnchor(null);
    await signOut({ redirectUrl: "/" });
  };

  return (
    <Box className="flex min-h-screen bg-bg-default text-text-primary">
      {/* Desktop Sidebar */}
      <aside
        aria-label="Sidebar navigation"
        className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border-default bg-bg-sidebar md:flex"
      >
        <div className="flex h-16 items-center px-5">
          <Logo size="md" to="/dashboard" />
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-[10px] border px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "border-amber-400/25 bg-gradient-to-r from-amber-400/18 to-amber-400/5 text-amber-300"
                      : "border-transparent text-text-secondary hover:bg-white/[0.04] hover:text-text-primary"
                  }`
                }
              >
                <Icon sx={{ fontSize: 20 }} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <Divider />

        <div className="flex flex-col gap-1 p-3">
          <NavLink
            to="/"
            className="flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-white/[0.04] hover:text-text-primary"
          >
            <OpenInNewRoundedIcon sx={{ fontSize: 18 }} />
            <span>Public Site</span>
          </NavLink>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-left text-sm font-medium text-text-secondary transition-colors hover:bg-error-main/10 hover:text-error-light"
          >
            <LogoutRoundedIcon sx={{ fontSize: 18 }} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border-default bg-bg-default/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="md:hidden">
            <Logo size="sm" to="/dashboard" />
          </div>
          <div className="hidden md:block">
            <Typography variant="body2" sx={{ color: "text.muted" }}>
              HopLink Workspace
            </Typography>
          </div>

          <div className="flex items-center gap-2">
            <Tooltip title="Public site">
              <IconButton
                size="small"
                aria-label="Open public site"
                onClick={() => navigate("/")}
                className="md:!hidden"
                sx={{ color: "text.secondary" }}
              >
                <OpenInNewRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <button
              type="button"
              onClick={(event) => setMenuAnchor(event.currentTarget)}
              aria-haspopup="menu"
              aria-expanded={Boolean(menuAnchor)}
              className="flex items-center gap-2.5 rounded-full border border-border-default bg-bg-paper py-1 pr-2.5 pl-1 transition-colors hover:border-border-hover"
            >
              <Avatar
                src={user?.imageUrl}
                alt={displayName}
                sx={{
                  width: 30,
                  height: 30,
                  fontSize: "0.8rem",
                  bgcolor: "primary.dark",
                  color: "primary.contrastText",
                }}
              >
                {displayName.charAt(0).toUpperCase()}
              </Avatar>
              <span className="hidden max-w-[140px] truncate text-sm font-medium text-text-primary sm:inline">
                {displayName}
              </span>
              <KeyboardArrowDownRoundedIcon sx={{ fontSize: 18, color: "text.secondary" }} />
            </button>

            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={() => setMenuAnchor(null)}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              slotProps={{ paper: { sx: { mt: 1, minWidth: 210 } } }}
            >
              <Box sx={{ px: 2, py: 1.25 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }} noWrap>
                  {user?.fullName || displayName}
                </Typography>
                {email && (
                  <Typography variant="caption" sx={{ color: "text.muted", display: "block" }} noWrap>
                    {email}
                  </Typography>
                )}
              </Box>
              <Divider />
              <MenuItem
                onClick={() => {
                  setMenuAnchor(null);
                  navigate("/settings");
                }}
              >
                <ListItemIcon>
                  <SettingsRoundedIcon fontSize="small" sx={{ color: "text.secondary" }} />
                </ListItemIcon>
                Settings
              </MenuItem>
              <MenuItem onClick={handleSignOut} sx={{ color: "error.light" }}>
                <ListItemIcon>
                  <LogoutRoundedIcon fontSize="small" sx={{ color: "error.light" }} />
                </ListItemIcon>
                Sign out
              </MenuItem>
            </Menu>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-24 sm:px-6 md:pb-10 lg:px-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav />
    </Box>
  );
}
