import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "@clerk/react";
import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Logo from "@/components/common/Logo";
import { SITE_CONFIG } from "@/lib/siteConfig";

const NAV_LINKS = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function PublicLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isSignedIn, isLoaded } = useAuth();
  const navigate = useNavigate();

  const ctaLabel = isLoaded && isSignedIn ? "Go to dashboard" : "Sign in";
  const ctaTarget = isLoaded && isSignedIn ? "/dashboard" : "/sign-in";

  return (
    <Box className="flex min-h-screen flex-col bg-bg-default text-text-primary">
      <header className="sticky top-0 z-40 border-b border-border-default/80 bg-bg-default/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo size="md" to="/" />

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-amber-400/12 text-amber-300"
                      : "text-text-secondary hover:bg-white/5 hover:text-text-primary"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Button
              variant="contained"
              color="primary"
              size="small"
              endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
              onClick={() => navigate(ctaTarget)}
            >
              {ctaLabel}
            </Button>
          </div>

          <IconButton
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            className="md:!hidden"
            sx={{ color: "text.primary" }}
          >
            <MenuRoundedIcon />
          </IconButton>
        </div>
      </header>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor: "background.paper",
              borderLeft: "1px solid",
              borderColor: "divider",
              p: 2,
            },
          },
        }}
      >
        <div className="mb-4 flex items-center justify-between">
          <Logo size="sm" to="/" />
          <IconButton
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            sx={{ color: "text.secondary" }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </div>
        <Divider sx={{ mb: 1.5 }} />
        <List disablePadding className="flex flex-col gap-1">
          {NAV_LINKS.map((item) => (
            <ListItemButton
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.end}
              onClick={() => setDrawerOpen(false)}
              sx={{
                borderRadius: 2,
                "&.active": {
                  backgroundColor: "rgba(214, 166, 75, 0.12)",
                  color: "primary.light",
                },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
        <Box className="mt-6">
          <Button
            fullWidth
            variant="contained"
            color="primary"
            endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
            onClick={() => {
              setDrawerOpen(false);
              navigate(ctaTarget);
            }}
          >
            {ctaLabel}
          </Button>
        </Box>
      </Drawer>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border-default bg-bg-sidebar">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <Logo size="sm" to="/" />
            <Typography variant="caption" sx={{ color: "text.muted" }}>
              {SITE_CONFIG.tagline}
            </Typography>
          </div>
          <nav aria-label="Footer navigation" className="flex items-center gap-5 text-sm text-text-secondary">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="transition-colors hover:text-amber-300"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Typography variant="caption" sx={{ color: "text.muted" }}>
            © {new Date().getFullYear()} {SITE_CONFIG.name}
          </Typography>
        </div>
      </footer>
    </Box>
  );
}
