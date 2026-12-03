import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useAnimatedMount } from '../hooks/useMotion';

interface FabricCareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FabricCareModal: React.FC<FabricCareModalProps> = ({ isOpen, onClose }) => {
  const { rendered, visible } = useAnimatedMount(isOpen, 180);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!rendered) return null;

  const guidelines = [
    {
      heading: 'Cool Wash & Space in the Drum',
      body: 'Wash on a gentle cycle in cool or tepid water up to 40°C. Natural flax and long-staple cotton release dust best when tumbled loosely without overfilling the machine.',
    },
    {
      heading: 'Skip Synthetic Fabric Softeners',
      body: 'Use a mild, pH-neutral liquid detergent without optical brighteners or chlorine bleach. Fabric softeners coat natural fibres with silicone residue and reduce breathability over time.',
    },
    {
      heading: 'Line Dry in Shade',
      body: 'Line drying in fresh air away from harsh midday sun keeps Earth tones crisp. If using a dryer, run low heat and remove slightly damp to let creases fall naturally.',
    },
    {
      heading: 'Relaxed Ironing Optional',
      body: 'Loomhouse linen and washed percale are enzyme-washed for an effortless textured finish. Steam lightly while damp only if you prefer crisp hotel-flat folds.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className={`fixed inset-0 bg-umber/55 backdrop-blur-sm transition-opacity duration-200 ease-loom-out ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6">
        <div
          className={`relative w-full max-w-3xl bg-chalk border border-sand-border rounded-xs shadow-elevated p-6 sm:p-10 z-10 max-h-[90vh] overflow-y-auto transition-[opacity,transform] duration-200 ease-loom-out ${
            visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[0.97] translate-y-2'
          }`}
        >
          <div className="flex items-center justify-between pb-6 border-b border-sand-border">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-umber/70 font-grotesque font-semibold">
                Loomhouse Laundering Standard
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-umber font-normal mt-0.5">
                Caring for Natural Linen &amp; Cotton
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center p-2 text-umber/75 hover:text-umber hover:bg-porcelain rounded-xs press-scale"
              aria-label="Close care guide"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm font-sans text-soft-graphite/85 leading-relaxed">
            {guidelines.map((item) => (
              <div key={item.heading} className="p-5 bg-porcelain border border-sand-border rounded-xs space-y-1.5">
                <h4 className="font-serif text-lg text-umber font-normal">
                  {item.heading}
                </h4>
                <p className="text-xs leading-relaxed text-soft-graphite/80">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-sand-border flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-umber text-porcelain text-xs font-sans uppercase tracking-widest font-medium hover:bg-umber/90 press-scale rounded-xs"
            >
              Done Reading
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
