import { useMemo, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-hot-toast";
import AddRounded from "@mui/icons-material/AddRounded";
import AnalyticsOutlined from "@mui/icons-material/AnalyticsOutlined";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import EditOutlined from "@mui/icons-material/EditOutlined";
import LaunchRounded from "@mui/icons-material/LaunchRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import { Button, EmptyState, Field, Loader, Modal, Toggle } from "./common";
import { getAppShortUrl, getErrorMessage, getLinkFields, hostFromUrl, formatDate } from "../lib/utils";
import { linkSchema, linkUpdateSchema } from "../lib/schema";
import { createLink, deleteLink, updateLink } from "../services/linkService";

export function LinkFormModal({ initialLink, initialUrl = "", initialDynamic = true, initialPrivate = false, onClose, onSaved }) {
  const isEditing = Boolean(initialLink);
  const original = getLinkFields(initialLink);
  const [url, setUrl] = useState(isEditing ? original.originalUrl : initialUrl);
  const [isDynamic, setIsDynamic] = useState(isEditing ? original.isDynamic : initialDynamic);
  const [isPrivate, setIsPrivate] = useState(isEditing ? original.isPrivate : initialPrivate);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [createdLink, setCreatedLink] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    const body = isEditing
      ? {
          ...(url !== original.originalUrl ? { url } : {}),
          ...(isDynamic !== original.isDynamic ? { isDynamic } : {}),
          ...(isPrivate !== original.isPrivate ? { isPrivate } : {}),
        }
      : { originalUrl: url, isDynamic, isPrivate };
    const parsed = isEditing
      ? linkUpdateSchema.safeParse(body)
      : linkSchema.safeParse(body);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Check the highlighted fields.");
      return;
    }
    setBusy(true);
    try {
      if (isEditing) {
        const { data } = await updateLink(original.shortCode, parsed.data);
        const saved = data?.link;
        const mismatch = Object.entries(parsed.data).some(([key, value]) => {
          const field = key === "url" ? "originalUrl" : key;
          return saved && saved[field] !== value;
        });
        if (!saved || mismatch) {
          throw new Error("The service did not confirm the requested changes. The link was not marked as updated.");
        }
        toast.success("Link updated.");
      } else {
        const { data } = await createLink({
          url: parsed.data.originalUrl,
          isDynamic: parsed.data.isDynamic,
          isPrivate: parsed.data.isPrivate,
        });
        if (!data?.link?.shortCode) {
          throw new Error("The service did not return the generated short link.");
        }
        await onSaved();
        setCreatedLink(getAppShortUrl(data.link.shortCode));
        toast.success("Short link created.");
        return;
      }
      await onSaved();
      onClose();
    } catch (requestError) {
      setError(getErrorMessage(requestError, requestError.message || "The link could not be saved."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      description={isEditing ? "The short code stays the same while you update its destination or settings." : "Create a short address for an HTTP or HTTPS destination."}
      onClose={onClose}
      title={isEditing ? "Edit link" : "Create a link"}
    >
      <form className="space-y-5" onSubmit={submit}>
        {createdLink && (
          <div className="rounded-xl border border-[#22C55E]/30 bg-[#22C55E]/[0.06] p-4">
            <p className="text-xs text-[#A1A1AA]">Your new short address</p>
            <a className="mt-2 block break-all text-sm font-medium text-[#22C55E] underline-offset-4 hover:underline" href={createdLink} rel="noreferrer" target="_blank">{createdLink}</a>
            <Button className="mt-4" onClick={async () => {
              try {
                await navigator.clipboard.writeText(createdLink);
                toast.success("Short link copied.");
              } catch {
                toast.error("Clipboard access was blocked. Select and copy the address.");
              }
            }} variant="secondary"><ContentCopyRounded fontSize="small" /> Copy link</Button>
          </div>
        )}
        {isEditing && (
          <div className="rounded-xl border border-[#26332B] bg-[#0D110F] p-3.5">
            <p className="text-xs text-[#64748B]">Short address (unchanged)</p>
            <p className="mt-1 break-all text-sm font-medium text-[#22C55E]">{getAppShortUrl(original.shortCode)}</p>
          </div>
        )}
        <Field
          autoFocus
          error={error}
          label="Destination URL"
          onChange={(event) => { setUrl(event.target.value); setError(""); }}
          placeholder="https://example.com/page"
          type="url"
          value={url}
        />
        <div className="space-y-3">
          <Toggle checked={isDynamic} description="Change where this short link leads later." label="Dynamic destination" onChange={setIsDynamic} />
          <Toggle checked={isPrivate} description="Store the private flag. The current redirect endpoint does not enforce access restrictions." label="Private flag" onChange={setIsPrivate} />
        </div>
        {error && <p className="text-sm text-[#F87171]" role="alert">{error}</p>}
        <div className="flex justify-end gap-3 border-t border-[#26332B] pt-5">
          {createdLink
            ? <Button onClick={onClose} variant="secondary">Done</Button>
            : <Button disabled={busy} onClick={onClose} variant="secondary">Cancel</Button>}
          {!createdLink && <Button disabled={busy} type="submit">{busy ? "Saving…" : isEditing ? "Save changes" : "Create link"}</Button>}
        </div>
      </form>
    </Modal>
  );
}

export function DeleteLinkDialog({ link, onClose, onDeleted }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const item = getLinkFields(link);
  async function confirm() {
    setBusy(true);
    setError("");
    try {
      await deleteLink(item.shortCode);
      toast.success("Link deleted.");
      await onDeleted();
      onClose();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "The link could not be deleted."));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal description="This action cannot be undone. The short address will stop working." onClose={onClose} title="Delete this link?">
      <p className="break-all rounded-xl border border-[#26332B] bg-[#0D110F] p-3 text-sm text-[#D4D4D8]">{getAppShortUrl(item.shortCode)}</p>
      {error && <p className="mt-3 text-sm text-[#F87171]" role="alert">{error}</p>}
      <div className="mt-6 flex justify-end gap-3">
        <Button disabled={busy} onClick={onClose} variant="secondary">Keep link</Button>
        <Button className="bg-[#EF4444] text-white hover:bg-[#DC2626]" disabled={busy} onClick={confirm}>{busy ? "Deleting…" : "Delete permanently"}</Button>
      </div>
    </Modal>
  );
}

export function LinksTable({ links, loading, error, onRetry, onRefresh, compact = false }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [direction, setDirection] = useState("desc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [modal, setModal] = useState(null);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = links.filter((link) => {
      const item = getLinkFields(link);
      return !normalized || [item.shortCode, getAppShortUrl(item.shortCode), item.shortLink, item.originalUrl].some((value) => value.toLowerCase().includes(normalized));
    });
    result.sort((left, right) => {
      const a = getLinkFields(left)[sortBy];
      const b = getLinkFields(right)[sortBy];
      const compare = typeof a === "number" ? a - b : String(a || "").localeCompare(String(b || ""));
      return direction === "asc" ? compare : -compare;
    });
    return result;
  }, [links, query, sortBy, direction]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pages);
  const visible = compact ? filtered.slice(0, 5) : filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function changeSort(field) {
    if (sortBy === field) setDirection((value) => value === "asc" ? "desc" : "asc");
    else { setSortBy(field); setDirection(field === "createdAt" ? "desc" : "asc"); }
  }

  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Short link copied.");
    } catch {
      toast.error("Clipboard access was blocked. Select and copy the address.");
    }
  }

  if (loading) return <Loader label="Loading your links" />;
  if (error) return <div className="p-5 text-sm text-[#F87171]" role="alert">{error} <button className="ml-2 underline underline-offset-4" onClick={onRetry} type="button">Retry</button></div>;
  if (!links.length) {
    return <EmptyState message="Create your first short link to see its destination, settings, and click total here." title="No links yet" action={<Button onClick={() => setModal({ type: "create" })}><AddRounded fontSize="small" /> Create a link</Button>} />;
  }
  if (!filtered.length) return <EmptyState title="No matching links" message="Try a different search term or clear the search field." action={<Button onClick={() => setQuery("")} variant="secondary">Clear search</Button>} />;

  return (
    <>
      {!compact && (
        <div className="flex flex-col gap-3 border-b border-[#26332B] p-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block w-full sm:max-w-sm">
            <SearchRounded className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" fontSize="small" />
            <input aria-label="Search links" className="field pl-10" onChange={(event) => setQuery(event.target.value)} placeholder="Search short URL or destination" value={query} />
          </label>
          <p className="text-xs text-[#64748B]">{filtered.length} {filtered.length === 1 ? "link" : "links"}</p>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="data-table min-w-[780px]">
          <thead>
            <tr>
              <th><button onClick={() => changeSort("shortCode")} type="button">Short address {sortBy === "shortCode" ? (direction === "asc" ? "↑" : "↓") : ""}</button></th>
              <th>Destination</th>
              <th><button onClick={() => changeSort("clicks")} type="button">Clicks {sortBy === "clicks" ? (direction === "asc" ? "↑" : "↓") : ""}</button></th>
              <th>Type</th>
              <th><button onClick={() => changeSort("createdAt")} type="button">Created {sortBy === "createdAt" ? (direction === "asc" ? "↑" : "↓") : ""}</button></th>
              {!compact && <th className="text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {visible.map((link) => <LinkRow key={link._id || link.shortCode} link={link} compact={compact} onCopy={copy} onEdit={() => setModal({ type: "edit", link })} onDelete={() => setModal({ type: "delete", link })} />)}
          </tbody>
        </table>
      </div>
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#26332B] px-4 py-3">
          <label className="flex items-center gap-2 text-xs text-[#64748B]">Rows
            <select className="select-field" onChange={(event) => setPageSize(Number(event.target.value))} value={pageSize}>
              {[8, 16, 32].map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
          </label>
          <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
            <span>Page {currentPage} of {pages}</span>
            <Button disabled={currentPage <= 1} onClick={() => setPage((value) => value - 1)} variant="secondary">Previous</Button>
            <Button disabled={currentPage >= pages} onClick={() => setPage((value) => value + 1)} variant="secondary">Next</Button>
          </div>
        </div>
      )}
      {modal?.type === "create" && <LinkFormModal onClose={() => setModal(null)} onSaved={onRefresh} />}
      {modal?.type === "edit" && <LinkFormModal initialLink={modal.link} onClose={() => setModal(null)} onSaved={onRefresh} />}
      {modal?.type === "delete" && <DeleteLinkDialog link={modal.link} onClose={() => setModal(null)} onDeleted={onRefresh} />}
    </>
  );
}

function LinkRow({ link, compact, onCopy, onEdit, onDelete }) {
  const item = getLinkFields(link);
  return (
    <tr>
      <td>
        <div className="flex max-w-[190px] items-center gap-2">
          <a className="truncate font-medium text-[#22C55E] hover:underline" href={getAppShortUrl(item.shortCode)} rel="noreferrer" target="_blank">{getAppShortUrl(item.shortCode)}</a>
          <button aria-label={`Copy ${getAppShortUrl(item.shortCode)}`} className="table-icon" onClick={() => onCopy(getAppShortUrl(item.shortCode))} type="button"><ContentCopyRounded fontSize="inherit" /></button>
        </div>
      </td>
      <td>
        <a className="flex max-w-[260px] items-center gap-1.5 truncate text-[#D4D4D8] hover:text-[#F5F5F5]" href={item.originalUrl} rel="noreferrer" target="_blank">
          <span className="truncate">{hostFromUrl(item.originalUrl)}</span><LaunchRounded className="shrink-0 text-[#64748B]" fontSize="inherit" />
        </a>
        <p className="mt-1 max-w-[260px] truncate text-xs text-[#64748B]">{item.originalUrl}</p>
      </td>
      <td className="font-mono tabular-nums text-[#F5F5F5]">{item.clicks.toLocaleString()}</td>
      <td>
        <div className="flex flex-wrap gap-1.5">
          <span className={`status-pill ${item.isDynamic ? "status-green" : ""}`}>{item.isDynamic ? "Dynamic" : "Static"}</span>
          {item.isPrivate && <span className="status-pill" title="Private flag stored; redirect access is not restricted">Private flag</span>}
        </div>
      </td>
      <td className="whitespace-nowrap text-[#A1A1AA]">{formatDate(item.createdAt)}</td>
      {!compact && (
        <td>
          <div className="flex justify-end gap-1">
            <Link aria-label={`Analytics for ${item.shortCode}`} className="table-icon" to={`/analytics/${encodeURIComponent(item.shortCode)}`}><AnalyticsOutlined fontSize="small" /></Link>
            <button aria-label={`Edit ${item.shortCode}`} className="table-icon" onClick={onEdit} type="button"><EditOutlined fontSize="small" /></button>
            <button aria-label={`Delete ${item.shortCode}`} className="table-icon hover:text-[#EF4444]" onClick={onDelete} type="button"><DeleteOutlineRounded fontSize="small" /></button>
          </div>
        </td>
      )}
    </tr>
  );
}
