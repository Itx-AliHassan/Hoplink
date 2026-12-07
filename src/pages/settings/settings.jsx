import { useState } from "react";
import { useNavigate } from "react-router";
import { UserProfile, useClerk } from "@clerk/react";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import ManageAccountsRoundedIcon from "@mui/icons-material/ManageAccountsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import toast from "react-hot-toast";
import Input from "../../components/common/Input.jsx";
import Button from "../../components/common/Button.jsx";
import ConfirmDialog from "../../components/common/ConfirmDialog.jsx";
import ErrorState from "../../components/common/ErrorState.jsx";
import useUserProfile from "../../hooks/useUser.jsx";
import { useClerkConfig } from "../../context/contexts.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";
import { profileUpdateSchema } from "../../lib/schema.js";
import { deleteUserAccount, updateUserProfile } from "../../services/userService.jsx";
import { getApiErrorMessage, getZodFieldErrors } from "../../lib/utils.jsx";
import { clerkAppearance } from "../../lib/clerkTheme.jsx";

const tabs = [
  { id: "profile", label: "Profile", icon: PersonOutlineRoundedIcon },
  { id: "security", label: "Security & Connected Accounts", icon: SecurityRoundedIcon },
  { id: "account", label: "Account Management", icon: ManageAccountsRoundedIcon },
];

function ProfileForm({ initialFirstName, initialLastName, initialEmail, onSaved }) {
  const [firstName, setFirstName] = useState(initialFirstName);
  const [lastName, setLastName] = useState(initialLastName);
  const [email, setEmail] = useState(initialEmail);
  const [fieldErrors, setFieldErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaveError, setProfileSaveError] = useState("");

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setFieldErrors({});
    setProfileSaveError("");

    const changed = {};
    if (firstName.trim() !== initialFirstName.trim()) changed.firstName = firstName.trim();
    if (lastName.trim() !== initialLastName.trim()) changed.lastName = lastName.trim();
    if (email.trim() !== initialEmail.trim()) changed.email = email.trim();

    const parsed = profileUpdateSchema.safeParse(changed);
    if (!parsed.success) {
      const errs = getZodFieldErrors(parsed.error);
      setFieldErrors(errs);
      if (errs._form) setProfileSaveError(errs._form);
      return;
    }

    setSavingProfile(true);
    try {
      const result = await updateUserProfile(parsed.data);
      await onSaved?.(result.user);
      toast.success("Profile updated.");
    } catch (error) {
      const msg = getApiErrorMessage(error, "Unable to update profile.");
      setProfileSaveError(msg);
      toast.error(msg);
    } finally {
      setSavingProfile(false);
    }
  }

  return (
    <form
      onSubmit={handleProfileSubmit}
      noValidate
      className="space-y-4 rounded-2xl border border-[#26332B] bg-[#111613] p-6"
    >
      <div>
        <h2 className="text-base font-semibold text-[#F5F5F5]">
          Backend profile details
        </h2>
        <p className="mt-1 text-xs text-[#A1A1AA]">
          Updates only modified fields through PUT /api/user/update-user.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="First name"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value);
            if (fieldErrors.firstName) setFieldErrors((p) => ({ ...p, firstName: "" }));
          }}
          error={fieldErrors.firstName}
          disabled={savingProfile}
        />
        <Input
          label="Last name"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value);
            if (fieldErrors.lastName) setFieldErrors((p) => ({ ...p, lastName: "" }));
          }}
          error={fieldErrors.lastName}
          disabled={savingProfile}
        />
      </div>

      <Input
        label="Email address"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: "" }));
        }}
        error={fieldErrors.email}
        disabled={savingProfile}
      />

      {profileSaveError && (
        <div
          role="alert"
          className="rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 px-4 py-3 text-xs font-medium text-[#EF4444]"
        >
          {profileSaveError}
        </div>
      )}

      <div className="flex justify-end border-t border-[#26332B] pt-4">
        <Button type="submit" variant="primary" size="md" loading={savingProfile}>
          Save Profile
        </Button>
      </div>
    </form>
  );
}

export default function SettingsPage() {
  usePageMetadata("Settings", "Manage your Hoplink profile, security, connected Google account, and account status.");

  const navigate = useNavigate();
  const { isConfigured } = useClerkConfig();
  const { signOut } = useClerk();
  const { clerkUser, backendUser, setBackendUser, refreshProfile, profileError } = useUserProfile();

  const [activeTab, setActiveTab] = useState("profile");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const initialFirst = backendUser?.firstName || clerkUser?.firstName || "";
  const initialLast = backendUser?.lastName || clerkUser?.lastName || "";
  const initialEmail =
    backendUser?.email || clerkUser?.primaryEmailAddress?.emailAddress || "";

  async function handleDeleteAccount() {
    setDeletingAccount(true);
    setDeleteError("");
    try {
      await deleteUserAccount();
      if (clerkUser && typeof clerkUser.delete === "function") {
        await clerkUser.delete();
      }
      toast.success("Your account has been deleted.");
      setDeleteDialogOpen(false);
      await signOut({ redirectUrl: "/" });
      navigate("/", { replace: true });
    } catch (error) {
      const msg = getApiErrorMessage(
        error,
        "Backend account deletion failed. Your Clerk account was preserved so records remain consistent."
      );
      setDeleteError(msg);
      toast.error(msg);
    } finally {
      setDeletingAccount(false);
    }
  }

  const avatarUrl = clerkUser?.imageUrl;
  const googleConnected = clerkUser?.externalAccounts?.some(
    (acc) => acc.provider === "google" || acc.verification?.strategy === "oauth_google"
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-[#26332B] pb-4" role="tablist" aria-label="Settings sections">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={
                active
                  ? "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-[#22C55E]/50 bg-[#22C55E]/12 px-4 text-sm font-semibold text-[#22C55E]"
                  : "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-[#26332B] bg-[#111613] px-4 text-sm font-medium text-[#A1A1AA] hover:text-[#F5F5F5]"
              }
            >
              <Icon sx={{ fontSize: 18 }} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === "profile" && (
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-6">
            <h2 className="text-base font-semibold text-[#F5F5F5]">Profile identity</h2>
            <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
              Profile image and authentication identity are synchronized from Clerk.
            </p>

            <div className="mt-6 flex items-center gap-4">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Account avatar"
                  width="64"
                  height="64"
                  className="h-16 w-16 rounded-2xl border border-[#26332B] object-cover"
                />
              ) : (
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#26332B] bg-[#171D19] text-lg font-semibold text-[#22C55E]">
                  {(initialFirst?.[0] || "H").toUpperCase()}
                </span>
              )}
              <div>
                <p className="text-sm font-semibold text-[#F5F5F5]">
                  {[initialFirst, initialLast].filter(Boolean).join(" ") || "Hoplink Member"}
                </p>
                <p className="text-xs text-[#A1A1AA]">{initialEmail || "No email loaded"}</p>
                <span className="mt-2 inline-block rounded-full border border-[#26332B] bg-[#0D110F] px-2.5 py-0.5 text-[11px] text-[#A1A1AA]">
                  Google OAuth: {googleConnected ? "Connected" : "Not connected"}
                </span>
              </div>
            </div>

            {profileError && (
              <div className="mt-5">
                <ErrorState
                  title="Profile sync issue"
                  message={profileError}
                  onRetry={refreshProfile}
                />
              </div>
            )}
          </div>

          <ProfileForm
            key={`${initialFirst}|${initialLast}|${initialEmail}`}
            initialFirstName={initialFirst}
            initialLastName={initialLast}
            initialEmail={initialEmail}
            onSaved={async (updatedUser) => {
              if (updatedUser) {
                setBackendUser(updatedUser);
              } else {
                await refreshProfile();
              }
            }}
          />
        </div>
      )}

      {activeTab === "security" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-5">
            <h2 className="text-base font-semibold text-[#F5F5F5]">
              Password, Sessions &amp; Connected Accounts
            </h2>
            <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
              Manage your password, active Clerk sessions, and connected Google account directly below.
            </p>
          </div>

          {!isConfigured ? (
            <ErrorState
              variant="unavailable"
              title="Clerk security portal unavailable"
              message="Configure VITE_CLERK_PUBLISHABLE_KEY to manage password changes and connected Google accounts via Clerk."
            />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#26332B] bg-[#111613] p-2 sm:p-4">
              <UserProfile
                routing="hash"
                appearance={{
                  ...clerkAppearance,
                  elements: {
                    ...clerkAppearance.elements,
                    rootBox: "w-full max-w-full",
                    cardBox: "w-full max-w-full shadow-none",
                    navbar: "bg-[#0D110F] border-r border-[#26332B]",
                  },
                }}
              />
            </div>
          )}
        </div>
      )}

      {activeTab === "account" && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#26332B] bg-[#111613] p-6">
            <div>
              <h2 className="text-base font-semibold text-[#F5F5F5]">Session sign-out</h2>
              <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                End your current Clerk session on this browser and return to the Hoplink homepage.
              </p>
            </div>
            <div className="mt-6">
              <Button
                variant="secondary"
                size="md"
                onClick={() => signOut({ redirectUrl: "/" })}
                icon={<LogoutRoundedIcon sx={{ fontSize: 18 }} />}
              >
                Logout
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#EF4444]/40 bg-[#111613] p-6">
            <div>
              <h2 className="text-base font-semibold text-[#EF4444]">Delete account</h2>
              <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
                Permanently remove your Hoplink profile via DELETE /api/user/delete-user before deleting your Clerk account. If the backend deletion fails, your Clerk account will not be deleted so records remain consistent.
              </p>
            </div>
            <div className="mt-6">
              <Button
                variant="danger"
                size="md"
                onClick={() => {
                  setDeleteError("");
                  setDeleteDialogOpen(true);
                }}
                icon={<DeleteForeverRoundedIcon sx={{ fontSize: 18 }} />}
              >
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={() => {
          if (!deletingAccount) setDeleteDialogOpen(false);
        }}
        onConfirm={handleDeleteAccount}
        title="Delete your Hoplink account?"
        description="This permanently deletes your Hoplink user profile first, then removes your Clerk authentication account. This cannot be undone."
        confirmLabel="Permanently Delete Account"
        cancelLabel="Cancel"
        variant="danger"
        loading={deletingAccount}
      >
        {deleteError && (
          <p role="alert" className="text-xs font-medium text-[#EF4444]">
            {deleteError}
          </p>
        )}
      </ConfirmDialog>
    </div>
  );
}
