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
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand mask-[linear-gradient(to_bottom,transparent,black_16rem)]">
      {visits.map((visit) => (
        <img
          key={visit.serial}
          src={services[toServiceIndex(visit.position, services.length)].image}
          alt=""
          decoding="async"
          className="absolute inset-0 size-full animate-showcase-photo object-cover motion-reduce:animate-none"
        />
      ))}
      {/* Oscurece el lado del texto y funde el borde inferior con la sección que sigue. */}
      <div className="absolute inset-0 bg-linear-to-r from-night/90 via-surface-alt/64 via-45% to-brand/20" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent from-74% to-brand" />
    </div>
  );
}
