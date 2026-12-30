import type { Ref } from "react";
import type { ShowcaseSlide } from "../../types";
import { ShowcaseDetail } from "./ShowcaseDetail";

interface ShowcaseDetailStackProperties {
  heading: string;
  slides: readonly ShowcaseSlide[];
  activeIndex: number;
  containerReference: Ref<HTMLDivElement>;
}

/* Todos los detalles ocupan el mismo lugar: se funden entre sí y la sección no cambia de alto. */
export function ShowcaseDetailStack({
  heading,
  slides,
  activeIndex,
  containerReference,
}: ShowcaseDetailStackProperties) {
  return (
    <div
      ref={containerReference}
      tabIndex={-1}
      className="flex flex-col gap-gutter-lg outline-none"
    >
      <h2 className="flex items-center gap-gutter-md font-label text-label-mono text-accent-light uppercase">
        <span aria-hidden="true" className="h-px w-10 bg-accent-light" />
        {heading}
      </h2>
      <p aria-live="polite" className="sr-only">
        {slides[activeIndex].title}
      </p>
      <div className="grid">
        {slides.map((slide, index) => (
          <ShowcaseDetail
            key={slide.identifier}
            isActive={index === activeIndex}
          >
            {slide.detail}
          </ShowcaseDetail>
        ))}
      </div>
    </div>
  );
}
