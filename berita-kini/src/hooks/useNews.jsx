import { useEffect, useState } from "react";
import { fetchNews } from "../api/news.js";

export default function useNews(source, category) {
  const [state, setState] = useState({ items: [], loading: true, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!source || !category) {
      setState({ items: [], loading: false, error: null });
      return;
    }
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    fetchNews(source, category, controller.signal)
      .then((items) => setState({ items, loading: false, error: null }))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({ items: [], loading: false, error: err.message });
      });

    return () => controller.abort();
  }, [source, category, attempt]);

  return { ...state, reload: () => setAttempt((n) => n + 1) };
}
