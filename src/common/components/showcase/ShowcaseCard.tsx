import type { CSSProperties } from "react";
import type { ShowcaseSlide } from "../../types";

interface ShowcaseCardProperties {
  slide: ShowcaseSlide;
  number: number;
  /** Lugar en el carrusel: 0 es la primera tarjeta visible. */
  offset: number;
  isVisible: boolean;
  onSelect: () => void;
}

export function ShowcaseCard({
  slide,
  number,
  offset,
  isVisible,
  onSelect,
}: ShowcaseCardProperties) {
  return (
    <li
      className="absolute top-0 left-0 h-(--card-height) w-(--card-width) translate-x-[calc(var(--offset)*(var(--card-width)+var(--card-gap)))] opacity-0 transition-[translate,opacity] duration-850 ease-[cubic-bezier(0.65,0,0.35,1)] data-[visible=true]:opacity-100 motion-reduce:transition-none"
      style={{ "--offset": offset } as CSSProperties}
      data-visible={isVisible}
      inert={!isVisible}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Ver ${slide.title}`}
        className="group relative flex size-full cursor-pointer flex-col justify-end overflow-hidden rounded-xl border border-on-brand/20 text-left transition-colors duration-300 hover:border-warm-light/70 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent-light"
      >
        <img
          src={slide.image}
          alt=""
          fetchPriority="low"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-600 group-hover:scale-107 motion-reduce:transition-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-night/94 via-night/30 via-55% to-transparent"
        />
        <span className="relative flex flex-col gap-gutter-xs p-3 xl:p-gutter-md">
          <span aria-hidden="true" className="h-px w-6 bg-on-brand" />
          <span className="font-label text-label-sm text-on-dark">
            {String(number).padStart(2, "0")}
          </span>
          <span className="font-condensed text-base leading-5 font-semibold text-on-brand uppercase xl:text-title-lg xl:leading-6">
            {slide.cardTitle}
          </span>
        </span>
      </button>
    </li>
  );
}
