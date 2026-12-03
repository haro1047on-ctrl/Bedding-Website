import React from 'react';
import { BeddingCategory } from '../types';
import { ArrowRight } from 'lucide-react';
import { useRevealOnce } from '../hooks/useMotion';

interface EditorialVignettesProps {
  onSelectCategory: (category: BeddingCategory | 'all') => void;
  onOpenMaterialGuide?: () => void;
}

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
      className="w-full bg-porcelain py-16 sm:py-24 border-b border-sand-border scroll-mt-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-20 sm:space-y-28">
        {/* VIGNETTE 1: THE TEXTURE & LIVING EDIT */}
        <div
          data-reveal={revealed ? 'visible' : ''}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left: Uncluttered Living Photography */}
          <div className="lg:col-span-7 relative group">
            <div className="relative overflow-hidden rounded-xs border border-sand-border bg-oat-stone/30 aspect-[4/3] sm:aspect-[16/10] shadow-subtle">
              <img
                src="/assets/sheetsociety-catalog/quilt-covers/corduroy-quilt-cover-hunter-green-01.jpg"
                alt="Darcy Corduroy Quilt Cover in Hunter Green styled in sunlit bedroom"
                className="w-full h-full object-cover text-transparent image-reveal"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Editorial Narrative & Actionable CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-umber/70 font-grotesque font-semibold block">
                The Texture Edit · Hunter Green
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-umber font-normal mt-2 leading-tight">
                The Art of the Unmade Bed
              </h2>
            </div>

            <p className="text-sm sm:text-base text-soft-graphite/85 font-sans leading-relaxed">
              Woven from heavyweight cotton corduroy and pre-washed French flax linen, tailored for relaxed drape from the first wash and naturally breathable comfort year-round.
            </p>

            {/* Ruled Specification Ledger */}
            <div className="grid grid-cols-2 border-t border-sand-border pt-4 gap-x-6 gap-y-3 text-xs text-umber font-sans">
              <div className="border-l-2 border-umber pl-3">
                <span className="block font-semibold text-umber">Concealed Zip Closure</span>
                <span className="text-[11px] text-umber/65">Smooth bottom-edge finish</span>
              </div>
              <div className="border-l-2 border-umber pl-3">
                <span className="block font-semibold text-umber">Stonewashed Handle</span>
                <span className="text-[11px] text-umber/65">Soft drape from day one</span>
              </div>
              <div className="border-l-2 border-umber pl-3">
                <span className="block font-semibold text-umber">OEKO-TEX Standard 100</span>
                <span className="text-[11px] text-umber/65">Tested pure natural fibres</span>
              </div>
              <div className="border-l-2 border-umber pl-3">
                <span className="block font-semibold text-umber">55cm Deep Elastic Wall</span>
                <span className="text-[11px] text-umber/65">Anchored fit on deep beds</span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4 border-t border-sand-border">
              <button
                type="button"
                onClick={() => onSelectCategory('Quilt Covers')}
                className="px-6 py-3 bg-umber text-porcelain text-xs font-grotesque uppercase tracking-wider font-semibold hover:bg-umber/90 press-scale flex items-center justify-center space-x-2 rounded-xs shadow-2xs"
              >
                <span>Shop Quilt Covers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="px-6 py-3 bg-chalk text-umber border border-sand-border text-xs font-grotesque uppercase tracking-wider font-semibold hover:border-umber press-scale flex items-center justify-center space-x-2 rounded-xs"
              >
                <span>Explore Full Collection</span>
              </button>
            </div>
          </div>
        </div>

        {/* VIGNETTE 2: THE THREE FOUNDATION LAYERS */}
        <div className="pt-10 border-t border-sand-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-umber/70 font-grotesque font-semibold">
                The Sleep Foundation
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-umber font-normal mt-1">
                Three Elements of a Restful Night
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-soft-graphite/75 font-sans mt-2 sm:mt-0 max-w-md leading-relaxed">
              Build your bed in purposeful layers for breathability, drape, and lasting comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Layer 1: Fitted Sheet */}
            <div className="flex flex-col bg-chalk border border-sand-border rounded-xs overflow-hidden group">
              <div className="relative aspect-[4/3] overflow-hidden bg-oat-stone/20">
                <img
                  src="/assets/sheetsociety-catalog/fitted-sheets/fitted-sheet-alex-stripe-01.jpg"
                  alt="Eden Cotton Fitted Sheet with 55cm deep elastic wall"
                  className="w-full h-full object-cover group-hover-lift transition-transform duration-500 ease-loom-out text-transparent"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-grotesque uppercase tracking-[0.2em] font-semibold text-umber/65 block mb-1.5">
                    Layer 01 · Base
                  </span>
                  <h4 className="font-serif text-xl text-umber font-normal">
                    55cm Deep Fitted Sheet
                  </h4>
                  <p className="text-xs text-soft-graphite/80 font-sans mt-2 leading-relaxed">
                    Extra-deep 55cm walls with 3cm thick ribbed elastic that stays firmly tucked, even on plush pillowtop mattresses.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-sand-border">
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Fitted Sheets')}
                    className="text-xs font-grotesque uppercase tracking-wider font-semibold text-umber hover:opacity-75 press-scale flex items-center justify-between w-full"
                  >
                    <span>Shop Fitted Sheets</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Layer 2: Quilt Cover */}
            <div className="flex flex-col bg-chalk border border-sand-border rounded-xs overflow-hidden group">
              <div className="relative aspect-[4/3] overflow-hidden bg-oat-stone/20">
                <img
                  src="/assets/sheetsociety-catalog/quilt-covers/chambray-linen-quilt-cover-oatmeal-01.jpg"
                  alt="Chambray Linen Quilt Cover in Oatmeal"
                  className="w-full h-full object-cover group-hover-lift transition-transform duration-500 ease-loom-out text-transparent"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-grotesque uppercase tracking-[0.2em] font-semibold text-umber/65 block mb-1.5">
                    Layer 02 · Centerpiece
                  </span>
                  <h4 className="font-serif text-xl text-umber font-normal">
                    Tailored Quilt Covers
                  </h4>
                  <p className="text-xs text-soft-graphite/80 font-sans mt-2 leading-relaxed">
                    French flax linen and ribbed corduroy with invisible hidden zippers for rapid, frustration-free bed changes.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-sand-border">
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Quilt Covers')}
                    className="text-xs font-grotesque uppercase tracking-wider font-semibold text-umber hover:opacity-75 press-scale flex items-center justify-between w-full"
                  >
                    <span>Shop Quilt Covers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Layer 3: Blankets & Bed Covers */}
            <div className="flex flex-col bg-chalk border border-sand-border rounded-xs overflow-hidden group">
              <div className="relative aspect-[4/3] overflow-hidden bg-oat-stone/20">
                <img
                  src="/assets/sheetsociety-catalog/other-bedding/flannelette-bed-cover-jimmy-stripe-01.jpg"
                  alt="Jimmy Stripe Flannelette Bed Cover"
                  className="w-full h-full object-cover group-hover-lift transition-transform duration-500 ease-loom-out text-transparent"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-grotesque uppercase tracking-[0.2em] font-semibold text-umber/65 block mb-1.5">
                    Layer 03 · Finishing Layer
                  </span>
                  <h4 className="font-serif text-xl text-umber font-normal">
                    Stonewashed Bed Covers
                  </h4>
                  <p className="text-xs text-soft-graphite/80 font-sans mt-2 leading-relaxed">
                    Waffle textures and stonewashed flannelette layers providing weight, visual warmth, and tailored styling at the foot of your bed.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-sand-border">
                  <button
                    type="button"
                    onClick={() => onSelectCategory('Blankets & Bed Covers')}
                    className="text-xs font-grotesque uppercase tracking-wider font-semibold text-umber hover:opacity-75 press-scale flex items-center justify-between w-full"
                  >
                    <span>Shop Bed Covers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
