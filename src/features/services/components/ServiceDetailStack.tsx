import type { Ref } from "react";
import { SHOWCASE_CONTENT } from "../constants/showcase-content";
import type { Service } from "../types/service";
import { ServiceDetail } from "./ServiceDetail";

interface ServiceDetailStackProperties {
  services: readonly Service[];
  activeIndex: number;
  containerReference: Ref<HTMLDivElement>;
}

/* Todos los detalles ocupan el mismo lugar: se funden entre sí y la sección no cambia de alto. */
export function ServiceDetailStack({ services, activeIndex, containerReference }: ServiceDetailStackProperties) {
  return (
    <div ref={containerReference} tabIndex={-1} className="flex flex-col gap-gutter-lg outline-none">
      <h2 className="flex items-center gap-gutter-md font-label text-label-mono text-accent-light uppercase">
        <span aria-hidden="true" className="h-px w-10 bg-accent-light" />
        {SHOWCASE_CONTENT.title}
      </h2>
      <p aria-live="polite" className="sr-only">
        {services[activeIndex].title}
      </p>
      <div className="grid">
        {services.map((service, index) => (
          <ServiceDetail key={service.identifier} service={service} isActive={index === activeIndex} />
        ))}
      </div>
    </div>
  );
}
