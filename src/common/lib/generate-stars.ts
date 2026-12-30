import { createSeededRandom } from "./create-seeded-random";

export interface Star {
  identifier: string;
  horizontalPercent: number;
  verticalPercent: number;
  radius: number;
  opacity: number;
  isTwinkling: boolean;
  delaySeconds: number;
}

const TWINKLING_PROBABILITY = 0.18;

export function generateStars(seed: number, quantity: number): Star[] {
  const randomBetween = createSeededRandom(seed);
  return Array.from(Array(quantity).keys(), (position) => ({
    identifier: `star-${position}`,
    horizontalPercent: randomBetween(0, 100),
    verticalPercent: randomBetween(0, 94),
    radius: randomBetween(0.35, 1.5),
    opacity: randomBetween(0.2, 0.85),
    isTwinkling: randomBetween() < TWINKLING_PROBABILITY,
    delaySeconds: randomBetween(0, 5),
  }));
}
