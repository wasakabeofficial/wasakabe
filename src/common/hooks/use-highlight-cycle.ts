import { useEffect, useState } from "react";

/** Resalta un elemento tras otro; se detiene mientras el visitante señala uno. */
export function useHighlightCycle(
  itemCount: number,
  intervalMilliseconds: number,
) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(
      () => setActiveIndex((currentIndex) => (currentIndex + 1) % itemCount),
      intervalMilliseconds,
    );
    return () => window.clearInterval(timer);
  }, [itemCount, intervalMilliseconds, isPaused]);

  const activate = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
  };
  const release = () => setIsPaused(false);

  return { activeIndex, isPaused, activate, release };
}
