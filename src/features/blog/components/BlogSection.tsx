import { DisplayHeading, SectionContainer } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { ARTICLES, BLOG_CONTENT } from "../constants/articles";
import { ArticleCard } from "./ArticleCard";

/* Portada de revista: el destacado ocupa la izquierda y los demás se apilan a la derecha. */
export function BlogSection() {
  return (
    <SectionContainer anchor={SECTION_ANCHORS.blog} tone="grid" layoutClassName="flex flex-col gap-16">
      <DisplayHeading eyebrow={BLOG_CONTENT.eyebrow} title={BLOG_CONTENT.title} highlight={BLOG_CONTENT.highlight} />
      <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-12">
        {ARTICLES.map((article, index) => (
          <li key={article.identifier} className={index === 0 ? "md:col-span-2 lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}>
            <ArticleCard article={article} position={index + 1} isFeatured={index === 0} />
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}
