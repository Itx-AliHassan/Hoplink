import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import Logo from "../../components/common/Logo.jsx";
import Button from "../../components/common/Button.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

export default function ServiceUnavailablePage({
  title = "Service temporarily unavailable",
  message = "Hoplink cannot reach the backend service right now. Please try again in a few moments.",
  onRetry,
}) {
  usePageMetadata("Service Unavailable", "Hoplink service is currently unavailable.");

  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 py-20 text-center"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#F59E0B]/40 bg-[#111613] p-8">
        <div className="flex justify-center">
          <Logo to="/" size="md" />
        </div>

        <span className="mx-auto mt-8 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]">
          <CloudOffRoundedIcon />
        </span>

        <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F59E0B]">
          503 / Service Unavailable
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
          {title}
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">{message}</p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => (onRetry ? onRetry() : window.location.reload())}
            icon={<RefreshRoundedIcon sx={{ fontSize: 18 }} />}
          >
            Check Connection
          </Button>
          <Button to="/" variant="secondary" size="md">
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}
