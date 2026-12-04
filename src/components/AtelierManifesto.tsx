import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useRevealOnce } from '../hooks/useMotion';

interface AtelierManifestoProps {
  onOpenMaterialGuide: () => void;
}

export const AtelierManifesto: React.FC<AtelierManifestoProps> = ({ onOpenMaterialGuide }) => {
  const { ref, revealed } = useRevealOnce<HTMLElement>(0.1);
  const details = [
    {
      title: 'A Fitted Sheet That Fits',
      subtitle: '3cm Thick Elastic & 55cm Deep Wall',
      description: 'An extra deep 55cm wall and a thick 3cm elastic band all the way around ensures your fitted sheet hugs even the deepest mattresses with a topper. No popping off.',
      image: '/assets/sheetsociety-features/fitted-sheet-depth.jpg',
      badge: '55cm Extra Deep',
    },
    {
      title: 'Invisible Zipper',
      subtitle: 'No More Buttons, No More Gaps',
      description: 'We swapped fiddly buttons for an invisible, durable zipper closure that runs along the bottom edge. Makes changing your quilt cover 3x faster and keeps inserts secure.',
      image: '/assets/sheetsociety-features/invisible-zipper.jpg',
      badge: 'Hidden Closure',
    },
    {
      title: 'Folded Top Edge',
      subtitle: '20cm Double-Layer Hem',
      description: 'Our flat sheets feature an elegant 20cm double-layer folded hem. When folded back over your quilt cover, there are zero raw seams or exposed reverse edges.',
      image: '/assets/sheetsociety-features/folded-top-edge.jpg',
      badge: '20cm Hem',
    },
    {
      title: 'Deep Pillow Fold',
      subtitle: '22cm Envelope Closure',
      description: 'No more pillow peek-a-boo. Our generous 22cm envelope flap ensures your pillow inserts stay firmly tucked away inside, looking plump and tailored all morning.',
      image: '/assets/sheetsociety-features/deep-pillow-fold.jpg',
      badge: '22cm Envelope',
    },
  ];

  return (
    <section
      ref={ref}
      className="w-full bg-[#EBDEC7] py-16 sm:py-24 border-b border-[#C8BAAF] font-grotesque"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#2C1F16]/75 block mb-2">
            Construction &amp; Fit
          </span>
          <h2 className="font-awesome text-3xl sm:text-4xl lg:text-5xl text-[#2C1F16] font-normal tracking-normal">
            Tailored Details in Every Seam
          </h2>
          <p className="text-xs sm:text-sm text-[#2C1F16]/75 font-grotesque mt-3 leading-relaxed">
            Built around how beds are actually made — deep pocket anchoring, concealed zip closures, and clean double-folded hems.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div
          data-reveal={revealed ? 'visible' : ''}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {details.map((detail, idx) => (
            <div 
              key={idx}
              style={{ transitionDelay: `${idx * 45}ms` }}
              className="bg-white border border-[#C8BAAF] overflow-hidden rounded-xs flex flex-col group hover:border-[#2C1F16]/60 transition-colors duration-200 ease-loom-out"
            >
              {/* Clean Image Frame (no floating pill badge over photo) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#C8BAAF]/30">
                <img
                  src={detail.image}
                  alt={detail.title}
                  className="w-full h-full object-cover image-reveal"
                  loading="lazy"
                />
              </div>

              {/* Text Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-grotesque uppercase tracking-[0.18em] text-[#2C1F16]/65 font-semibold block mb-1">
                    {detail.badge}
                  </span>
                  <h3 className="font-awesome text-xl text-[#2C1F16] font-normal leading-snug tracking-normal">
                    {detail.title}
                  </h3>
                  <p className="text-[11px] font-medium text-[#2C1F16]/65 uppercase tracking-wider mt-1 mb-2">
                    {detail.subtitle}
                  </p>
                  <p className="text-xs text-[#2C1F16]/75 leading-relaxed">
                    {detail.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Identity & Packaging Craft Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              src: '/assets/brand/panels/01-leaf-shadow-lockup.jpg',
              alt: 'Loomhouse sunlit paper lockup with botanical shadow',
            },
            {
              src: '/assets/brand/panels/09-side-seam-tag.jpg',
              alt: 'Loomhouse woven side-seam textile label stitched into linen',
            },
            {
              src: '/assets/brand/panels/10-espresso-lockup.png',
              alt: 'Loomhouse wordmark and descriptor on deep espresso ground',
            },
          ].map((panel) => (
            <div
              key={panel.src}
              className="group border border-[#C8BAAF]/50 rounded-xs overflow-hidden bg-[#2C1F16]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={panel.src}
                  alt={panel.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.025] transition-transform duration-500 ease-[var(--ease-out)]"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-14 p-8 bg-[#2C1F16] rounded-xs flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#C8BAAF]/30">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-awesome text-2xl text-[#EBDEC7] font-normal tracking-normal">
              100% Natural Fibres. OEKO-TEX Standard 100.
            </h3>
            <p className="text-xs text-[#C8BAAF] font-grotesque">
              Woven from French flax linen, organic cotton percale, and cotton corduroy — pre-washed for soft drape.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenMaterialGuide}
            className="px-6 py-3 bg-[#EBDEC7] text-[#2C1F16] text-xs font-grotesque uppercase tracking-widest font-semibold hover:bg-white press-scale rounded-xs flex items-center space-x-2 whitespace-nowrap shadow-sm"
          >
            <span>Explore Fabrics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
