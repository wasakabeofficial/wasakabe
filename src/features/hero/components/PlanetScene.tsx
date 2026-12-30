import { useRef } from "react";
import { PLANET_DESCRIPTION } from "../constants/hero-content";
import { usePlanetAnimation } from "../hooks/use-planet-animation";

export function PlanetScene() {
  const canvasReference = useRef<HTMLCanvasElement>(null);
  usePlanetAnimation(canvasReference);

  return (
    <div className="absolute inset-[13%]">
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-accent-light/15 blur-2xl"
      />
      {/* Respaldo para navegadores sin WebGL2: el lienzo queda transparente encima. */}
      <div
        aria-hidden="true"
        className="absolute inset-[11%] rounded-full bg-[radial-gradient(circle_at_68%_30%,#2b6f93,#0f2c40_55%,#081622)]"
      />
      <canvas
        ref={canvasReference}
        role="img"
        aria-label={PLANET_DESCRIPTION}
        className="relative size-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[22%] -right-6 -left-6 h-1 bg-lens-flare opacity-70 blur-[1px]"
      />
    </div>
  );
}
