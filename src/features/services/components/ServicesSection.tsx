import { SectionContainer, SectionHeading } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { SERVICES } from "../constants/services";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  return (
    <SectionContainer anchor={SECTION_ANCHORS.services} tone="grid">
      <SectionHeading eyebrow="Servicios" title="Lo que hacemos por tu negocio" />
      <ul className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
        {SERVICES.map((service, index) => (
          <li key={service.identifier}>
            <ServiceCard service={service} position={index + 1} />
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}
