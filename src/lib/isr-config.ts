/**
 * INTERVIEW: ISR — time-based revalidation window (seconds).
 * Pages are served from edge cache until this interval elapses, then regenerated in the background.
 * On-demand revalidation via /api/revalidate bypasses the wait when Contentful publishes.
 */
export const getRevalidateSeconds = (): number => {
  const parsed = Number(process.env.REVALIDATE_SECONDS);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 60;
};
