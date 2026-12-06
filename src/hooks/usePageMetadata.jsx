import { useEffect } from "react";

export default function usePageMetadata(title, description) {
  useEffect(() => {
    document.title = `${title} | Hoplink`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
    const canonical = document.querySelector('link[rel="canonical"]');
    const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
    if (canonical) canonical.setAttribute("href", new URL(window.location.pathname, siteUrl).href);
  }, [title, description]);
}
