import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useAnimatedMount } from '../hooks/useMotion';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeUnit, setActiveUnit] = useState<'inches' | 'cm'>('cm');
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

  const sizingData = [
    {
      size: 'Single',
      fitted: activeUnit === 'cm' ? '92 × 190 × 55 cm' : '36" × 75" × 21.6"',
      flat: activeUnit === 'cm' ? '180 × 260 cm' : '71" × 102"',
      duvet: activeUnit === 'cm' ? '140 × 210 cm' : '55" × 83"',
      pillowcase: activeUnit === 'cm' ? '51 × 76 cm (Standard)' : '20" × 30"'
    },
    {
      size: 'Double',
      fitted: activeUnit === 'cm' ? '137 × 190 × 55 cm' : '54" × 75" × 21.6"',
      flat: activeUnit === 'cm' ? '230 × 260 cm' : '91" × 102"',
      duvet: activeUnit === 'cm' ? '180 × 210 cm' : '71" × 83"',
      pillowcase: activeUnit === 'cm' ? '51 × 76 cm (Standard)' : '20" × 30"'
    },
    {
      size: 'Queen',
      fitted: activeUnit === 'cm' ? '152 × 203 × 55 cm' : '60" × 80" × 21.6"',
      flat: activeUnit === 'cm' ? '250 × 275 cm' : '98" × 108"',
      duvet: activeUnit === 'cm' ? '210 × 210 cm' : '83" × 83"',
      pillowcase: activeUnit === 'cm' ? '51 × 76 cm (Standard)' : '20" × 30"'
    },
    {
      size: 'King',
      fitted: activeUnit === 'cm' ? '183 × 203 × 55 cm' : '72" × 80" × 21.6"',
      flat: activeUnit === 'cm' ? '280 × 275 cm' : '110" × 108"',
      duvet: activeUnit === 'cm' ? '245 × 210 cm' : '96" × 83"',
      pillowcase: activeUnit === 'cm' ? '51 × 92 cm (King)' : '20" × 36"'
    },
    {
      size: 'Super King',
      fitted: activeUnit === 'cm' ? '203 × 203 × 55 cm' : '80" × 80" × 21.6"',
      flat: activeUnit === 'cm' ? '305 × 290 cm' : '120" × 114"',
      duvet: activeUnit === 'cm' ? '270 × 240 cm' : '106" × 94"',
      pillowcase: activeUnit === 'cm' ? '51 × 92 cm (King)' : '20" × 36"'
    }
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
          className={`relative w-full max-w-4xl bg-chalk border border-sand-border rounded-xs shadow-elevated p-6 sm:p-10 z-10 max-h-[90vh] overflow-y-auto transition-[opacity,transform] duration-200 ease-loom-out ${
            visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[0.97] translate-y-2'
          }`}
        >
          <div className="flex items-center justify-between pb-6 border-b border-sand-border">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-umber/70 font-grotesque font-semibold">
                Loomhouse Dimensions Matrix
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-umber font-normal mt-0.5">
                Bedding &amp; Mattress Sizing Guide
              </h3>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex border border-sand-border bg-porcelain text-xs font-sans rounded-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setActiveUnit('cm')}
                  className={`px-2.5 py-1 transition-colors ${activeUnit === 'cm' ? 'bg-umber text-porcelain font-medium' : 'text-umber/70'}`}
                >
                  CM
                </button>
                <button
                  type="button"
                  onClick={() => setActiveUnit('inches')}
                  className={`px-2.5 py-1 transition-colors ${activeUnit === 'inches' ? 'bg-umber text-porcelain font-medium' : 'text-umber/70'}`}
                >
                  Inches
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center p-2 text-umber/75 hover:text-umber hover:bg-porcelain rounded-xs press-scale"
                aria-label="Close sizing guide"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="border-b border-umber/20 text-umber uppercase tracking-wider text-[11px] bg-porcelain">
                  <th className="py-3 px-4 font-semibold">Bed Size</th>
                  <th className="py-3 px-4 font-semibold">Fitted Sheet (55cm Deep)</th>
                  <th className="py-3 px-4 font-semibold">Flat Sheet</th>
                  <th className="py-3 px-4 font-semibold">Quilt Cover</th>
                  <th className="py-3 px-4 font-semibold">Pillowcase Pair</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-border text-soft-graphite tabular-nums">
                {sizingData.map((row) => (
                  <tr key={row.size} className="hover:bg-porcelain/50 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-umber font-serif text-base">{row.size}</td>
                    <td className="py-3.5 px-4">{row.fitted}</td>
                    <td className="py-3.5 px-4">{row.flat}</td>
                    <td className="py-3.5 px-4 font-medium text-umber">{row.duvet}</td>
                    <td className="py-3.5 px-4">{row.pillowcase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 p-5 bg-porcelain border border-sand-border rounded-xs grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans text-soft-graphite/80 leading-relaxed">
            <div>
              <h4 className="font-serif text-base text-umber font-normal mb-1">
                Will our fitted sheet fit your mattress?
              </h4>
              <p>
                Yes. All Loomhouse fitted sheets are tailored with an extra-deep 55cm wall and continuous 3cm ribbed elastic around the perimeter, anchoring firmly on both standard mattresses and pillow-top beds with toppers.
              </p>
            </div>

            <div>
              <h4 className="font-serif text-base text-umber font-normal mb-1">
                Styling with a Larger Quilt Cover
              </h4>
              <p>
                For fuller drape down the sides of your frame, select one size up (for example, a King quilt cover on a Queen bed) so edges rest evenly without exposing mattress corners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
