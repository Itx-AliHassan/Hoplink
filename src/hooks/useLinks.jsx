import { useCallback, useEffect, useState } from "react";
import { getLinks } from "../services/linkService";

export default function useLinks() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await getLinks();
      if (!Array.isArray(data?.links)) throw new Error("The service returned an unexpected links response.");
      setLinks(data.links);
    } catch (requestError) {
      setError(requestError?.response?.data?.message || requestError.message || "Could not load your links.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(reload);
  }, [reload]);

  return { links, setLinks, loading, error, reload };
}
