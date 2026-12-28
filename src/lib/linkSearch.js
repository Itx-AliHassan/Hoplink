/**
 * Isolated client-side search, filter, sort, and pagination helpers for links.
 * Kept separate so it can be replaced with server-side querying if the backend
 * adds query parameters in the future.
 */

export function filterLinks(links = [], { query = "", type = "all" } = {}) {
  const list = Array.isArray(links) ? links : [];
  const normalizedQuery = query.trim().toLowerCase();

  return list.filter((link) => {
    if (type === "dynamic" && link?.isDynamic !== true) return false;
    if (type === "static" && link?.isDynamic !== false) return false;

    if (!normalizedQuery) return true;

    const shortCode = String(link?.shortCode ?? "").toLowerCase();
    const shortLink = String(link?.shortLink ?? "").toLowerCase();
    const originalUrl = String(link?.originalUrl ?? "").toLowerCase();

    return (
      shortCode.includes(normalizedQuery) ||
      shortLink.includes(normalizedQuery) ||
      originalUrl.includes(normalizedQuery)
    );
  });
}

function toTimestamp(value) {
  if (!value) return 0;
  const parsed = new Date(value).getTime();
  return Number.isFinite(parsed) ? parsed : 0;
}

function toClicks(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : -1;
}

export function sortLinks(links = [], sortBy = "newest") {
  const list = Array.isArray(links) ? [...links] : [];

  list.sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return toTimestamp(a?.createdAt) - toTimestamp(b?.createdAt);
      case "clicks_desc":
        return toClicks(b?.clicks) - toClicks(a?.clicks);
      case "clicks_asc":
        return toClicks(a?.clicks) - toClicks(b?.clicks);
      case "newest":
      default:
        return toTimestamp(b?.createdAt) - toTimestamp(a?.createdAt);
    }
  });

  return list;
}

export function paginateLinks(links = [], { page = 1, pageSize = 6 } = {}) {
  const list = Array.isArray(links) ? links : [];
  const safePageSize = Math.max(1, pageSize);
  const totalItems = list.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safePageSize;

  return {
    items: list.slice(start, start + safePageSize),
    totalItems,
    totalPages,
    page: safePage,
    pageSize: safePageSize,
  };
}

export function queryLinks(links, options = {}) {
  const { query = "", type = "all", sortBy = "newest", page = 1, pageSize = 6 } = options;
  const filtered = filterLinks(links, { query, type });
  const sorted = sortLinks(filtered, sortBy);
  return paginateLinks(sorted, { page, pageSize });
}
