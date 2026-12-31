/**
 * Analytics abstraction: pushes to window.dataLayer when present,
 * otherwise a no-op. No external service, no PII — only event names and
 * coarse commerce values (counts, totals, product ids).
 */
export type AnalyticsEvent =
  | 'view_cart'
  | 'add_to_cart'
  | 'add_suite_to_bag'
  // 'begin_checkout' returns when a real checkout flow ships.
  | 'view_product';

export const trackEvent = (
  event: AnalyticsEvent,
  params: Record<string, string | number | boolean> = {}
): void => {
  try {
    if (typeof window === 'undefined') return;
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event, ...params });
    }
  } catch {
    // Analytics must never break the storefront.
  }
};
