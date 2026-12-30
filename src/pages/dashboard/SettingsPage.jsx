import { useState } from "react";
import { useClerk, useUser } from "@clerk/react";
import toast from "react-hot-toast";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PageHeader from "@/components/common/PageHeader";
import ErrorState from "@/components/common/ErrorState";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import useUserProfile from "@/hooks/useUserProfile";
import { updateProfileSchema } from "@/lib/schema";
import { extractErrorMessage } from "@/lib/formatters";
import { MetaData } from "@/components/common/MetaData";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: PersonOutlineRoundedIcon },
  { id: "accounts", label: "Connected Accounts", icon: HubRoundedIcon },
  { id: "danger", label: "Delete Account", icon: DeleteForeverRoundedIcon },
];

function ProfileForm({ initialFirstName, initialLastName, initialEmail, avatarUrl, onSave }) {
  const [firstName, setFirstName] = useState(initialFirstName);
  const [lastName, setLastName] = useState(initialLastName);
  const [email, setEmail] = useState(initialEmail);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const isDirty =
    firstName.trim() !== initialFirstName.trim() ||
    lastName.trim() !== initialLastName.trim() ||
    email.trim() !== initialEmail.trim();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;

    setFieldErrors({});
    setFormError("");

    const parsed = updateProfileSchema.safeParse({ firstName, lastName, email });
    if (!parsed.success) {
      const nextErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setSaving(true);
    try {
      await onSave(parsed.data);
      toast.success("Profile updated successfully.");
    } catch (err) {
      setFormError(extractErrorMessage(err, "Could not update profile."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box className="hl-surface-card p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <Avatar
          src={avatarUrl}
          alt={initialFirstName || "User"}
          sx={{
            width: 60,
            height: 60,
            fontSize: "1.35rem",
            bgcolor: "primary.dark",
            color: "primary.contrastText",
          }}
        >
          {(initialFirstName || initialEmail || "U").charAt(0).toUpperCase()}
        </Avatar>
        <div className="min-w-0">
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
            {[initialFirstName, initialLastName].filter(Boolean).join(" ") || "Your Profile"}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }} noWrap>
            {initialEmail || "No email on record"}
          </Typography>
        </div>
      </div>

      <Divider sx={{ mb: 3 }} />

      {formError && (
        <Alert severity="error" sx={{ mb: 2.5 }}>
          {formError}
        </Alert>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            fullWidth
            label="First name"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            error={Boolean(fieldErrors.firstName)}
            helperText={fieldErrors.firstName}
            disabled={saving}
          />
          <TextField
            fullWidth
            label="Last name"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            error={Boolean(fieldErrors.lastName)}
            helperText={fieldErrors.lastName}
            disabled={saving}
          />
        </div>

        <TextField
          fullWidth
          label="Email address"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={Boolean(fieldErrors.email)}
          helperText={fieldErrors.email}
          disabled={saving}
        />

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={saving || !isDirty}
            startIcon={saving ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </form>
    </Box>
  );
}

export default function SettingsPage() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const { profile, loading, error, refresh, saveProfile, removeAccount } = useUserProfile();

  const [activeSection, setActiveSection] = useState("profile");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const externalAccounts = user?.externalAccounts || [];
  const primaryEmail = user?.primaryEmailAddress;

  const initialFirstName = profile?.firstName ?? user?.firstName ?? "";
  const initialLastName = profile?.lastName ?? user?.lastName ?? "";
  const initialEmail = profile?.email ?? primaryEmail?.emailAddress ?? "";
  const avatarUrl = profile?.imageUrl || user?.imageUrl || "";

  const handleConfirmDelete = async () => {
    if (deleting) return;
    setDeleting(true);
    try {
      await removeAccount();
      setDeleteDialogOpen(false);
      toast.success("Your account has been deleted.");
      await signOut({ redirectUrl: "/" });
    } catch (err) {
      toast.error(extractErrorMessage(err, "Could not delete your account. Please try again."));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <MetaData
        title="Account Settings | Manage Your HopLink Account"
        description="Manage your HopLink account settings, update your personal information, and customize your account preferences in one place."
        image="https://github.com/Itx-AliHassan/Hoplink/blob/main/src/assets/Full-logo.png?raw=true"
        url="https://hoplink.netlify.app/settings"
      />

      <div className="flex flex-col gap-6">
        <PageHeader
          title="Settings"
          subtitle="Manage your profile information, connected sign-in accounts, and account deletion."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[230px_1fr]">
          {/* Section Rail */}
          <nav
            aria-label="Settings sections"
            className="hl-surface-card flex flex-row gap-1 overflow-x-auto p-2 md:flex-col md:self-start"
          >
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              const isDanger = section.id === "danger";

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium whitespace-nowrap transition-colors ${isActive
                    ? isDanger
                      ? "border-error-main/30 bg-error-main/12 text-error-light"
                      : "border-amber-400/25 bg-amber-400/12 text-amber-300"
                    : "border-transparent text-text-secondary hover:bg-white/4 hover:text-text-primary"
                    }`}
                >
                  <Icon sx={{ fontSize: 19 }} />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Panel */}
          <div className="min-w-0">
            {activeSection === "profile" && (
              <>
                {loading ? (
                  <Box className="hl-surface-card p-6">
                    <div className="mb-6 flex items-center gap-4">
                      <Skeleton variant="circular" width={60} height={60} />
                      <div className="flex-1">
                        <Skeleton variant="text" width={160} height={28} />
                        <Skeleton variant="text" width={220} height={20} />
                      </div>
                    </div>
                    <Skeleton variant="rounded" height={44} sx={{ mb: 2 }} />
                    <Skeleton variant="rounded" height={44} />
                  </Box>
                ) : error ? (
                  <ErrorState title="Could not load profile" message={error} onRetry={refresh} />
                ) : (
                  <ProfileForm
                    key={`${initialFirstName}|${initialLastName}|${initialEmail}`}
                    initialFirstName={initialFirstName}
                    initialLastName={initialLastName}
                    initialEmail={initialEmail}
                    avatarUrl={avatarUrl}
                    onSave={saveProfile}
                  />
                )}
              </>
            )}

            {activeSection === "accounts" && (
              <Box className="hl-surface-card flex flex-col gap-4 p-5 sm:p-6">
                <div>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
                    Connected Accounts
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5, color: "text.secondary" }}>
                    Identities currently linked to your Clerk account.
                  </Typography>
                </div>

                <Divider />

                {primaryEmail && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-default bg-bg-sidebar p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10 text-amber-300">
                        <EmailRoundedIcon fontSize="small" />
                      </span>
                      <div className="min-w-0">
                        <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }}>
                          Primary Email
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }} noWrap>
                          {primaryEmail.emailAddress}
                        </Typography>
                      </div>
                    </div>
                    <Chip
                      size="small"
                      color={primaryEmail.verification?.status === "verified" ? "success" : "warning"}
                      icon={<CheckCircleRoundedIcon sx={{ fontSize: 15 }} />}
                      label={
                        primaryEmail.verification?.status === "verified" ? "Verified" : "Unverified"
                      }
                    />
                  </div>
                )}

                {externalAccounts.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {externalAccounts.map((account) => {
                      const providerLabel = account.provider
                        ? account.provider.replace(/^oauth_/i, "").replace(/^\w/, (c) => c.toUpperCase())
                        : "External Provider";
                      const isVerified = account.verification?.status === "verified";

                      return (
                        <div
                          key={account.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-default bg-bg-sidebar p-4"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Avatar
                              src={account.imageUrl}
                              alt={providerLabel}
                              sx={{ width: 40, height: 40, bgcolor: "background.elevated" }}
                            >
                              {providerLabel.charAt(0)}
                            </Avatar>
                            <div className="min-w-0">
                              <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }}>
                                {providerLabel}
                              </Typography>
                              <Typography variant="caption" sx={{ color: "text.secondary" }} noWrap>
                                {account.emailAddress || account.username || "Connected identity"}
                              </Typography>
                            </div>
                          </div>
                          <Chip
                            size="small"
                            color={isVerified ? "success" : "secondary"}
                            label={isVerified ? "Connected" : "Pending"}
                          />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <Typography variant="body2" sx={{ color: "text.muted" }}>
                    No third-party OAuth accounts (such as Google) are currently linked to this
                    account.
                  </Typography>
                )}

                <Typography variant="caption" sx={{ color: "text.muted" }}>
                  Authentication and linked providers are securely managed by Clerk.
                </Typography>
              </Box>
            )}

            {activeSection === "danger" && (
              <Box className="hl-surface-card flex flex-col gap-4 border-error-main/30 p-5 sm:p-6">
                <div>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: "error.light" }}>
                    Delete Account
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.75, color: "text.secondary", lineHeight: 1.65 }}>
                    Deleting your HopLink account permanently removes your profile data from the
                    backend database and signs you out. This action cannot be undone.
                  </Typography>
                </div>

                <Alert severity="warning">
                  Before deleting, you will be asked to type <strong>DELETE</strong> to confirm. Your
                  session will only be signed out after the backend confirms deletion succeeded.
                </Alert>

                <div>
                  <Button
                    variant="contained"
                    color="error"
                    startIcon={<DeleteForeverRoundedIcon />}
                    onClick={() => setDeleteDialogOpen(true)}
                  >
                    Delete my account
                  </Button>
                </div>
              </Box>
            )}
          </div>
        </div>

        <ConfirmDialog
          open={deleteDialogOpen}
          title="Permanently delete account?"
          description="This action cannot be undone. All your HopLink account data associated with this user will be removed by the backend."
          confirmLabel="Delete account"
          confirmColor="error"
          requireText="DELETE"
          loading={deleting}
          onConfirm={handleConfirmDelete}
          onClose={() => setDeleteDialogOpen(false)}
        />
      </div>
    </>
  );
}
