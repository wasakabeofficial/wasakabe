import { MaterialSymbol } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { SHOWCASE_CONTENT } from "../constants/showcase-content";
import type { Service } from "../types/service";

interface ServiceDetailProperties {
  service: Service;
  isActive: boolean;
}

export function ServiceDetail({ service, isActive }: ServiceDetailProperties) {
  return (
    <div className="showcase-detail flex flex-col items-start gap-gutter-lg [grid-area:1/1]" data-active={isActive} inert={!isActive}>
      <h3 className="font-condensed text-[clamp(2.5rem,4.4vw,4.75rem)] leading-[1.04] font-semibold text-balance text-on-brand uppercase">
        {service.title}
      </h3>
      <p className="max-w-md font-body text-body-lg text-pretty text-on-dark">{service.description}</p>
      <a
        href={`#${SECTION_ANCHORS.contact}`}
        aria-label={`${SHOWCASE_CONTENT.action} sobre ${service.title}`}
        className="group inline-flex items-center gap-gutter-md rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
      >
        <span className="grid size-12 place-items-center rounded-full bg-warm-light text-title-lg text-night transition-transform group-hover:scale-110">
          <MaterialSymbol name="arrow_forward" />
        </span>
        <span className="rounded-full border border-on-brand/40 px-5 py-2.5 font-label text-label-mono text-on-brand uppercase transition-colors group-hover:border-warm-light group-hover:text-warm-light">
          {SHOWCASE_CONTENT.action}
        </span>
      </a>
    </div>
  );
}
