import { useEffect } from "react";

export default function usePageMetadata(title, description) {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const fullTitle = title ? `${title} | Hoplink` : "Hoplink: Short links. More control.";
    document.title = fullTitle;

    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement("meta");
        metaDescription.setAttribute("name", "description");
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute("content", description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && typeof window !== "undefined") {
      canonical.setAttribute("href", window.location.href);
    }
  }, [title, description]);
}
