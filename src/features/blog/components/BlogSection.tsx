import { SectionContainer, SectionHeading } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { ARTICLES } from "../constants/articles";
import { ArticleCard } from "./ArticleCard";

export function BlogSection() {
  return (
    <SectionContainer anchor={SECTION_ANCHORS.blog} tone="grid">
      <SectionHeading eyebrow="Blog" title="Ideas y reflexiones" />
      <ul className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
        {ARTICLES.map((article) => (
          <li key={article.title}>
            <ArticleCard {...article} />
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}
