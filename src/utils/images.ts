/**
 * Responsive image helpers.
 * Shopify CDN supports width transforms via the `width` query param
 * (preserving the existing `v` cache-buster). Non-Shopify / local URLs
 * are returned unchanged so colourway isolation is never affected —
 * these helpers only resize the exact URL they are given.
 */
export const isShopifyCdnUrl = (url: string): boolean => {
  try {
    return new URL(url).hostname === 'cdn.shopify.com';
  } catch {
    return false;
  }
};

export const shopifyImageAtWidth = (url: string, width: number): string => {
  if (!url || !isShopifyCdnUrl(url) || !Number.isFinite(width) || width <= 0) return url;
  try {
    const u = new URL(url);
    u.searchParams.set('width', String(Math.round(width)));
    return u.toString();
  } catch {
    return url;
  }
};

export const shopifySrcSet = (
  url: string,
  widths: number[] = [320, 480, 640, 800, 1080]
): string | undefined => {
  if (!url || !isShopifyCdnUrl(url)) return undefined;
  const unique = [...new Set(widths.filter((w) => Number.isFinite(w) && w > 0).map(Math.round))].sort((a, b) => a - b);
  if (unique.length === 0) return undefined;
  return unique.map((w) => `${shopifyImageAtWidth(url, w)} ${w}w`).join(', ');
};
