import { useEffect, type RefObject } from "react";
import {
  createPlanetRenderer,
  type PlanetRenderer,
} from "../lib/planet-renderer";

export function usePlanetAnimation(
  canvasReference: RefObject<HTMLCanvasElement | null>,
) {
  useEffect(() => {
    const canvas = canvasReference.current;
    if (!canvas) return;
    let renderer: PlanetRenderer;
    try {
      renderer = createPlanetRenderer(canvas);
    } catch (error) {
      console.warn("Sin planeta en 3D:", error);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let pendingFrame = 0;
    let isVisible = true;

    const drawFrame = (timestamp: number) => {
      renderer.draw(timestamp / 1000);
      pendingFrame =
        prefersReducedMotion || !isVisible
          ? 0
          : requestAnimationFrame(drawFrame);
    };
    const scheduleFrame = () => {
      if (!pendingFrame) pendingFrame = requestAnimationFrame(drawFrame);
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) scheduleFrame();
    });
    const sizeObserver = new ResizeObserver(scheduleFrame);
    visibilityObserver.observe(canvas);
    sizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(pendingFrame);
      visibilityObserver.disconnect();
      sizeObserver.disconnect();
      renderer.destroy();
    };
  }, [canvasReference]);
}
