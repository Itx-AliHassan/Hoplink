import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { useClerk } from "@clerk/react";
import { toast } from "react-hot-toast";
import AddRounded from "@mui/icons-material/AddRounded";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import LinkOutlined from "@mui/icons-material/LinkOutlined";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";
import PersonOutlineRounded from "@mui/icons-material/PersonOutlineRounded";
import { Button, ButtonLink, EmptyState, ErrorState, Field, Loader } from "../components/common";
import { LinkFormModal, LinksTable } from "../components/links";
import useLinks from "../hooks/useLinks";
import { getAppShortUrl, getErrorMessage, getLinkFields, formatDate, hostFromUrl } from "../lib/utils";
import { profileSchema } from "../lib/schema";
import { getLink } from "../services/linkService";
import { getProfile, updateProfile } from "../services/userService";
import usePageMetadata from "../hooks/usePageMetadata";

export function DashboardPage() {
  usePageMetadata("Dashboard", "Manage your Hoplink short addresses and review the total click counts returned by the service.");
  const { links, loading, error, reload } = useLinks();
  const [createOpen, setCreateOpen] = useState(false);
  const totalClicks = useMemo(() => links.reduce((sum, link) => sum + getLinkFields(link).clicks, 0), [links]);
  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="section-kicker">Your link workspace</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.045em] text-[#F5F5F5] sm:text-3xl">Everything in one place.</h2>
          <p className="mt-2 text-sm text-[#A1A1AA]">Manage stable addresses and where they lead.</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}><AddRounded fontSize="small" /> Create link</Button>
      </section>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total links" value={loading ? "Loading" : error ? "Unavailable" : links.length.toLocaleString()} icon={<LinkOutlined />} note="Links in your workspace" />
        <StatCard label="Total clicks" value={loading ? "Loading" : error ? "Unavailable" : totalClicks.toLocaleString()} icon={<BarChartOutlined />} note="Aggregate clicks across your links" />
        <div className="panel flex items-center gap-4 p-5">
          <span className="grid size-10 place-items-center rounded-xl bg-[#171D19] text-[#22C55E]"><PersonOutlineRounded /></span>
          <div><p className="text-sm font-medium text-[#F5F5F5]">Keep the address</p><p className="mt-1 text-xs text-[#A1A1AA]">Update a dynamic destination anytime.</p></div>
        </div>
      </div>
      <section className="panel overflow-hidden">
        <header className="flex items-center justify-between gap-4 border-b border-[#26332B] p-4 sm:px-5">
          <div><h2 className="font-semibold text-[#F5F5F5]">Recent links</h2><p className="mt-1 text-xs text-[#64748B]">Your latest created addresses</p></div>
          <Link className="inline-flex items-center gap-1 text-sm font-medium text-[#22C55E] hover:underline" to="/links">View all <ArrowForwardRounded fontSize="small" /></Link>
        </header>
        <LinksTable compact error={error} links={links} loading={loading} onRefresh={reload} onRetry={reload} />
      </section>
      {createOpen && <LinkFormModal onClose={() => setCreateOpen(false)} onSaved={reload} />}
    </div>
  );
}

function StatCard({ label, value, icon, note }) {
  return (
    <article className="panel p-5">
      <div className="flex items-start justify-between">
        <span className="grid size-10 place-items-center rounded-xl bg-[#171D19] text-[#22C55E]">{icon}</span>
        <span className="text-[11px] text-[#64748B]">All time</span>
      </div>
      <p className="mt-6 font-mono text-3xl font-medium tracking-[-0.04em] tabular-nums text-[#F5F5F5]">{value}</p>
      <p className="mt-1 text-sm font-medium text-[#A1A1AA]">{label}</p>
      <p className="mt-3 text-xs text-[#64748B]">{note}</p>
    </article>
  );
}

export function LinksPage() {
  usePageMetadata("My links", "Search, sort, and manage your Hoplink destinations, short codes, and aggregate click counts.");
  const { links, loading, error, reload } = useLinks();
  const { search } = useLocation();
  const [createOpen, setCreateOpen] = useState(() => new URLSearchParams(search).get("create") === "1");
  const params = new URLSearchParams(search);
  const initialUrl = params.get("url") || "";
  const initialDynamic = params.get("dynamic") !== "false";
  const initialPrivate = params.get("private") === "true";
  return (
    <section className="panel overflow-hidden">
      <header className="flex flex-col justify-between gap-4 border-b border-[#26332B] p-4 sm:flex-row sm:items-center sm:px-5">
        <div><h2 className="font-semibold text-[#F5F5F5]">My links</h2><p className="mt-1 text-xs text-[#64748B]">Search and manage each short address.</p></div>
        <Button onClick={() => setCreateOpen(true)}><AddRounded fontSize="small" /> Create link</Button>
      </header>
      <LinksTable error={error} links={links} loading={loading} onRefresh={reload} onRetry={reload} />
      {createOpen && <LinkFormModal initialDynamic={initialDynamic} initialPrivate={initialPrivate} initialUrl={initialUrl} onClose={() => setCreateOpen(false)} onSaved={reload} />}
    </section>
  );
}

export function AnalyticsPage() {
  usePageMetadata("Analytics", "Review aggregate click totals for Hoplink links. Historical click and visitor metrics are not available.");
  const { links, loading, error, reload } = useLinks();
  const ordered = useMemo(() => [...links].sort((a, b) => getLinkFields(b).clicks - getLinkFields(a).clicks), [links]);
  const total = useMemo(() => links.reduce((sum, link) => sum + getLinkFields(link).clicks, 0), [links]);
  if (loading) return <Loader full label="Loading available analytics" />;
  if (error) return <ErrorState message={error} onRetry={reload} title="Analytics are unavailable" />;
  return (
    <div className="space-y-6">
      <div>
        <p className="section-kicker">Aggregate reporting</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.045em] text-[#F5F5F5]">Clicks, without guesswork.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#A1A1AA]">The current service records a total click counter for each link. It does not provide daily history, unique visitors, referrers, devices, or location.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <StatCard label="Recorded clicks" value={total.toLocaleString()} icon={<BarChartOutlined />} note="Sum of the clicks returned for your links" />
        <StatCard label="Links tracked" value={links.length.toLocaleString()} icon={<LinkOutlined />} note="Links currently returned by the service" />
      </div>
      <section className="panel overflow-hidden">
        <header className="border-b border-[#26332B] p-5"><h2 className="font-semibold text-[#F5F5F5]">Links by click total</h2><p className="mt-1 text-xs text-[#64748B]">Select a row to see the details available for that link.</p></header>
        {ordered.length ? (
          <div className="divide-y divide-[#26332B]">
            {ordered.map((link, index) => {
              const item = getLinkFields(link);
              return (
                <Link className="group flex items-center gap-4 px-5 py-4 transition hover:bg-[#171D19]" key={link._id || item.shortCode} to={`/analytics/${encodeURIComponent(item.shortCode)}`}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#0D110F] font-mono text-xs text-[#64748B]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-[#22C55E]">{getAppShortUrl(item.shortCode)}</span><span className="mt-1 block truncate text-xs text-[#64748B]">{hostFromUrl(item.originalUrl)}</span></span>
                  <span className="font-mono text-sm tabular-nums text-[#F5F5F5]">{item.clicks.toLocaleString()} <span className="font-sans text-xs text-[#64748B]">clicks</span></span>
                  <ArrowForwardRounded className="text-[#64748B] transition group-hover:translate-x-1 group-hover:text-[#22C55E]" fontSize="small" />
                </Link>
              );
            })}
          </div>
        ) : <EmptyState title="No click data yet" message="Create a short link to begin tracking aggregate clicks." action={<ButtonLink to="/links">Create a link</ButtonLink>} />}
      </section>
      <p className="text-xs leading-5 text-[#64748B]">No time series or visitor profile is available from the current API, so this view does not estimate or invent one.</p>
    </div>
  );
}

export function LinkAnalyticsPage() {
  const { shortCode } = useParams();
  usePageMetadata(`Link ${shortCode}`, `Review the destination, status, timestamps, and aggregate click total for Hoplink ${shortCode}.`);
  const [link, setLink] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await getLink(shortCode);
      if (!data?.link) throw new Error("The service returned no link details.");
      setLink({ ...data.link, shortCode });
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Link details could not be loaded."));
    } finally {
      setLoading(false);
    }
  }, [shortCode]);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  if (loading) return <Loader full label="Loading link details" />;
  if (error) return <ErrorState message={error} onRetry={load} title="Link details are unavailable" />;
  const item = getLinkFields(link);
  return (
    <div className="space-y-6">
      <div>
        <Link className="text-sm text-[#22C55E] hover:underline" to="/analytics">← Analytics overview</Link>
        <p className="section-kicker mt-6">Link details</p>
        <h2 className="mt-2 break-all text-2xl font-semibold tracking-[-0.04em] text-[#F5F5F5]">{getAppShortUrl(item.shortCode)}</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total clicks" value={item.clicks.toLocaleString()} icon={<BarChartOutlined />} note="Aggregate count returned by the service" />
        <DetailCard label="Destination" value={item.originalUrl} href={item.originalUrl} />
        <DetailCard label="Created" value={formatDate(item.createdAt)} />
        <DetailCard label="Last updated" value={formatDate(item.updatedAt)} />
      </div>
      <section className="panel p-5">
        <h3 className="font-semibold text-[#F5F5F5]">Link settings</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className={`status-pill ${item.isDynamic ? "status-green" : ""}`}>{item.isDynamic ? "Dynamic destination" : "Static destination"}</span>
          <span className="status-pill">{item.isPrivate ? "Private flag set" : "Private flag off"}</span>
        </div>
        <p className="mt-5 border-t border-[#26332B] pt-4 text-sm leading-6 text-[#A1A1AA]">The API only exposes an aggregate click count. Daily activity, unique visitors, devices, referrers, and location are not available. The private flag is stored, but the current redirect endpoint does not enforce access restrictions.</p>
      </section>
    </div>
  );
}

function DetailCard({ label, value, href }) {
  return (
    <article className="panel min-w-0 p-5">
      <p className="text-xs text-[#64748B]">{label}</p>
      {href ? <a className="mt-3 block truncate text-sm font-medium text-[#22C55E] hover:underline" href={href} rel="noreferrer" target="_blank">{value}<OpenInNewRounded className="ml-1 align-middle" fontSize="inherit" /></a> : <p className="mt-3 truncate text-sm font-medium text-[#F5F5F5]">{value}</p>}
    </article>
  );
}

export function SettingsPage() {
  usePageMetadata("Settings", "Update your Hoplink profile and manage authentication settings through Clerk.");
  const { openUserProfile, signOut } = useClerk();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setFetchError("");
    try {
      const { data } = await getProfile();
      if (!data?.user) throw new Error("The service returned no profile.");
      setProfile(data.user);
    } catch (requestError) {
      setFetchError(getErrorMessage(requestError, "Profile could not be loaded."));
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void Promise.resolve().then(loadProfile); }, [loadProfile]);

  async function save(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const form = new FormData(event.currentTarget);
    const changes = {};
    for (const key of ["firstName", "lastName", "email"]) {
      const value = String(form.get(key) || "").trim();
      if (value !== String(profile?.[key] || "")) changes[key] = value;
    }
    if (!Object.keys(changes).length) {
      setSuccess("Your profile is already up to date.");
      return;
    }
    const parsed = profileSchema.safeParse(changes);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Check your profile details.");
      return;
    }
    setBusy(true);
    try {
      const { data } = await updateProfile(parsed.data);
      if (!data?.user) throw new Error("The service did not confirm the profile update.");
      setProfile(data.user);
      setSuccess("Profile updated.");
      toast.success("Profile updated.");
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Your profile could not be updated."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div><p className="section-kicker">Account</p><h2 className="mt-2 text-2xl font-semibold tracking-[-0.045em] text-[#F5F5F5]">Settings</h2><p className="mt-2 text-sm text-[#A1A1AA]">Your profile is stored in Hoplink. Authentication is managed by Clerk.</p></div>
      {loading ? <Loader label="Loading profile" /> : fetchError ? <ErrorState message={fetchError} onRetry={loadProfile} title="Profile unavailable" /> : (
        <section className="panel p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-[#26332B] pb-5">
            {profile?.imageUrl
              ? <img alt="" className="size-10 rounded-xl object-cover" src={profile.imageUrl} />
              : <span className="grid size-10 place-items-center rounded-xl bg-[#171D19] text-[#22C55E]"><PersonOutlineRounded /></span>}
            <div><h3 className="font-semibold text-[#F5F5F5]">Profile details</h3><p className="mt-1 text-xs text-[#64748B]">Changes are saved to your Hoplink profile.</p></div>
          </div>
          <form className="space-y-5" onSubmit={save}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field defaultValue={profile?.firstName || ""} label="First name" name="firstName" />
              <Field defaultValue={profile?.lastName || ""} label="Last name" name="lastName" />
            </div>
            <Field defaultValue={profile?.email || ""} label="Email address" name="email" type="email" />
            {error && <p className="text-sm text-[#F87171]" role="alert">{error}</p>}
            {success && <p className="text-sm text-[#22C55E]" role="status">{success}</p>}
            <Button disabled={busy} type="submit">{busy ? "Saving…" : "Save profile"}</Button>
          </form>
        </section>
      )}
      <section className="panel flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
        <div><h3 className="font-semibold text-[#F5F5F5]">Password and connected accounts</h3><p className="mt-1 max-w-xl text-sm leading-6 text-[#A1A1AA]">Manage your password, Google connection, and account security through Clerk.</p></div>
        <Button onClick={() => openUserProfile()} variant="secondary">Manage with Clerk <ArrowForwardRounded fontSize="small" /></Button>
      </section>
      <section className="panel border-[#EF4444]/25 p-5 sm:p-7">
        <h3 className="font-semibold text-[#F5F5F5]">Account management</h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#A1A1AA]">Sign out from this device. Permanent deletion is unavailable until the service can safely remove the Hoplink profile before deleting the Clerk account.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => signOut({ redirectUrl: "/" })} variant="secondary">Sign out</Button>
          <Button disabled title="Waiting for a backend deletion flow that preserves profile consistency." className="border border-[#EF4444]/40 bg-transparent text-[#F87171] hover:bg-[#EF4444]/10">Delete account unavailable</Button>
        </div>
      </section>
    </div>
  );
}
