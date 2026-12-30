import { useCallback, useState } from "react";
import { calculateShortestSteps, toWrappedIndex } from "../lib";
import type { Visit } from "../types";

/** Fotos anteriores que se conservan debajo mientras entra la nueva. */
const KEPT_VISITS = 3;

function addVisit(
  history: readonly Visit[],
  position: number,
): readonly Visit[] {
  const latest = history[history.length - 1];
  if (position === latest.position) return history;
  return [...history, { serial: latest.serial + 1, position }].slice(
    -KEPT_VISITS,
  );
}

/* Elemento elegido de un escaparate con carrusel. */
export function useCarouselSelection(total: number, initialIndex = 0) {
  const [visits, setVisits] = useState<readonly Visit[]>(() => [
    { serial: 0, position: initialIndex },
  ]);
  const { position } = visits[visits.length - 1];

  const select = useCallback(
    (index: number) => {
      setVisits((history) => {
        const latest = history[history.length - 1];
        const steps = calculateShortestSteps(
          toWrappedIndex(latest.position, total),
          index,
          total,
        );
        return addVisit(history, latest.position + steps);
      });
    },
    [total],
  );

  const moveBy = (steps: number) =>
    setVisits((history) =>
      addVisit(history, history[history.length - 1].position + steps),
    );

  return {
    visits,
    position,
    activeIndex: toWrappedIndex(position, total),
    select,
    showNext: () => moveBy(1),
    showPrevious: () => moveBy(-1),
  };
}

export type CarouselSelection = ReturnType<typeof useCarouselSelection>;
