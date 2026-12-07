import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import AuthLayout from "../../layouts/AuthLayout.jsx";
import Button from "../../components/common/Button.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

export default function UnauthorizedPage() {
  usePageMetadata("Unauthorized", "Authentication is required to access this Hoplink workspace route.");

  return (
    <AuthLayout
      kicker="401 / Access required"
      title="Sign in to continue"
      subtitle="Your session may have expired or you do not have permission to view this page."
    >
      <div className="rounded-2xl border border-[#26332B] bg-[#111613] p-6">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 text-[#EF4444]">
          <LockOutlinedIcon fontSize="small" />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-[#F5F5F5]">
          Protected workspace route
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
          Dashboard, links, analytics, and settings require an active Clerk session synchronized with your Hoplink profile.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to="/auth/sign-in" variant="primary" size="md">
            Sign In
          </Button>
          <Button to="/" variant="secondary" size="md">
            Back to Home
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
}
