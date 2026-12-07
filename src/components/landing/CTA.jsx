import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Button from "../common/Button.jsx";
import useUserProfile from "../../hooks/useUser.jsx";

export default function CTA() {
  const { isSignedIn } = useUserProfile();

  return (
    <section className="bg-[#090B0A] py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#26332B] bg-[#0D110F] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#22C55E]">
              Ready when you are
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#F5F5F5] sm:text-4xl">
              Take control of every short link you share.
            </h2>
            <p className="mt-3 text-base leading-7 text-[#A1A1AA]">
              Set up your workspace in seconds with Clerk authentication, create dynamic links, and manage destinations from one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              to={isSignedIn ? "/dashboard" : "/auth/sign-up"}
              variant="primary"
              size="lg"
              trailingIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />}
            >
              {isSignedIn ? "Go to Dashboard" : "Get Started Free"}
            </Button>
            <Button to="/contact" variant="secondary" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
