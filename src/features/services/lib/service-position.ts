/** Servicio que corresponde a una posición del carrusel infinito. */
export function toServiceIndex(position: number, total: number): number {
  return ((position % total) + total) % total;
}

/** Pasos, hacia adelante o hacia atrás, por el camino más corto entre dos servicios. */
export function calculateShortestSteps(fromIndex: number, toIndex: number, total: number): number {
  const forwardSteps = toServiceIndex(toIndex - fromIndex, total);
  return forwardSteps > total / 2 ? forwardSteps - total : forwardSteps;
}
