import { useCallback, useEffect, useState } from "react";
import { calculateShortestSteps, toServiceIndex } from "../lib/service-position";
import type { Visit } from "../types/visit";

/** Fotos anteriores que se conservan debajo mientras entra la nueva. */
const KEPT_VISITS = 3;

function addVisit(history: readonly Visit[], position: number): readonly Visit[] {
  const latest = history[history.length - 1];
  if (position === latest.position) return history;
  return [...history, { serial: latest.serial + 1, position }].slice(-KEPT_VISITS);
}

/* Servicio elegido. También responde a los enlaces de la órbita de la portada. */
export function useServiceSelection(serviceAnchors: readonly string[], sectionAnchor: string) {
  const total = serviceAnchors.length;
  const [visits, setVisits] = useState<readonly Visit[]>(() => [
    { serial: 0, position: Math.max(0, serviceAnchors.indexOf(window.location.hash.slice(1))) },
  ]);
  const { position } = visits[visits.length - 1];

  const moveToService = useCallback(
    (serviceIndex: number) => {
      setVisits((history) => {
        const latest = history[history.length - 1];
        const steps = calculateShortestSteps(toServiceIndex(latest.position, total), serviceIndex, total);
        return addVisit(history, latest.position + steps);
      });
    },
    [total],
  );

  useEffect(() => {
    function followHash() {
      const serviceIndex = serviceAnchors.indexOf(window.location.hash.slice(1));
      if (serviceIndex >= 0) moveToService(serviceIndex);
    }
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [serviceAnchors, moveToService]);

  /* Sin esto, volver a pulsar el mismo icono de la órbita no cambiaría la dirección ni se notaría. */
  function forgetServiceHash() {
    if (serviceAnchors.includes(window.location.hash.slice(1))) {
      window.history.replaceState(null, "", `#${sectionAnchor}`);
    }
  }

  function moveBy(steps: number) {
    forgetServiceHash();
    setVisits((history) => addVisit(history, history[history.length - 1].position + steps));
  }

  return {
    visits,
    position,
    activeIndex: toServiceIndex(position, total),
    select: (serviceIndex: number) => {
      forgetServiceHash();
      moveToService(serviceIndex);
    },
    showNext: () => moveBy(1),
    showPrevious: () => moveBy(-1),
  };
}
