import React from 'react';
import { BedStudioState, BedSize, BedStudioLayerKey } from '../../types';
import { ShoppingBag, ChevronDown } from 'lucide-react';
import { formatPKR } from '../../utils/format';

export interface SuiteCartLine {
  product: BedStudioState['layers'][BedStudioLayerKey]['product'];
  color: BedStudioState['layers'][BedStudioLayerKey]['color'];
  size: BedSize;
  quantity: number;
  layerLabel: string;
}

interface BedStudioSummaryBarProps {
  state: BedStudioState;
  onUpdateMasterSize: (size: BedSize) => void;
  onAddSuiteToBag?: (lines: SuiteCartLine[], suiteTotal: number) => void;
}

const SUPPORTED_MASTER_SIZES: BedSize[] = ['Single', 'Double', 'Queen', 'King', 'Super King'];

export const BedStudioSummaryBar: React.FC<BedStudioSummaryBarProps> = ({
  state,
  onUpdateMasterSize,
  onAddSuiteToBag,
}) => {
  const { masterSize, layers } = state;

  const layerKeys: BedStudioLayerKey[] = ['fittedSheet', 'flatSheet', 'quiltCover', 'pillowcases', 'blanket'];
  const activeLayers = layerKeys.map(k => layers[k]).filter(l => l.enabled);
  const suiteTotal = activeLayers.reduce(
    (sum, l) => sum + (((l.product.variantPrices && l.product.variantPrices[l.size]) ?? l.product.price) * l.quantity),
    0
  );
  const totalLayersCount = layerKeys.length;

  return (
    <div className="sticky bottom-0 left-0 w-full z-30 bg-[#EBDEC7] border-t border-[#C8BAAF] shadow-elevated py-3.5 px-4 sm:px-8">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3.5">
        
        {/* Left: Master Bed Size Selector & Active Layer Palette */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          
          {/* Master Size Selector */}
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-grotesque uppercase tracking-wider text-umber/70 font-semibold">
              Master Size:
            </span>
            <div className="relative">
              <select
                value={masterSize}
                onChange={(e) => onUpdateMasterSize(e.target.value as BedSize)}
                className="appearance-none bg-chalk border border-sand-border py-1.5 pl-3 pr-7 text-xs font-grotesque font-bold uppercase tracking-wider text-umber rounded-sm cursor-pointer hover:border-umber/50 focus:outline-none focus:ring-1 focus:ring-umber"
                aria-label="Select Master Bed Size foundation"
              >
                {SUPPORTED_MASTER_SIZES.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz} Bed
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-umber/75 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Active Layers Count */}
          <div data-testid="active-layers-count" className="text-xs font-sans text-soft-graphite/80 flex items-center space-x-2">
            <span className="font-grotesque tabular-nums font-medium text-umber">
              {activeLayers.length} of {totalLayersCount}
            </span>
            <span>layers configured</span>
          </div>

          {/* Active Palette Framed Chips */}
          <div className="hidden sm:flex items-center gap-1 pl-1">
            {activeLayers.map((l) => (
              <span
                key={l.layerKey}
                className="w-5 h-5 p-[2px] rounded-[2px] border border-sand-border bg-white flex items-center justify-center"
                title={`${l.layerLabel}: ${l.color.name}`}
              >
                <span
                  className="block w-full h-full rounded-[1px] border border-umber/15"
                  style={{ backgroundColor: l.color.hex }}
                />
              </span>
            ))}
          </div>

        </div>

        {/* Right: Configuration State Summary & Disabled Phase 6.1 Action */}
        <div className="flex items-center justify-between md:justify-end space-x-4 sm:space-x-6">
          
          <div className="text-left md:text-right">
            <div data-testid="suite-configuration-status" className="flex items-baseline space-x-1.5 md:justify-end">
              <span className="text-[10px] font-grotesque uppercase tracking-wider text-soft-graphite/70">
                Configuration:
              </span>
              <span className="font-serif text-base sm:text-lg font-medium text-umber leading-none">
                {activeLayers.length === totalLayersCount ? 'Complete Suite' : `${activeLayers.length} Layers Selected`}
              </span>
            </div>
            <p className="text-[10px] font-sans text-soft-graphite/75 mt-0.5">
              Select weaves and shades layer by layer
            </p>
            <p data-testid="suite-total" className="text-sm font-grotesque font-semibold text-umber tabular-nums mt-1">
              Suite total: {formatPKR(suiteTotal)}
            </p>
          </div>

          {/* Add suite to bag: layers become normal merged cart lines.
              No bundle discount is invented; total is the sum of layers. */}
          <button
            type="button"
            data-testid="add-suite-to-bag-button"
            disabled={activeLayers.length === 0 || !onAddSuiteToBag}
            onClick={() =>
              onAddSuiteToBag?.(
                activeLayers.map((l) => ({
                  product: l.product,
                  color: l.color,
                  size: l.size,
                  quantity: l.quantity,
                  layerLabel: l.layerLabel,
                })),
                suiteTotal
              )
            }
            className="py-2.5 px-4 sm:px-6 bg-[#2C1F16] text-[#EBDEC7] hover:bg-[#2C1F16]/90 border border-[#2C1F16] rounded-xs text-xs font-grotesque uppercase tracking-wider font-semibold press-scale flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={`Add suite to bag, ${formatPKR(suiteTotal)}`}
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span>Add Suite to Bag — {formatPKR(suiteTotal)}</span>
          </button>

        </div>

      </div>
    </div>
  );
};
