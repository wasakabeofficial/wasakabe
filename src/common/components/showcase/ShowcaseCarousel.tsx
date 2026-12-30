import type { CSSProperties } from "react";
import { toWrappedIndex } from "../../lib";
import type { ShowcaseSlide } from "../../types";
import { ShowcaseCard } from "./ShowcaseCard";

interface ShowcaseCarouselProperties {
  slides: readonly ShowcaseSlide[];
  position: number;
  visibleCards: number;
  onSelect: (index: number) => void;
}

/*
 * Carrusel sin fin: además de las visibles se dibujan tarjetas a los lados, para que al avanzar o retroceder
 * todas se deslicen juntas sin cruzarse ni aparecer de golpe.
 */
export function ShowcaseCarousel({
  slides,
  position,
  visibleCards,
  onSelect,
}: ShowcaseCarouselProperties) {
  const cardPositions = Array.from(
    Array(visibleCards * 3 + 1).keys(),
    (step) => position - visibleCards + step,
  );

  return (
    <ul
      className="relative h-(--card-height) w-[calc(var(--visible-cards)*var(--card-width)+(var(--visible-cards)-1)*var(--card-gap))] max-w-full overflow-hidden"
      style={{ "--visible-cards": visibleCards } as CSSProperties}
    >
      {cardPositions.map((cardPosition) => {
        const index = toWrappedIndex(cardPosition, slides.length);
        const offset = cardPosition - position - 1;
        return (
          <ShowcaseCard
            key={cardPosition}
            slide={slides[index]}
            number={index + 1}
            offset={offset}
            isVisible={offset >= 0 && offset < visibleCards}
            onSelect={() => onSelect(index)}
          />
        );
      })}
    </ul>
  );
}
