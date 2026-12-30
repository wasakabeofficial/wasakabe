import { useHighlightCycle } from "../../../common/hooks";
import { HERO_CONTENT } from "../constants/hero-content";
import { calculateOrbitPosition } from "../lib/calculate-orbit-position";
import type { HeroHighlight } from "../types/hero-highlight";
import { OrbitNode } from "./OrbitNode";
import { OrbitPaths } from "./OrbitPaths";
import { PlanetScene } from "./PlanetScene";

const ORBIT_RADIUS_PERCENT = 40;
const HIGHLIGHT_INTERVAL_MILLISECONDS = 2600;

interface ServiceOrbitProperties {
  highlights: readonly HeroHighlight[];
}

/* El negocio del visitante al centro y los servicios girando a su alrededor. */
export function ServiceOrbit({ highlights }: ServiceOrbitProperties) {
  const { activeIndex, activate, release } = useHighlightCycle(
    highlights.length,
    HIGHLIGHT_INTERVAL_MILLISECONDS,
  );
  const positions = Array.from(highlights.keys(), (index) =>
    calculateOrbitPosition(index, highlights.length, ORBIT_RADIUS_PERCENT),
  );

  return (
    <div className="flex items-center justify-center py-gutter-lg lg:py-0">
      {/* Crece hasta donde permitan el ancho de la columna y el alto de la pantalla. */}
      <div className="@container relative animate-earth motion-reduce:animate-none aspect-square w-[min(100%,max(20rem,calc(100svh-13rem)))] max-w-184">
        <OrbitPaths
          positions={positions}
          activeIndex={activeIndex}
          radiusPercent={ORBIT_RADIUS_PERCENT}
        />
        <PlanetScene />
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-warm-light/60 bg-night/85 px-4 py-1.5 font-headline text-body-sm font-bold whitespace-nowrap text-on-brand @md:px-6 @md:py-2 @md:text-title-md @2xl:text-title-lg">
          {HERO_CONTENT.orbitCenter}
        </p>
        <ul
          aria-label={HERO_CONTENT.orbitLabel}
          className="pointer-events-none absolute inset-0"
        >
          {highlights.map((highlight, index) => (
            <OrbitNode
              key={highlight.identifier}
              highlight={highlight}
              position={positions[index]}
              isActive={index === activeIndex}
              onActivate={() => activate(index)}
              onRelease={release}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
