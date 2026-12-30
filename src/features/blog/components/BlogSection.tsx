import { Showcase } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { useCarouselSelection } from "../../../common/hooks";
import { BLOG_CONTENT } from "../constants/articles";
import { useArticles } from "../hooks/use-articles";
import { ArticleDetail } from "./ArticleDetail";

export function BlogSection() {
  const articles = useArticles();
  const selection = useCarouselSelection(articles.length);
  const slides = articles.map((article) => ({
    identifier: article.identifier,
    image: article.image,
    cardTitle: article.category,
    title: article.title,
    detail: <ArticleDetail article={article} />,
  }));

  return (
    <Showcase
      anchor={SECTION_ANCHORS.blog}
      heading={BLOG_CONTENT.heading}
      slides={slides}
      selection={selection}
      previousLabel={BLOG_CONTENT.previousLabel}
      nextLabel={BLOG_CONTENT.nextLabel}
      tone="alternate"
    />
  );
}
