import type { CSSProperties } from "react";
import { MaterialSymbol } from "../../../common/components";
import { BLOG_CONTENT, type Article } from "../constants/articles";
import { ArticleArtwork } from "./ArticleArtwork";

interface ArticleCardProperties {
  article: Article;
  position: number;
  isFeatured: boolean;
}

export function ArticleCard({ article, position, isFeatured }: ArticleCardProperties) {
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-outline bg-surface-card shadow-card transition duration-300 hover:-translate-y-1 hover:border-(--accent-color) hover:shadow-card-hover motion-reduce:transition-none"
      style={{ "--accent-color": article.color } as CSSProperties}
    >
      <div className={`relative overflow-hidden bg-night ${isFeatured ? "min-h-64 flex-1 sm:min-h-80" : "h-48 shrink-0"}`}>
        <div aria-hidden="true" className="absolute inset-0 bg-grid bg-size-[24px_24px]" />
        <div aria-hidden="true" className="absolute inset-0 bg-radial from-(--accent-color)/25 to-transparent to-70%" />
        <ArticleArtwork identifier={article.identifier} />
        <p className="absolute top-gutter-md left-gutter-md rounded-full border border-(--accent-color)/40 bg-night/85 px-3 py-1 font-label text-label-mono text-(--accent-color) uppercase">
          {article.category}
        </p>
        <span aria-hidden="true" className="absolute top-gutter-sm right-gutter-md font-condensed text-5xl font-semibold text-on-brand/15">
          {String(position).padStart(2, "0")}
        </span>
      </div>
      <div className={`flex flex-col items-start gap-gutter-md ${isFeatured ? "p-gutter-lg sm:p-gutter-xl" : "p-gutter-lg"}`}>
        <h3
          className={
            isFeatured
              ? "font-condensed text-[clamp(1.5rem,3.4vw,2.75rem)] leading-[1.12] font-semibold text-balance text-on-surface uppercase"
              : "font-title text-title-lg text-balance text-on-surface"
          }
        >
          {article.title}
        </h3>
        <p className="font-body text-body-md text-pretty text-on-surface-variant">{article.summary}</p>
        {/* Los artículos aún no existen: se anuncian en lugar de enlazarse. */}
        <p className="inline-flex items-center gap-gutter-sm rounded-full border border-(--accent-color)/40 px-3 py-1.5 font-label text-label-mono text-(--accent-color) uppercase">
          <MaterialSymbol name="schedule" className="text-title-md!" />
          {BLOG_CONTENT.status}
        </p>
      </div>
    </article>
  );
}
