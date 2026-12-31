import { ColorVariant } from '../types';

/**
 * Strict colourway image isolation (protected invariant):
 * Priority 1: the colourway's own gallery. Priority 2: its single image.
 * Priority 3: empty string -> caller renders the missing-photography
 * placeholder. Never fall back to product.images or another colourway.
 */
export const getColourwayGallery = (color?: ColorVariant | null): string[] => {
  if (!color) return [];
  if (Array.isArray(color.gallery) && color.gallery.length > 0) {
    const valid = color.gallery.filter(
      (img) => typeof img === 'string' && img.trim().length > 0
    );
    if (valid.length > 0) return valid;
  }
  if (typeof color.image === 'string' && color.image.trim().length > 0) {
    return [color.image.trim()];
  }
  return [];
};

export const getColourwayImage = (color?: ColorVariant | null): string =>
  getColourwayGallery(color)[0] || '';

/** Dedupe colourways by normalised name for display (data may repeat a
 *  colourway; catalogue counts and isolation logic are untouched). */
export const dedupeColours = (colors: ColorVariant[]): ColorVariant[] => {
  const seen = new Set<string>();
  return colors.filter((c) => {
    const key = c.name.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
