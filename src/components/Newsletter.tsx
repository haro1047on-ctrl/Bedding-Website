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
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5"
      >
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#C8BAAF] font-grotesque font-semibold block">
          Loomhouse · Bed Studio
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#EBDEC7] font-normal text-balance leading-tight">
          Compose every layer around your own bed size.
        </h2>

        <p className="font-sans text-xs sm:text-sm text-[#C8BAAF] max-w-lg mx-auto leading-relaxed">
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
    </section>
  );
};
