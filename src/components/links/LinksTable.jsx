import { useMemo, useState } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import LinkRow from "./LinkRow.jsx";
import EmptyState from "../common/EmptyState.jsx";
import Button from "../common/Button.jsx";
import { extractShortCode } from "../../lib/utils.jsx";

const PAGE_SIZE = 10;

export default function LinksTable({
  links = [],
  onEdit,
  onDelete,
  onCreate,
}) {
  const [search, setSearch] = useState("");
  const [filterMode, setFilterMode] = useState("all"); // all | dynamic | static | private
  const [sortBy, setSortBy] = useState("newest"); // newest | oldest | clicks-desc | clicks-asc
  const [page, setPage] = useState(1);

  const filteredLinks = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = links.filter((link) => {
      const code = extractShortCode(link).toLowerCase();
      const url = (link.originalUrl || "").toLowerCase();
      const matchesSearch = !query || code.includes(query) || url.includes(query);

      if (!matchesSearch) return false;
      if (filterMode === "dynamic") return Boolean(link.isDynamic);
      if (filterMode === "static") return !link.isDynamic;
      if (filterMode === "private") return Boolean(link.isPrivate);
      return true;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "oldest") {
        return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
      }
      if (sortBy === "clicks-desc") {
        return Number(b.clicks || 0) - Number(a.clicks || 0);
      }
      if (sortBy === "clicks-asc") {
        return Number(a.clicks || 0) - Number(b.clicks || 0);
      }
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
  }, [links, search, filterMode, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredLinks.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedLinks = filteredLinks.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  function handleFilterChange(mode) {
    setFilterMode(mode);
    setPage(1);
  }

  function handleSortChange(value) {
    setSortBy(value);
    setPage(1);
  }

  if (!links.length) {
    return (
      <EmptyState
        title="You do not have any short links yet"
        description="Create your first Hoplink URL to start sharing and managing destinations."
        actionLabel="Create Link"
        onAction={onCreate}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-[#26332B] bg-[#111613] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <SearchRoundedIcon
            sx={{ fontSize: 18 }}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#A1A1AA]"
          />
          <label htmlFor="links-search" className="sr-only">
            Search links by short code or destination URL
          </label>
          <input
            id="links-search"
            type="search"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search short code or destination URL..."
            className="min-h-[42px] w-full rounded-xl border border-[#26332B] bg-[#0D110F] pr-3.5 pl-10 text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA] focus:border-[#22C55E] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter links">
            {[
              { id: "all", label: "All" },
              { id: "dynamic", label: "Dynamic" },
              { id: "static", label: "Static" },
              { id: "private", label: "Private" },
            ].map((item) => {
              const active = filterMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleFilterChange(item.id)}
                  aria-pressed={active}
                  className={
                    active
                      ? "min-h-[36px] cursor-pointer rounded-lg border border-[#22C55E] bg-[#22C55E]/15 px-3 text-xs font-semibold text-[#22C55E]"
                      : "min-h-[36px] cursor-pointer rounded-lg border border-[#26332B] bg-[#0D110F] px-3 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F5]"
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="links-sort" className="text-xs text-[#A1A1AA]">
              Sort
            </label>
            <select
              id="links-sort"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="min-h-[36px] rounded-lg border border-[#26332B] bg-[#0D110F] px-3 text-xs font-medium text-[#F5F5F5] focus:border-[#22C55E] focus:outline-none"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="clicks-desc">Most clicks</option>
              <option value="clicks-asc">Fewest clicks</option>
            </select>
          </div>
        </div>
      </div>

      {filteredLinks.length === 0 ? (
        <EmptyState
          title="No links match your current filters"
          description="Try clearing your search term or switching the link filter back to All."
          actionLabel="Reset filters"
          onAction={() => {
            setSearch("");
            setFilterMode("all");
            setPage(1);
          }}
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#26332B] bg-[#111613]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#26332B] bg-[#0D110F] text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  <th className="px-5 py-3.5">Short URL</th>
                  <th className="px-5 py-3.5">Original Destination</th>
                  <th className="px-5 py-3.5 text-right">Clicks</th>
                  <th className="px-5 py-3.5">Flags</th>
                  <th className="px-5 py-3.5">Created</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26332B]">
                {paginatedLinks.map((link) => (
                  <LinkRow
                    key={link._id || extractShortCode(link)}
                    link={link}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#26332B] bg-[#0D110F] px-5 py-3.5 text-xs text-[#A1A1AA]">
            <p>
              Showing {(safePage - 1) * PAGE_SIZE + 1} to{" "}
              {Math.min(safePage * PAGE_SIZE, filteredLinks.length)} of{" "}
              {filteredLinks.length} links
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                icon={<ChevronLeftRoundedIcon sx={{ fontSize: 16 }} />}
              >
                Prev
              </Button>
              <span className="px-2 font-mono text-xs text-[#F5F5F5]">
                {safePage} / {totalPages}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                trailingIcon={<ChevronRightRoundedIcon sx={{ fontSize: 16 }} />}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
