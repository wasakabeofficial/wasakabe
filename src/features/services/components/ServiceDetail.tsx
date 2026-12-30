import { ShowcaseAction } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { SHOWCASE_CONTENT } from "../constants/showcase-content";
import type { Service } from "../types/service";

interface ServiceDetailProperties {
  service: Service;
}

export function ServiceDetail({ service }: ServiceDetailProperties) {
  return (
    <>
      <h3 className="font-condensed text-[clamp(2.5rem,4.4vw,4.75rem)] leading-[1.04] font-semibold text-balance text-on-brand uppercase">
        {service.title}
      </h3>
      <p className="max-w-md font-body text-body-lg text-pretty text-on-dark">
        {service.description}
      </p>
      <ShowcaseAction
        label={SHOWCASE_CONTENT.action}
        symbol="arrow_forward"
        address={`#${SECTION_ANCHORS.contact}`}
        accessibleLabel={`${SHOWCASE_CONTENT.action} sobre ${service.title}`}
      />
    </>
  );
}
