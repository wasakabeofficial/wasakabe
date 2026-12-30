import { useMemo } from "react";
import { generateStars } from "../lib/generate-stars";

interface StarFieldProperties {
  seed: number;
  quantity: number;
}

/* Llena de estrellas al contenedor posicionado que lo envuelve. */
export function StarField({ seed, quantity }: StarFieldProperties) {
  const stars = useMemo(() => generateStars(seed, quantity), [seed, quantity]);

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full fill-on-surface"
    >
      {stars.map((star) => (
        <circle
          key={star.identifier}
          cx={`${star.horizontalPercent}%`}
          cy={`${star.verticalPercent}%`}
          r={star.radius}
          opacity={star.opacity}
          className={
            star.isTwinkling
              ? "animate-star-twinkle motion-reduce:animate-none"
              : undefined
          }
          style={{ animationDelay: `${star.delaySeconds}s` }}
        />
      ))}
    </svg>
  );
}
