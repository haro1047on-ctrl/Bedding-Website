import type { Product } from '../types';

/**
 * Exact product deep-link resolution. A truncated or partial slug
 * (e.g. ?product=linen) must never open the first substring match.
 */
export const findProductBySlug = (
  products: readonly Product[],
  slug: string | null | undefined
): Product | undefined => {
  if (!slug) return undefined;
  return products.find((p) => p.id === slug);
};

/**
 * Return a query string with ?variant= set to the colourway name,
 * preserving every other parameter (view, filters, utm, ...).
 */
export const withVariantParam = (search: string, colourName: string): string => {
  const params = new URLSearchParams(search);
  params.set('variant', colourName);
  return `?${params.toString()}`;
};
