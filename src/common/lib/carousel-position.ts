/** Elemento que corresponde a una posición del carrusel sin fin. */
export function toWrappedIndex(position: number, total: number): number {
  return ((position % total) + total) % total;
}

/** Pasos, hacia adelante o hacia atrás, por el camino más corto entre dos elementos. */
export function calculateShortestSteps(
  fromIndex: number,
  toIndex: number,
  total: number,
): number {
  const forwardSteps = toWrappedIndex(toIndex - fromIndex, total);
  return forwardSteps > total / 2 ? forwardSteps - total : forwardSteps;
}
