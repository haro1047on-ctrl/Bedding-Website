import React from 'react';
import { BeddingCategory } from '../types';
import { useRevealOnce } from '../hooks/useMotion';

interface EditorialVignettesProps {
  onSelectCategory: (category: BeddingCategory | 'all') => void;
  onOpenMaterialGuide?: () => void;
}

interface PromoTile {
  eyebrow: string;
  title: string;
  cta: string;
  category: BeddingCategory;
  image: string;
  alt: string;
}

const PROMO_TILES: PromoTile[] = [
  {
    eyebrow: 'The Texture Edit',
    title: 'The Art of the Unmade Bed',
    cta: 'Shop Quilt Covers',
    category: 'Quilt Covers',
    image: '/assets/sheetsociety-catalog/quilt-covers/corduroy-quilt-cover-hunter-green-01.jpg',
    alt: 'Darcy Corduroy Quilt Cover in Hunter Green styled in sunlit bedroom',
  },
  {
    eyebrow: 'Three Elements of a Restful Night',
    title: '55cm Deep Fitted Sheet',
    cta: 'Shop Fitted Sheets',
    category: 'Fitted Sheets',
    image: '/assets/sheetsociety-catalog/fitted-sheets/fitted-sheet-alex-stripe-01.jpg',
    alt: 'Eden Cotton Fitted Sheet with 55cm deep elastic wall',
  },
  {
    eyebrow: 'Natural Linen & Corduroy',
    title: 'Tailored Quilt Covers',
    cta: 'Shop Linen',
    category: 'Bed Sheets & Sets',
    image: '/assets/sheetsociety-catalog/quilt-covers/chambray-linen-quilt-cover-oatmeal-01.jpg',
    alt: 'Chambray Linen Quilt Cover in Oatmeal',
  },
  {
    eyebrow: 'Finishing Layer',
    title: 'Stonewashed Bed Covers',
    cta: 'Shop Bed Covers',
    category: 'Blankets & Bed Covers',
    image: '/assets/sheetsociety-catalog/other-bedding/flannelette-bed-cover-jimmy-stripe-01.jpg',
    alt: 'Jimmy Stripe Flannelette Bed Cover',
  },
];

/**
 * Sheet Society–inspired 2x2 editorial promo tile grid in Loomhouse palette.
 * Preserves #editorial-vignettes-section with 4 verified images and required copy/CTAs.
 */
export const EditorialVignettes: React.FC<EditorialVignettesProps> = ({
  onSelectCategory,
  onOpenMaterialGuide,
}) => {
  const { ref, revealed } = useRevealOnce<HTMLElement>(0.08);
  void onOpenMaterialGuide;

  return (
    <section
      ref={ref}
      id="editorial-vignettes-section"
      className="w-full bg-white py-10 sm:py-14 scroll-mt-32"
    >
      <div
        data-reveal={revealed ? 'visible' : ''}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
      >
        {PROMO_TILES.map((tile) => (
          <div
            key={tile.title}
            className="group relative aspect-[4/3] sm:aspect-square overflow-hidden bg-[#EBDEC7] rounded-xs"
          >
            <img
              src={tile.image}
              alt={tile.alt}
              className="w-full h-full object-cover image-reveal"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-[#2C1F16]/30 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1F16]/60 via-transparent to-[#2C1F16]/25 pointer-events-none" />

            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
              <span className="text-[10px] font-grotesque uppercase tracking-[0.22em] text-[#EBDEC7] font-semibold mb-1.5">
                {tile.eyebrow}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-normal leading-tight drop-shadow-sm max-w-sm">
                {tile.title}
              </h3>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
              <button
                type="button"
                onClick={() => onSelectCategory(tile.category)}
                className="px-6 py-3 bg-white text-[#2C1F16] hover:bg-[#EBDEC7] text-[11px] font-grotesque uppercase tracking-[0.18em] font-semibold rounded-xs press-scale shadow-sm whitespace-nowrap"
              >
                {tile.cta}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
