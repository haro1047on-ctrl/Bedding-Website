import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useRevealOnce } from '../hooks/useMotion';

interface NewsletterProps {
  onOpenBuildBed?: () => void;
}

/**
 * Editorial Bed Studio invitation placed cleanly ahead of the footer,
 * leaving email capture strictly in Footer to eliminate duplicate forms.
 */
export const Newsletter: React.FC<NewsletterProps> = ({ onOpenBuildBed }) => {
  const { ref, revealed } = useRevealOnce<HTMLElement>(0.15);

  return (
    <section
      ref={ref}
      className="w-full bg-[#2C1F16] text-[#EBDEC7] py-16 sm:py-20 border-b border-[#C8BAAF]/20"
    >
      <div
        data-reveal={revealed ? 'visible' : ''}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        <div className="lg:col-span-7 text-center lg:text-left space-y-5">
          <div className="inline-block overflow-hidden rounded-xs border border-[#C8BAAF]/25 bg-[#2C1F16]">
            <img
              src="/assets/brand/panels/10-espresso-lockup.png"
              alt="Loomhouse — Textiles · Home · Living"
              className="h-14 sm:h-16 w-auto object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#EBDEC7] font-normal text-balance leading-tight">
            Compose every layer around your own bed size.
          </h2>

          <p className="font-sans text-xs sm:text-sm text-[#C8BAAF] max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Combine heavyweight corduroy, breathable French flax linen, and organic cotton percale across fitted sheets, quilt covers, and throws.
          </p>

          {onOpenBuildBed && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBuildBed}
                className="px-7 py-3.5 bg-[#EBDEC7] text-[#2C1F16] hover:bg-white text-xs font-grotesque uppercase tracking-[0.2em] font-semibold press-scale inline-flex items-center justify-center space-x-2 rounded-xs shadow-sm"
              >
                <span>Enter Bed Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xs border border-[#C8BAAF]/30 bg-[#EBDEC7]/5">
            <img
              src="/assets/brand/panels/08-sunlit-linen-pillows.jpg"
              alt="Loomhouse sunlit oatmeal linen pillows styled for Bed Studio"
              className="aspect-[4/3] w-full object-cover hover:scale-[1.025] transition-transform duration-500 ease-[var(--ease-out)]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
