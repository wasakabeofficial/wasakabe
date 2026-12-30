import { ShowcaseAction } from "../../../common/components";
import { BLOG_CONTENT } from "../constants/articles";
import type { Article } from "../types/article";

interface ArticleDetailProperties {
  article: Article;
}

export function ArticleDetail({ article }: ArticleDetailProperties) {
  return (
    <>
      <p className="font-label text-label-mono text-warm-light uppercase">
        {article.category}
      </p>
      <h3 className="max-w-2xl font-condensed text-[clamp(2rem,3.4vw,3.5rem)] leading-[1.1] font-semibold text-balance text-on-brand uppercase">
        {article.title}
      </h3>
      <p className="max-w-md font-body text-body-lg text-pretty text-on-dark">
        {article.summary}
      </p>
      <ShowcaseAction
        label={article.link ? BLOG_CONTENT.action : BLOG_CONTENT.status}
        symbol={article.link ? "arrow_forward" : "schedule"}
        address={article.link ?? undefined}
        accessibleLabel={`${BLOG_CONTENT.action}: ${article.title}`}
      />
    </>
  );
}
