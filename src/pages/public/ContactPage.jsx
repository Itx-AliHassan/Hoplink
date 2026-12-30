import toast from "react-hot-toast";
import { Alert, Avatar, Box, Button, Chip, Typography } from "@mui/material";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import PageHeader from "@/components/common/PageHeader";
import { copyToClipboard } from "@/lib/formatters";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { MetaData } from "@/components/common/MetaData";

export default function ContactPage() {
  const { developer } = SITE_CONFIG;
  const hasPlaceholders = developer.links.some((link) => link.isPlaceholder);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(developer.email);
    if (ok) {
      toast.success("Email address copied.");
    } else {
      toast.error("Could not copy email address.");
    }
  };

  return (
    <>
      <MetaData
        title="Contact HopLink | Get in Touch"
        description="Have a question, found a bug, or want to discuss a collaboration? Get in touch with the developer behind HopLink."
        url="https://hoplink.netlify.app/contact"
      />
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <PageHeader
          title="Contact the Developer"
          subtitle={`Reach out directly regarding ${SITE_CONFIG.name}, bug reports, or collaboration.`}
        />

        {hasPlaceholders && (
          <Alert severity="info" sx={{ mt: 4 }}>
            These are temporary placeholder contact details. Update{" "}
            <code className="font-mono text-xs text-amber-300">src/lib/siteConfig.js</code> with your
            real name, email, and profile links.
          </Alert>
        )}

        <Box className="hl-surface-card mt-6 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <Avatar
              sx={{
                width: 68,
                height: 68,
                bgcolor: "rgba(214, 166, 75, 0.16)",
                color: "primary.light",
                border: "1px solid rgba(214, 166, 75, 0.3)",
              }}
            >
              <CodeRoundedIcon sx={{ fontSize: 32 }} />
            </Avatar>
            <div className="min-w-0 flex-1">
              <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary" }}>
                {developer.name}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.25 }}>
                {developer.role}
              </Typography>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <Chip
                  size="small"
                  icon={<LocationOnRoundedIcon sx={{ fontSize: 15 }} />}
                  label={developer.location}
                  color="secondary"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-border-default bg-bg-sidebar p-4 sm:p-5">
            <Typography variant="caption" sx={{ color: "text.muted", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Direct Email
            </Typography>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5 break-all">
                <EmailRoundedIcon sx={{ color: "primary.light", fontSize: 20 }} />
                <Typography variant="body1" sx={{ fontWeight: 600, color: "text.primary" }}>
                  {developer.email}
                </Typography>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<ContentCopyRoundedIcon fontSize="small" />}
                  onClick={handleCopyEmail}
                >
                  Copy email
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  size="small"
                  component="a"
                  href={`mailto:${developer.email}`}
                >
                  Send email
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Typography
              variant="caption"
              sx={{ color: "text.muted", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", mb: 1.5 }}
            >
              Profiles
            </Typography>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {developer.links.map((item) => (
                <Button
                  key={item.label}
                  variant="outlined"
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  endIcon={<OpenInNewRoundedIcon fontSize="small" />}
                  sx={{ justifyContent: "space-between", py: 1.25 }}
                >
                  <span>{item.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </Box>
      </div>
    </>
  );
}
