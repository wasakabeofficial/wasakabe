import { requestSupabase } from "../../../common/services";
import type { Article } from "../types/article";

interface ArticleRow {
  slug: string;
  category: string;
  title: string;
  summary: string;
  image_url: string;
  link_url: string | null;
}

const ARTICLES_PATH =
  "blog_articles?select=slug,category,title,summary,image_url,link_url&is_published=eq.true&order=position.asc";

export async function fetchPublishedArticles(
  signal: AbortSignal,
): Promise<Article[]> {
  const response = await requestSupabase(ARTICLES_PATH, { signal });
  const rows = (await response.json()) as ArticleRow[];

  return rows.map((row) => ({
    identifier: row.slug,
    category: row.category,
    title: row.title,
    summary: row.summary,
    image: row.image_url,
    link: row.link_url,
  }));
}
