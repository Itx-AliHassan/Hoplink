import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import Logo from "../../components/common/Logo.jsx";
import Button from "../../components/common/Button.jsx";
import useUserProfile from "../../hooks/useUser.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

export default function NotFoundPage() {
  usePageMetadata("Route Not Found", "This Hoplink address or page could not be found.");
  const { isSignedIn } = useUserProfile();

  return (
    <div className="min-h-screen bg-[#090B0A]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 py-20 text-center focus:outline-none"
      >
      <div className="max-w-xl">
        <div className="flex justify-center">
          <Logo to="/" size="md" />
        </div>

        <p className="mt-10 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#22C55E]">
          404 / Route not found
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[#F5F5F5] sm:text-6xl">
          This address has no route.
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#A1A1AA]">
          The page you requested may have moved, or the URL may contain a typo. Return to the homepage or open your workspace.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {isSignedIn && (
            <Button
              to="/dashboard"
              variant="primary"
              size="md"
              icon={<DashboardRoundedIcon sx={{ fontSize: 18 }} />}
            >
              Back to Dashboard
            </Button>
          )}
          <Button
            to="/"
            variant={isSignedIn ? "secondary" : "primary"}
            size="md"
            icon={<ArrowBackRoundedIcon sx={{ fontSize: 18 }} />}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </main>
    </div>
  );
}
