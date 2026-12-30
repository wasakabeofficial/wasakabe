import { toServiceIndex } from "../lib/service-position";
import type { Service } from "../types/service";
import type { Visit } from "../types/visit";

interface ShowcaseBackgroundProperties {
  services: readonly Service[];
  visits: readonly Visit[];
}

/* La foto nueva aparece encima de la anterior, que sigue entera debajo: el fondo nunca se apaga. */
export function ShowcaseBackground({ services, visits }: ShowcaseBackgroundProperties) {
  return (
    <div aria-hidden="true" className="showcase-backdrop absolute inset-0 -z-10 bg-brand">
      {visits.map((visit) => (
        <img
          key={visit.serial}
          src={services[toServiceIndex(visit.position, services.length)].image}
          alt=""
          decoding="async"
          className="showcase-photo absolute inset-0 size-full object-cover"
        />
      ))}
      <div className="showcase-shade absolute inset-0" />
    </div>
  );
}
