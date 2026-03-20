const MULTIPLIER = 1_000_000;

/** Convert a human-readable monetary value to API format (multiplied by 1,000,000) */
export function toMicros(value: number): number {
  return Math.round(value * MULTIPLIER);
}

/** Convert an API monetary value (multiplied by 1,000,000) to human-readable format */
export function fromMicros(value: number): number {
  return value / MULTIPLIER;
}
