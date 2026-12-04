import React, { useState } from 'react';
import { MATERIAL_SPECS } from '../data/mockData';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useRevealOnce } from '../hooks/useMotion';

interface MaterialStoryProps {
  onOpenCareGuide: () => void;
}

export const MaterialStory: React.FC<MaterialStoryProps> = ({ onOpenCareGuide }) => {
  const [activeMaterialId, setActiveMaterialId] = useState<string>(() => MATERIAL_SPECS[0]?.id || 'eve-linen');
  const { ref, revealed } = useRevealOnce<HTMLElement>(0.1);

  const activeMaterial = MATERIAL_SPECS.find(m => m.id === activeMaterialId) || MATERIAL_SPECS[0];

  return (
    <section ref={ref} className="w-full bg-chalk py-16 sm:py-24 border-b border-sand-border scroll-mt-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-umber font-normal tracking-[-0.015em]">
            Feel the difference in every layer.
          </h2>
          <p className="text-xs sm:text-sm text-soft-graphite/75 font-grotesque mt-3 leading-relaxed">
            Pure flax linen and long-staple cotton woven without synthetic coatings, selected for airflow, weight, and long-term softness.
          </p>
        </div>

        {/* Material Selection Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-8">
          {MATERIAL_SPECS.map((spec) => {
            const isSelected = activeMaterialId === spec.id;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => setActiveMaterialId(spec.id)}
                className={`p-4 text-left border rounded-xs press-scale transition-colors duration-150 ease-loom-out ${
                  isSelected
                    ? 'bg-porcelain border-umber'
                    : 'bg-chalk border-sand-border hover:border-umber/45'
                }`}
              >
                <span className={`text-[10px] uppercase tracking-widest font-grotesque block ${
                  isSelected ? 'text-olive-ink font-medium' : 'text-umber/60'
                }`}>
                  {spec.weight}
                </span>
                <span className="font-serif text-base sm:text-lg text-umber font-normal mt-0.5 block">
                  {spec.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Material Deep Dive Card */}
        <div
          key={activeMaterial.id}
          data-reveal={revealed ? 'visible' : ''}
          className="bg-porcelain border border-sand-border rounded-xs p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn"
        >
          
          {/* Left: Macro Fabric Image (5 cols) */}
          <div className="lg:col-span-5 relative aspect-[4/3] sm:aspect-square overflow-hidden bg-oat/20 border border-sand-border rounded-xs group">
            <img
              src={activeMaterial.image}
              alt={`${activeMaterial.name} texture closeup`}
              className="w-full h-full object-cover image-reveal"
            />
          </div>

          {/* Right: Detailed Fabric Specs & Feel Analysis (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-umber font-normal">
                {activeMaterial.name}
              </h3>
              <p className="text-xs font-grotesque text-umber/75 mt-1">
                {activeMaterial.provenance} — {activeMaterial.weave}
              </p>
            </div>

            {/* Spec Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-grotesque border-t border-b border-sand-border py-4">
              <div className="space-y-1">
                <span className="text-umber/60 text-[11px] block">
                  Handfeel &amp; Texture
                </span>
                <span className="font-medium text-umber text-sm">
                  {activeMaterial.feel}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-umber/60 text-[11px] block">
                  Thermal Regulation
                </span>
                <span className="font-medium text-umber text-sm">
                  {activeMaterial.tempControl}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-umber/60 text-[11px] block">
                  Endurance &amp; Longevity
                </span>
                <span className="font-medium text-umber text-sm">
                  {activeMaterial.durability}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-umber/60 text-[11px] block">
                  Ideal Sleeper Profile
                </span>
                <span className="font-medium text-umber text-sm">
                  {activeMaterial.bestFor}
                </span>
              </div>
            </div>

            {/* Care Protocol Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="flex items-center space-x-2 text-xs font-grotesque text-umber/80">
                <ShieldCheck className="w-4 h-4 text-olive-ink flex-shrink-0" />
                <span>OEKO-TEX® Standard 100 certified, chemical-free</span>
              </div>

              <button
                type="button"
                onClick={onOpenCareGuide}
                className="inline-flex items-center space-x-1.5 text-xs font-grotesque text-umber border-b border-umber pb-0.5 hover:opacity-75 font-medium press-scale group self-start sm:self-auto"
              >
                <span>Care &amp; Washing Guide</span>
                <ArrowRight className="w-3.5 h-3.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 transition-transform duration-150 ease-loom-out" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
