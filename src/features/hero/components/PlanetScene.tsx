import { useRef } from "react";
import { PLANET_DESCRIPTION } from "../constants/hero-content";
import { usePlanetAnimation } from "../hooks/use-planet-animation";

export function PlanetScene() {
  const canvasReference = useRef<HTMLCanvasElement>(null);
  usePlanetAnimation(canvasReference);

  return (
    <div className="relative flex items-center justify-center lg:col-span-5">
      <div className="anim-earth relative aspect-square w-full max-w-md">
        <div aria-hidden="true" className="absolute inset-6 rounded-full bg-accent-light/15 blur-2xl" />
        {/* Respaldo para navegadores sin WebGL2: el lienzo queda transparente encima. */}
        <div aria-hidden="true" className="absolute inset-[11%] rounded-full bg-[radial-gradient(circle_at_68%_30%,#2b6f93,#0f2c40_55%,#081622)]" />
        <canvas ref={canvasReference} role="img" aria-label={PLANET_DESCRIPTION} className="relative size-full" />
        <div aria-hidden="true" className="anamorphic-flare pointer-events-none absolute top-1/4 -right-10 -left-10 h-1 opacity-85" />
        <div aria-hidden="true" className="pointer-events-none absolute top-1/4 right-12 size-3 rounded-full bg-warm-light opacity-90 blur-[2px]" />
      </div>
    </div>
  );
}
