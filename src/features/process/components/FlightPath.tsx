import { useId } from "react";

/* Pasa por el centro de cada etapa: en horizontal cada cuarto, en vertical a 224, 160, 96 y 32 px. */
const TRAJECTORY =
  "M0 250 C25 250 25 224 50 224 C100 224 100 160 150 160 C200 160 200 96 250 96 C300 96 300 32 350 32 C378 32 390 18 400 0";

interface FlightPathProperties {
  colors: readonly string[];
}

/* Ruta de despegue que une las etapas en escritorio, con un destello que la recorre. */
export function FlightPath({ colors }: FlightPathProperties) {
  const gradientIdentifier = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 256"
      preserveAspectRatio="none"
      fill="none"
      className="pointer-events-none absolute inset-x-0 top-0 hidden h-64 w-full overflow-visible lg:block scroll-driven:animate-trajectory-reveal scroll-driven:[animation-timeline:--process] scroll-driven:[animation-range:cover_2%_cover_22%]"
    >
      <defs>
        <linearGradient
          id={gradientIdentifier}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="400"
          y2="0"
        >
          {colors.map((color, position) => (
            <stop
              key={color}
              offset={(position + 0.5) / colors.length}
              stopColor={color}
            />
          ))}
        </linearGradient>
      </defs>
      <path
        d={TRAJECTORY}
        stroke={`url(#${gradientIdentifier})`}
        strokeWidth="2"
        strokeDasharray="4 8"
        vectorEffect="non-scaling-stroke"
        className="animate-orbit-ring motion-reduce:animate-none"
      />
      <path
        d={TRAJECTORY}
        stroke={`url(#${gradientIdentifier})`}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="90 4000"
        vectorEffect="non-scaling-stroke"
        className="animate-trajectory-pulse motion-reduce:hidden"
      />
    </svg>
  );
}
