export function extractLinksPayload(response) {
  const data = response?.data;

  if (Array.isArray(data)) {
    return { links: data, isPartial: false };
  }

  if (data && typeof data === "object") {
    const list = Array.isArray(data.links)
      ? data.links
      : Array.isArray(data.data)
      ? data.data
      : Array.isArray(data.data?.links)
      ? data.data.links
      : null;

    if (list) {
      const total = data.total ?? data.pagination?.total ?? data.data?.total;
      const totalPages = data.totalPages ?? data.pagination?.totalPages ?? data.data?.totalPages;
      const hasMore = data.hasMore ?? data.pagination?.hasMore ?? false;
      const isPartial =
        Boolean(hasMore) ||
        (typeof total === "number" && total > list.length) ||
        (typeof totalPages === "number" && totalPages > 1);

      return { links: list, isPartial };
    }
  }

  return { links: [], isPartial: false };
}

export function extractSingleLink(response) {
  const data = response?.data;
  if (!data || typeof data !== "object") return null;
  if (data.link && typeof data.link === "object") return data.link;
  if (data.data && typeof data.data === "object" && !Array.isArray(data.data)) {
    if (data.data.link && typeof data.data.link === "object") return data.data.link;
    return data.data;
  }
  return data;
}

export function extractUserProfile(response) {
  const data = response?.data;
  if (!data || typeof data !== "object") return null;
  if (data.user && typeof data.user === "object") return data.user;
  if (data.profile && typeof data.profile === "object") return data.profile;
  if (data.data && typeof data.data === "object" && !Array.isArray(data.data)) {
    if (data.data.user && typeof data.data.user === "object") return data.data.user;
    return data.data;
  }
  return data;
}

export function computeLinkStats(links = [], isPartial = false) {
  const list = Array.isArray(links) ? links : [];
  let totalClicks = 0;
  let dynamicLinks = 0;
  let staticLinks = 0;
  let missingClicksCount = 0;
  let missingTypeCount = 0;

  for (const link of list) {
    if (typeof link?.clicks === "number" && Number.isFinite(link.clicks)) {
      totalClicks += link.clicks;
    } else {
      missingClicksCount += 1;
    }

    if (link?.isDynamic === true) {
      dynamicLinks += 1;
    } else if (link?.isDynamic === false) {
      staticLinks += 1;
    } else {
      missingTypeCount += 1;
    }
  }

  return {
    totalLinks: list.length,
    totalClicks,
    dynamicLinks,
    staticLinks,
    missingClicksCount,
    missingTypeCount,
    isComplete: !isPartial && missingClicksCount === 0 && missingTypeCount === 0,
  };
}

export function getRecentLinks(links = [], limit = 5) {
  if (!Array.isArray(links)) return [];
  const copy = [...links];
  copy.sort((a, b) => {
    const timeA = a?.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b?.createdAt ? new Date(b.createdAt).getTime() : 0;
    const validA = Number.isFinite(timeA) ? timeA : 0;
    const validB = Number.isFinite(timeB) ? timeB : 0;
    return validB - validA;
  });
  return copy.slice(0, limit);
}
