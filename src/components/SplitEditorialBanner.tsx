import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BeddingCategory } from '../types';

interface SplitEditorialBannerProps {
  onSelectCategory: (category: BeddingCategory | 'all') => void;
  onOpenBuildBed?: () => void;
}

/**
 * Sheet Society–inspired full-bleed 50/50 split editorial banner in Loomhouse palette.
 */
export const SplitEditorialBanner: React.FC<SplitEditorialBannerProps> = ({
  onSelectCategory,
  onOpenBuildBed,
}) => {
  return (
    <section className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-[#2C1F16]">
      <div className="w-full h-full grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-full overflow-hidden">
          <img
            src="/assets/sheetsociety-catalog/bed-sheets/corduroy-bedding-russet-01.jpg"
            alt="Loomhouse Darcy Corduroy bedding in Russet"
            className="w-full h-full object-cover"
            loading="lazy"
              decoding="async"
          />
        </div>
        <div className="relative hidden md:block h-full overflow-hidden border-l border-[#EBDEC7]/40">
          <img
            src="/assets/sheetsociety-catalog/bed-sheets/linen-bedding-warm-white-01.jpg"
            alt="Loomhouse French flax linen bed sheets in Warm White and Cloud"
            className="w-full h-full object-cover"
            loading="lazy"
              decoding="async"
          />
        </div>
      </div>

      {/* Subtle scrim for legible centered typography */}
      <div className="absolute inset-0 bg-[#2C1F16]/35 pointer-events-none" />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-[-0.015em] text-balance max-w-2xl drop-shadow-md">
          Layers for every mood and moment
        </h2>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => (onOpenBuildBed ? onOpenBuildBed() : onSelectCategory('all'))}
            className="px-7 py-3.5 bg-white text-[#2C1F16] hover:bg-[#EBDEC7] text-xs font-grotesque uppercase tracking-[0.2em] font-semibold rounded-xs press-scale inline-flex items-center space-x-2 shadow-md"
          >
            <span>Compose Bed Studio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
