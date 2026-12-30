import { toWrappedIndex } from "../../lib";
import type { ShowcaseSlide, Visit } from "../../types";

interface ShowcaseBackgroundProperties {
  slides: readonly ShowcaseSlide[];
  visits: readonly Visit[];
  /** Color con el que se funden los bordes de arriba y de abajo. */
  baseClassName: string;
  fadeClassName: string;
}

/* La foto nueva aparece encima de la anterior, que sigue entera debajo: el fondo nunca se apaga. */
export function ShowcaseBackground({
  slides,
  visits,
  baseClassName,
  fadeClassName,
}: ShowcaseBackgroundProperties) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 -z-10 mask-[linear-gradient(to_bottom,transparent,black_16rem)] ${baseClassName}`}
    >
      {visits.map((visit) => (
        <img
          key={visit.serial}
          src={slides[toWrappedIndex(visit.position, slides.length)].image}
          alt=""
          decoding="async"
          className="absolute inset-0 size-full animate-showcase-photo object-cover motion-reduce:animate-none"
        />
      ))}
      {/* Oscurece el lado del texto y funde el borde inferior con la sección que sigue. */}
      <div className="absolute inset-0 bg-linear-to-r from-night/90 via-surface-alt/64 via-45% to-brand/20" />
      <div
        className={`absolute inset-0 bg-linear-to-b from-transparent from-74% ${fadeClassName}`}
      />
    </div>
  );
}
