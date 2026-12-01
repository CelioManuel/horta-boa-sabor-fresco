/** Quantities are whole packages; unavailable products cannot be added. */
export function normalizeQuantity(value: number, stock: number): number {
  const maximum = Number.isFinite(stock) ? Math.max(1, Math.floor(stock)) : 1;
  return Math.min(maximum, Math.max(1, Number.isFinite(value) ? Math.floor(value) : 1));
}