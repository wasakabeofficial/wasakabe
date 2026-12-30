import { generateStars } from "../lib/generate-stars";

const STARS = generateStars(53, 240);

/* El mundo visto desde órbita: cielo profundo, nebulosa en los azules de la marca y el horizonte abajo. */
export function SpaceBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="space-nebula absolute inset-0" />
      <div className="space-galaxy-band absolute -inset-[20%]" />
      <svg className="absolute inset-0 size-full fill-on-surface">
        {STARS.map((star) => (
          <circle
            key={star.identifier}
            cx={`${star.horizontalPercent}%`}
            cy={`${star.verticalPercent}%`}
            r={star.radius}
            opacity={star.opacity}
            className={star.isTwinkling ? "star-twinkle" : undefined}
            style={{ animationDelay: `${star.delaySeconds}s` }}
          />
        ))}
      </svg>
      <div className="space-horizon absolute top-[calc(100%-3.5rem)] -right-1/4 -left-1/4 h-40 bg-surface" />
    </div>
  );
}
