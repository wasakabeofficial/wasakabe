export interface OrbitPosition {
  horizontalPercent: number;
  verticalPercent: number;
  isUpperHalf: boolean;
}

/** Reparte los elementos en partes iguales alrededor del centro, empezando arriba. */
export function calculateOrbitPosition(
  index: number,
  total: number,
  radiusPercent: number,
): OrbitPosition {
  const angleRadians = (index / total) * 2 * Math.PI - Math.PI / 2;
  const verticalOffset = Math.sin(angleRadians);
  return {
    horizontalPercent: 50 + radiusPercent * Math.cos(angleRadians),
    verticalPercent: 50 + radiusPercent * verticalOffset,
    isUpperHalf: verticalOffset < 0,
  };
}
