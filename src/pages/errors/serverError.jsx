import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import Logo from "../../components/common/Logo.jsx";
import Button from "../../components/common/Button.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

export default function ServerErrorPage({
  title = "Something went wrong",
  message = "An unexpected application or API error interrupted this view. Reload the page or return home.",
  onReset,
}) {
  usePageMetadata("Server Error", "An unexpected error occurred in the Hoplink application.");

  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-5 py-20 text-center"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#EF4444]/40 bg-[#111613] p-8">
        <div className="flex justify-center">
          <Logo to="/" size="md" />
        </div>

        <span className="mx-auto mt-8 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]">
          <ErrorOutlineRoundedIcon />
        </span>

        <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#EF4444]">
          500 / Unexpected Error
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
          {title}
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">{message}</p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              if (onReset) {
                onReset();
              } else {
                window.location.reload();
              }
            }}
            icon={<RefreshRoundedIcon sx={{ fontSize: 18 }} />}
          >
            Reload View
          </Button>
          <Button to="/" variant="secondary" size="md">
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}
