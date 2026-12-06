/** Format a catalog count for promotional copy without overstating it. */
export function formatModelCountClaim(count: number): string {
  const step = 10;
  return `${Math.floor(count / step) * step}+`;
}
