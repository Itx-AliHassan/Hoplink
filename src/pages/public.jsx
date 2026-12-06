import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { Button, ButtonLink, Field } from "../components/common";
import usePageMetadata from "../hooks/usePageMetadata";

function ProductPreview() {
  return (
    <div className="preview-shell">
      <div className="flex items-center justify-between border-b border-[#26332B] px-5 py-4">
        <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#22C55E]" /><span className="text-xs font-medium text-[#A1A1AA]">Link overview</span></div>
        <span className="rounded-full border border-[#26332B] px-2.5 py-1 text-[10px] text-[#A1A1AA]">Preview</span>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
        <div className="rounded-xl border border-[#26332B] bg-[#0D110F] p-4">
          <p className="text-xs text-[#A1A1AA]">Short address</p>
          <p className="mt-2 text-sm font-medium text-[#F5F5F5]">hop.link/a8Kp2vQ</p>
          <p className="mt-1 text-[11px] text-[#A1A1AA]">Same address, every time</p>
        </div>
        <div className="relative rounded-xl border border-[#26332B] bg-[#0D110F] p-4">
          <span className="absolute -left-3 top-1/2 hidden h-px w-3 bg-[#22C55E] sm:block" />
          <p className="text-xs text-[#A1A1AA]">Current destination</p>
          <p className="mt-2 truncate text-sm font-medium text-[#F5F5F5]">example.com/new-product</p>
          <p className="mt-1 text-[11px] text-[#22C55E]">Updated whenever you need</p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#26332B] px-5 py-3.5">
        <span className="text-xs text-[#A1A1AA]">Total clicks</span>
        <span className="font-mono text-sm tabular-nums text-[#F5F5F5]">Not connected <span className="font-sans text-xs text-[#A1A1AA]">live data after sign in</span></span>
      </div>
    </div>
  );
}

function ShortenForm() {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [isDynamic, setIsDynamic] = useState(true);
  const [isPrivate, setIsPrivate] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { linkSchema } = await import("../lib/schema");
      const parsed = linkSchema.safeParse({ originalUrl: url, isDynamic, isPrivate });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message || "Enter a valid HTTP or HTTPS URL.");
        return;
      }
      const params = new URLSearchParams({
        url: parsed.data.originalUrl,
        dynamic: String(parsed.data.isDynamic),
        private: String(parsed.data.isPrivate),
      });
      navigate(`/auth/sign-up?${params.toString()}`);
    } catch {
      setError("URL validation could not be loaded. Refresh the page and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="shorten-form" onSubmit={submit}>
      <Field
        autoComplete="url"
        disabled={busy}
        error={error}
        label="Your destination"
        onChange={(event) => { setUrl(event.target.value); setError(""); }}
        placeholder="https://your-site.com/a-long-page"
        type="url"
        value={url}
      />
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
          <input checked={isDynamic} className="accent-[#22C55E]" disabled={busy} onChange={(event) => setIsDynamic(event.target.checked)} type="checkbox" />
          Keep destination editable
        </label>
        <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
          <input checked={isPrivate} className="accent-[#22C55E]" disabled={busy} onChange={(event) => setIsPrivate(event.target.checked)} type="checkbox" />
          Private flag
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button disabled={busy} type="submit">{busy ? "Checking URL…" : "Shorten URL"} <ArrowForwardRounded fontSize="small" /></Button>
        <span className="text-xs text-[#A1A1AA]">Sign in is required to save links.</span>
      </div>
    </form>
  );
}

export function LandingPage() {
  usePageMetadata("Short links. More control", "Create short links, change destinations without changing the address, and track total clicks with Hoplink.");
  const hero = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let cancelled = false;
    let animation;
    import("animejs").then(({ animate }) => {
      if (cancelled) return;
      animation = animate(hero.current?.querySelectorAll("[data-hero-item]"), {
        opacity: [0, 1],
        y: [12, 0],
        delay: (_, index) => index * 80,
        duration: 520,
        ease: "outCubic",
      });
    }).catch((error) => {
      console.error("The optional landing animation could not be loaded.", error);
    });
    return () => {
      cancelled = true;
      animation?.cancel();
    };
  }, []);

  return (
    <div ref={hero}>
      <section className="mx-auto grid min-h-[620px] max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[690px] lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div className="hero-enter">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#26332B] bg-[#111613] px-3 py-1.5 text-xs text-[#A1A1AA]">
            <span className="size-1.5 rounded-full bg-[#22C55E]" /> A better kind of short link
          </div>
          <h1 className="max-w-[740px] text-[clamp(3.2rem,7.2vw,6.6rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-[#F5F5F5]">
            Short links.<br /><span className="text-[#22C55E]">More control.</span>
          </h1>
          <p data-hero-item className="mt-6 max-w-[510px] text-base leading-7 text-[#A1A1AA] sm:text-lg sm:leading-8">
            Make a concise link you can keep sharing. When plans change, update where it goes without changing the address.
          </p>
          <div className="mt-9" data-hero-item><ShortenForm /></div>
          <p className="mt-4 text-xs text-[#A1A1AA]">No made-up limits or plans. Start with the links you actually need.</p>
        </div>
        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-5 rounded-[32px] border border-[#26332B]/60" />
          <ProductPreview />
          <div className="mt-4 flex items-center justify-between px-1 text-[11px] text-[#A1A1AA]">
            <span>One address you can count on</span><span className="text-[#22C55E]">Destination stays yours ↗</span>
          </div>
        </div>
      </section>

      <section className="border-y border-[#26332B] bg-[#0D110F]">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_2fr] md:items-center md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]">A link should work around you</p>
          <p className="max-w-3xl text-xl leading-8 tracking-[-0.03em] text-[#D4D4D8] sm:text-2xl sm:leading-9">Campaign changed? Landing page moved? Keep the short address in every message and switch its destination when you need to.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="section-kicker">Built around the address</p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-[-0.055em] text-[#F5F5F5] sm:text-4xl">One link. A destination that can move.</h2>
          </div>
          <div className="divide-y divide-[#26332B] border-y border-[#26332B]">
            <FeatureBlock title="Short URL creation" text="Turn a long destination into a compact link you can copy and share." />
            <FeatureBlock title="Dynamic destinations" text="Update an eligible link's destination while keeping the same short code." />
            <FeatureBlock title="Click totals" text="See the aggregate click count recorded for each link." />
            <FeatureBlock title="Private flag" text="Store and manage the private flag. Redirect access is not restricted by the current backend." />
          </div>
        </div>
      </section>

      <section className="border-y border-[#26332B] bg-[#0D110F]">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="section-kicker">A simple route</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-[#F5F5F5] sm:text-4xl">From long URL to a link you can manage.</h2>
          </div>
          <ol className="space-y-0">
            {["Create a short link from your destination.", "Share the short address wherever it belongs.", "Change the destination later when plans shift.", "Check the total clicks available for each link."].map((step, index) => (
              <li className="flex gap-4 border-b border-[#26332B] py-4 first:pt-0 last:border-0" key={step}>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#26332B] font-mono text-xs text-[#22C55E]">{String(index + 1).padStart(2, "0")}</span>
                <p className="pt-1 text-sm leading-6 text-[#D4D4D8]">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-[#26332B] bg-[#111613] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="section-kicker">Get started</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-0.055em] text-[#F5F5F5]">Keep the link. Change the plan.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[#A1A1AA]">Create your Hoplink account to manage destinations and see link-level click totals.</p>
          </div>
          <ButtonLink className="shrink-0" to="/auth/sign-up">Set up your workspace <ArrowForwardRounded fontSize="small" /></ButtonLink>
        </div>
      </section>
    </div>
  );
}

function FeatureBlock({ title, text }) {
  return (
    <article className="group grid gap-2 py-5 transition-colors duration-200 hover:bg-[#111613] sm:grid-cols-[minmax(170px,.7fr)_1.3fr] sm:gap-6">
      <h3 className="flex items-start gap-3 text-base font-semibold text-[#F5F5F5]"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#22C55E] transition-transform duration-200 group-hover:translate-x-1" />{title}</h3>
      <p className="pl-4 text-sm leading-6 text-[#A1A1AA] sm:pl-0">{text}</p>
    </article>
  );
}

export function FeaturesPage() {
  usePageMetadata("Features", "Create short links, update dynamic destinations, and manage links with aggregate click totals in Hoplink.");
  return (
    <InfoPage
      eyebrow="Features"
      title="The essentials for links that can change."
      intro="Hoplink keeps the short address steady and gives you a clear place to manage each destination."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <FeatureBlock title="Short URL creation" text="Create a short URL from a valid web destination and copy the generated address." />
        <FeatureBlock title="Dynamic destinations" text="Update the destination of a dynamic link without replacing its short code." />
        <FeatureBlock title="Click tracking" text="See total clicks recorded on each link. Historical click timelines and visitor details are not currently available." />
        <FeatureBlock title="Private flag" text="Store and manage the private flag. The current redirect endpoint does not enforce access restrictions." />
        <FeatureBlock title="Link management" text="Review link destinations and click counts, and edit or delete links from your workspace." />
      </div>
    </InfoPage>
  );
}

export function HowItWorksPage() {
  usePageMetadata("How it works", "Learn how to create a Hoplink, share it, update a dynamic destination, and review aggregate click totals.");
  const steps = [
    ["Create a short link", "Enter an HTTP or HTTPS destination. Hoplink creates a short address for it."],
    ["Share the address", "Use the same short URL in a message, page, or campaign."],
    ["Change the destination", "For a dynamic link, update where the address leads without changing its code."],
    ["Review click totals", "Check the aggregate number of clicks recorded for your links."],
  ];
  return (
    <InfoPage eyebrow="How it works" title="A stable address, from first share to next destination." intro="The route is straightforward. Your short link stays readable while the destination can keep up with your plans.">
      <ol className="divide-y divide-[#26332B] border-y border-[#26332B]">
        {steps.map(([title, text], index) => (
          <li className="grid gap-3 py-6 sm:grid-cols-[64px_1fr_1.2fr] sm:items-start" key={title}>
            <span className="font-mono text-sm tabular-nums text-[#22C55E]">0{index + 1}</span>
            <h2 className="font-semibold text-[#F5F5F5]">{title}</h2>
            <p className="text-sm leading-6 text-[#A1A1AA]">{text}</p>
          </li>
        ))}
      </ol>
    </InfoPage>
  );
}

export function PricingPage() {
  usePageMetadata("Pricing", "Hoplink has not published pricing yet. Review the current short-link features without fake plans or payment buttons.");
  return (
    <InfoPage eyebrow="Pricing" title="Pricing is still being worked out." intro="We haven't published a pricing model yet, so there are no plans or payment buttons to sell you.">
      <div className="panel max-w-2xl p-6 sm:p-8">
        <p className="text-sm leading-7 text-[#A1A1AA]">Hoplink is focused on the core link workflow today: creating short links, managing destinations, and reviewing aggregate click totals. We’ll share plan details when they’re confirmed.</p>
        <ButtonLink className="mt-6" to="/auth/sign-up">Try Hoplink <ArrowForwardRounded fontSize="small" /></ButtonLink>
      </div>
    </InfoPage>
  );
}

export function ContactPage() {
  usePageMetadata("Contact", "Find out how to get help with Hoplink while a support message service is being configured.");
  return (
    <InfoPage eyebrow="Contact" title="We’d like to hear what you need." intro="We haven’t connected a message-delivery service yet, so this page won’t pretend to send a request.">
      <div className="panel max-w-2xl p-6 sm:p-8">
        <p className="text-sm leading-7 text-[#A1A1AA]">For an account or link issue, sign in and keep the affected short code handy. A direct support channel will be added when one is configured.</p>
        <ButtonLink className="mt-6" to="/auth/sign-in" variant="secondary">Go to sign in</ButtonLink>
      </div>
    </InfoPage>
  );
}

function InfoPage({ eyebrow, title, intro, children }) {
  return (
    <section className="mx-auto min-h-[65vh] max-w-[1120px] px-5 py-16 sm:px-8 sm:py-24">
      <p className="section-kicker">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.06em] text-[#F5F5F5] sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-[#A1A1AA]">{intro}</p>
      <div className="mt-12">{children}</div>
    </section>
  );
}
