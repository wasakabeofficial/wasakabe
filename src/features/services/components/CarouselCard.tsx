import type { CSSProperties } from "react";
import type { Service } from "../types/service";

interface CarouselCardProperties {
  service: Service;
  number: number;
  /** Lugar en el carrusel: 0 es la primera tarjeta visible. */
  offset: number;
  isVisible: boolean;
  onSelect: () => void;
}

export function CarouselCard({ service, number, offset, isVisible, onSelect }: CarouselCardProperties) {
  return (
    <li className="showcase-card absolute top-0 left-0" style={{ "--offset": offset } as CSSProperties} data-visible={isVisible} inert={!isVisible}>
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Ver ${service.title}`}
        className="relative flex size-full cursor-pointer flex-col justify-end overflow-hidden rounded-xl border border-on-brand/20 text-left transition-colors duration-300 hover:border-warm-light/70 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent-light"
      >
        <img src={service.image} alt="" fetchPriority="low" decoding="async" className="showcase-card-photo absolute inset-0 size-full object-cover" />
        <span aria-hidden="true" className="showcase-card-shade absolute inset-0" />
        <span className="relative flex flex-col gap-gutter-xs p-3 xl:p-gutter-md">
          <span aria-hidden="true" className="h-px w-6 bg-on-brand" />
          <span className="font-label text-label-sm text-on-dark">{String(number).padStart(2, "0")}</span>
          <span className="font-condensed text-base leading-5 font-semibold text-on-brand uppercase xl:text-title-lg xl:leading-6">
            {service.shortTitle}
          </span>
        </span>
      </button>
    </li>
  );
}
