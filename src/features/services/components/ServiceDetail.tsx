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
    /* El detalle que sale se desvanece rápido y el nuevo entra después, para que los textos no se encimen. */
    <div
      className="flex translate-y-4 flex-col items-start gap-gutter-lg opacity-0 transition-[opacity,translate] duration-300 [grid-area:1/1] data-[active=true]:translate-y-0 data-[active=true]:opacity-100 data-[active=true]:delay-250 data-[active=true]:duration-700 data-[active=true]:ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none"
      data-active={isActive}
      inert={!isActive}
    >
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
