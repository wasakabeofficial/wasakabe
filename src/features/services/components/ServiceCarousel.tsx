import { VISIBLE_CARDS } from "../constants/showcase-content";
import { toServiceIndex } from "../lib/service-position";
import type { Service } from "../types/service";
import { CarouselCard } from "./CarouselCard";

interface ServiceCarouselProperties {
  services: readonly Service[];
  position: number;
  onSelect: (serviceIndex: number) => void;
}

/*
 * Carrusel sin fin: además de las visibles se dibujan tarjetas a los lados, para que al avanzar o retroceder
 * todas se deslicen juntas sin cruzarse ni aparecer de golpe.
 */
export function ServiceCarousel({ services, position, onSelect }: ServiceCarouselProperties) {
  const cardPositions = Array.from(Array(VISIBLE_CARDS * 3 + 1).keys(), (step) => position - VISIBLE_CARDS + step);

  return (
    <ul className="relative h-(--card-height) w-[calc(3*var(--card-width)+2*var(--card-gap))] max-w-full overflow-hidden">
      {cardPositions.map((cardPosition) => {
        const serviceIndex = toServiceIndex(cardPosition, services.length);
        const offset = cardPosition - position - 1;
        return (
          <CarouselCard
            key={cardPosition}
            service={services[serviceIndex]}
            number={serviceIndex + 1}
            offset={offset}
            isVisible={offset >= 0 && offset < VISIBLE_CARDS}
            onSelect={() => onSelect(serviceIndex)}
          />
        );
      })}
    </ul>
  );
}
