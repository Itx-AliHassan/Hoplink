import Hero from "../../components/landing/Hero.jsx";
import Features from "../../components/landing/Features.jsx";
import HowItWorks from "../../components/landing/HowItWorks.jsx";
import Benefits from "../../components/landing/Benefits.jsx";
import CTA from "../../components/landing/CTA.jsx";
import usePageMetadata from "../../hooks/usePageMetadata.jsx";

export default function LandingPage() {
  usePageMetadata(
    "Short links. More control.",
    "Create short links, change destinations without changing the shared address, and track total clicks with Hoplink."
  );

  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Benefits />
      <CTA />
    </>
  );
}
