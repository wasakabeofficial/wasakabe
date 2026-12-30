const MULTIPLIER = 16807;
const MODULUS = 2147483647;
const SEED_SPREAD = 2654435761;

/** Azar con semilla: el cielo sale igual en cada carga. */
export function createSeededRandom(seed: number) {
  let state = (seed * SEED_SPREAD) % MODULUS;
  return function randomBetween(minimum = 0, maximum = 1): number {
    state = (state * MULTIPLIER) % MODULUS;
    return minimum + (state / MODULUS) * (maximum - minimum);
  };
}
