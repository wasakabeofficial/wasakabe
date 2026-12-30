import { useEffect } from "react";
import {
  useCarouselSelection,
  type CarouselSelection,
} from "../../../common/hooks";

/* Servicio elegido. Además del carrusel, responde a los enlaces de la órbita de la portada. */
export function useServiceSelection(
  serviceAnchors: readonly string[],
  sectionAnchor: string,
): CarouselSelection {
  const selection = useCarouselSelection(
    serviceAnchors.length,
    Math.max(0, serviceAnchors.indexOf(window.location.hash.slice(1))),
  );
  const { select } = selection;

  useEffect(() => {
    function followHash() {
      const serviceIndex = serviceAnchors.indexOf(
        window.location.hash.slice(1),
      );
      if (serviceIndex >= 0) select(serviceIndex);
    }
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [serviceAnchors, select]);

  /* Sin esto, volver a pulsar el mismo icono de la órbita no cambiaría la dirección ni se notaría. */
  function forgetServiceHash() {
    if (serviceAnchors.includes(window.location.hash.slice(1))) {
      window.history.replaceState(null, "", `#${sectionAnchor}`);
    }
  }

  return {
    ...selection,
    select: (serviceIndex: number) => {
      forgetServiceHash();
      selection.select(serviceIndex);
    },
    showNext: () => {
      forgetServiceHash();
      selection.showNext();
    },
    showPrevious: () => {
      forgetServiceHash();
      selection.showPrevious();
    },
  };
}
