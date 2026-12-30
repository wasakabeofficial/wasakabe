import { useRef, type ReactNode } from "react";
import type { CarouselSelection } from "../../hooks";
import type { ShowcaseSlide } from "../../types";
import { ShowcaseBackground } from "./ShowcaseBackground";
import { ShowcaseCarousel } from "./ShowcaseCarousel";
import { ShowcaseControls } from "./ShowcaseControls";
import { ShowcaseDetailStack } from "./ShowcaseDetailStack";

const MAXIMUM_VISIBLE_CARDS = 3;

/* Medidas de las tarjetas del carrusel según el ancho de pantalla. */
const CARD_SIZE_CLASSES = [
  "[--card-width:9rem] [--card-height:15rem] [--card-gap:0.75rem]",
  "sm:[--card-width:11rem] sm:[--card-height:18rem] sm:[--card-gap:1.25rem]",
  "lg:[--card-width:9rem] lg:[--card-gap:1rem]",
  "xl:[--card-width:12rem] xl:[--card-height:20rem] xl:[--card-gap:1.25rem]",
  "min-[100rem]:[--card-width:15rem] min-[100rem]:[--card-height:24rem]",
].join(" ");

const TONE_CLASSES = {
  brand: { section: "", base: "bg-brand", fade: "to-brand" },
  alternate: {
    section: "bg-surface-alt",
    base: "bg-surface-alt",
    fade: "to-surface-alt",
  },
};

interface ShowcaseProperties {
  anchor: string;
  heading: string;
  slides: readonly ShowcaseSlide[];
  selection: CarouselSelection;
  previousLabel: string;
  nextLabel: string;
  tone: keyof typeof TONE_CLASSES;
  className?: string;
  children?: ReactNode;
}

/* Escaparate a pantalla completa: foto de fondo, detalle del elemento elegido y carrusel con los demás. */
export function Showcase({
  anchor,
  heading,
  slides,
  selection,
  previousLabel,
  nextLabel,
  tone,
  className = "",
  children,
}: ShowcaseProperties) {
  const { visits, position, activeIndex, select, showNext, showPrevious } =
    selection;
  const detailReference = useRef<HTMLDivElement>(null);
  const visibleCards = Math.min(MAXIMUM_VISIBLE_CARDS, slides.length - 1);

  /* La tarjeta pulsada desaparece del carrusel: el foco pasa a su detalle. */
  function selectFromCard(index: number) {
    select(index);
    detailReference.current?.focus({ preventScroll: true });
  }

  return (
    <section
      id={anchor}
      className={`relative isolate flex min-h-[max(40rem,calc(100svh-5rem))] scroll-mt-20 items-center overflow-hidden ${CARD_SIZE_CLASSES} ${TONE_CLASSES[tone].section} ${className}`}
    >
      {children}
      <ShowcaseBackground
        slides={slides}
        visits={visits}
        baseClassName={TONE_CLASSES[tone].base}
        fadeClassName={TONE_CLASSES[tone].fade}
      />
      <div className="relative grid w-full grid-cols-1 gap-10 px-gutter-xl py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pl-[max(2rem,calc((100%-72rem)/2+2rem))]">
        <ShowcaseDetailStack
          heading={heading}
          slides={slides}
          activeIndex={activeIndex}
          containerReference={detailReference}
        />
        {visibleCards > 0 && (
          <div className="flex min-w-0 flex-col gap-gutter-lg">
            <ShowcaseCarousel
              slides={slides}
              position={position}
              visibleCards={visibleCards}
              onSelect={selectFromCard}
            />
            <ShowcaseControls
              position={activeIndex + 1}
              total={slides.length}
              previousLabel={previousLabel}
              nextLabel={nextLabel}
              onPrevious={showPrevious}
              onNext={showNext}
            />
          </div>
        )}
      </div>
    </section>
  );
}
