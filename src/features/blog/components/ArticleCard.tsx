import { MaterialSymbol, SurfaceCard } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";

interface ArticleCardProperties {
  category: string;
  title: string;
  summary: string;
}

export function ArticleCard({ category, title, summary }: ArticleCardProperties) {
  return (
    <SurfaceCard
      as="article"
      className="flex h-full flex-col justify-between gap-gutter-lg rounded-lg p-gutter-xl transition-colors hover:border-outline-strong"
    >
      <div className="flex flex-col gap-gutter-md">
        <p className="font-label text-label-mono text-primary uppercase">{category}</p>
        <h3 className="font-title text-title-lg text-balance text-on-surface">{title}</h3>
        <p className="font-body text-body-md text-pretty text-on-surface-variant">{summary}</p>
      </div>
      <footer>
        {/* Los artículos aún no existen: como en el diseño, el enlace se queda en la sección. */}
        <a
          href={`#${SECTION_ANCHORS.blog}`}
          className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary transition-colors hover:text-primary-deep"
        >
          Leer artículo
          <MaterialSymbol name="arrow_forward" className="text-title-md" />
        </a>
      </footer>
    </SurfaceCard>
  );
}
