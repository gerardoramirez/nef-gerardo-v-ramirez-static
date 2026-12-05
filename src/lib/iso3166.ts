import { iso31661Alpha2ToNumeric } from 'iso-3166';

/** ISO 3166-1 numeric id, padded to 3 digits to match world-atlas. */
export function numericIdForAlpha2(code: string): string | undefined {
  const numeric = iso31661Alpha2ToNumeric[code.toUpperCase()];
  if (!numeric) return undefined;
  return numeric.padStart(3, '0');
}
