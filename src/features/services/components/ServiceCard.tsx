import { MaterialSymbol, SurfaceCard } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import type { Service } from "../types/service";

interface ServiceCardProperties {
  service: Service;
  position: number;
}

export function ServiceCard({ service, position }: ServiceCardProperties) {
  return (
    <SurfaceCard
      as="article"
      className="flex h-full flex-col justify-between gap-gutter-lg rounded-lg p-gutter-xl transition-colors hover:border-outline-strong"
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-md">
          <span className="font-label text-label-mono text-primary">{String(position).padStart(2, "0")}</span>
          <span className="inline-flex size-11 items-center justify-center rounded-md bg-primary-tint text-primary-deep">
            <MaterialSymbol name={service.symbol} className="text-title-lg" />
          </span>
        </header>
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-lg text-on-surface">{service.title}</h3>
          <p className="font-body text-body-md text-pretty text-on-surface-variant">{service.description}</p>
        </div>
      </div>
      <footer>
        <a
          href={`#${SECTION_ANCHORS.contact}`}
          aria-label={`Saber más sobre ${service.title}`}
          className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary transition-colors hover:text-primary-deep"
        >
          Saber más
          <MaterialSymbol name="arrow_forward" className="text-title-md" />
        </a>
      </footer>
    </SurfaceCard>
  );
}
