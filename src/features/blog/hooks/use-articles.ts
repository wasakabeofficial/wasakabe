import { useEffect, useState } from "react";
import { FALLBACK_ARTICLES } from "../constants/articles";
import { fetchPublishedArticles } from "../services/fetch-published-articles";
import type { Article } from "../types/article";

/* Artículos publicados en Supabase; mientras no lleguen, los de respaldo, para que la sección nunca quede vacía. */
export function useArticles(): readonly Article[] {
  const [articles, setArticles] =
    useState<readonly Article[]>(FALLBACK_ARTICLES);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublishedArticles(controller.signal)
      .then((published) => {
        if (published.length > 0) setArticles(published);
      })
      .catch((failure: unknown) => {
        if (!controller.signal.aborted)
          console.warn("Blog: se muestran los artículos de respaldo.", failure);
      });
    return () => controller.abort();
  }, []);

  return articles;
}
