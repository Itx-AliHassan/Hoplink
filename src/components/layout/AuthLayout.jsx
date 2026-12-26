import { Outlet } from "react-router";
import { Box, Typography } from "@mui/material";
import Logo from "@/components/common/Logo";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function AuthLayout() {
  return (
    <Box className="hl-amber-glow flex min-h-screen flex-col items-center justify-center bg-bg-default px-4 py-10">
      <div className="mb-7 flex flex-col items-center gap-2 text-center">
        <Logo size="lg" to="/" />
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {SITE_CONFIG.tagline}
        </Typography>
      </div>
      <main className="w-full max-w-md">
        <Outlet />
      </main>
      <Typography variant="caption" sx={{ mt: 4, color: "text.muted" }}>
        Secured by Clerk · © {new Date().getFullYear()} {SITE_CONFIG.name}
      </Typography>
    </Box>
  );
}
