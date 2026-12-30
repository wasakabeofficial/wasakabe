import type { OrbitPosition } from "../lib/calculate-orbit-position";

interface OrbitPathsProperties {
  positions: readonly OrbitPosition[];
  activeIndex: number;
  radiusPercent: number;
}

/* Va detrás del planeta: cada línea se ve desde su superficie hasta el servicio. */
export function OrbitPaths({
  positions,
  activeIndex,
  radiusPercent,
}: OrbitPathsProperties) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      {/* Órbitas lejanas que se salen del cuadro y unen el mundo con el fondo. */}
      <circle
        cx="50"
        cy="50"
        r="62"
        className="stroke-accent-light/12"
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx="50"
        cy="50"
        r="86"
        className="stroke-accent-light/8"
        vectorEffect="non-scaling-stroke"
      />
      <g className="origin-[50px_50px] animate-satellite motion-reduce:animate-none">
        <circle cx="112" cy="50" r="0.7" className="fill-accent-light" />
      </g>
      <g className="origin-[50px_50px] animate-satellite-reverse motion-reduce:animate-none">
        <circle cx="50" cy="-36" r="0.5" className="fill-warm-light" />
      </g>
      <ellipse
        cx="50"
        cy="50"
        rx="50"
        ry="19"
        transform="rotate(-23 50 50)"
        className="stroke-accent-light/15"
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx="50"
        cy="50"
        r={radiusPercent}
        className="animate-orbit-ring stroke-accent-light/40 [stroke-dasharray:3_9] motion-reduce:animate-none"
        vectorEffect="non-scaling-stroke"
      />
      {positions.map((position, index) => (
        <line
          key={`${position.horizontalPercent}-${position.verticalPercent}`}
          x1="50"
          y1="50"
          x2={position.horizontalPercent}
          y2={position.verticalPercent}
          strokeWidth={index === activeIndex ? 2 : 1}
          vectorEffect="non-scaling-stroke"
          className={
            index === activeIndex
              ? "animate-orbit-flow stroke-warm-light [stroke-dasharray:6_8] motion-reduce:animate-none"
              : "stroke-outline-strong"
          }
        />
      ))}
    </svg>
  );
}
