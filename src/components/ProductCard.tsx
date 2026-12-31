import React, { useState, useEffect } from 'react';
import { Product, ColorVariant } from '../types';
import { Star, Eye, ImageOff } from 'lucide-react';
import { formatPKR } from '../utils/format';
import { getColourwayGallery, dedupeColours } from '../utils/colourway';
import { shopifySrcSet, shopifyImageAtWidth } from '../utils/images';
import { SHOW_RATINGS } from '../config';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product, initialColor?: ColorVariant) => void;
  onQuickView: (product: Product, initialColor?: ColorVariant) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onQuickView,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(product.colors[0]);
  const [hoverColor, setHoverColor] = useState<ColorVariant | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Synchronize selectedColor and clear preview state when product changes
  useEffect(() => {
    setSelectedColor(product.colors[0]);
    setHoverColor(null);
  }, [product.id]);

  // Active color is previewed color on swatch hover, or selected color
  const activeColor = hoverColor || selectedColor;

  // Strict colourway image isolation via shared helper
  const activeGallery = getColourwayGallery(activeColor);
  const currentImage = activeGallery[0] || '';
  const displayColours = dedupeColours(product.colors);
  const secondaryImage = activeGallery[1] || currentImage;

  const hasPriceRange = product.minPrice && product.maxPrice && product.minPrice !== product.maxPrice;

  return (
    <div 
      data-testid="product-card"
      className="group flex flex-col bg-white border border-[#C8BAAF] transition-all duration-300 hover:shadow-md h-full"
      onMouseLeave={() => setHoverColor(null)}
      onPointerLeave={() => setHoverColor(null)}
      onMouseOut={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setHoverColor(null);
        }
      }}
    >
      
      {/* Product Image Stage (4:5 vertical ratio) */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#EBDEC7]/45"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button
          type="button"
          onClick={() => onSelectProduct(product, activeColor)}
          aria-label={`View ${product.name} in ${activeColor.name}`}
          className="absolute inset-0 w-full h-full cursor-pointer focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2C1F16]"
        >
          <span className="sr-only">View {product.name}</span>
        </button>
        {currentImage ? (
          <>
            <img
              src={shopifyImageAtWidth(currentImage, 800)}
              srcSet={shopifySrcSet(currentImage)}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              width={800}
              height={1000}
              alt={`${product.name} in ${activeColor.name}`}
              className="pointer-events-none w-full h-full object-cover object-center transition-transform duration-500 ease-loom-out text-transparent group-hover-lift"
              loading="lazy"
              decoding="async"
            />
            {isHovered && !hoverColor && secondaryImage && secondaryImage !== currentImage && (
              <img
                src={shopifyImageAtWidth(secondaryImage, 800)}
                srcSet={shopifySrcSet(secondaryImage)}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                width={800}
                height={1000}
                alt={`${product.name} alternate view`}
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ease-loom-out animate-fadeIn pointer-events-none"
                loading="lazy"
              decoding="async"
              />
            )}
          </>
        ) : (
          <div className="pointer-events-none w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#EBDEC7]/45">
            <ImageOff className="w-6 h-6 text-[#2C1F16]/40 mb-2" />
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2C1F16]/75">
              Photography Unavailable
            </span>
            <span className="text-[11px] text-[#2C1F16]/80 font-medium mt-0.5">
              {activeColor.name}
            </span>
          </div>
        )}

        {/* Mobile Quick View Floating Tap Action (accessible on touch without hover) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product, activeColor);
          }}
          className="sm:hidden absolute bottom-2 right-2 p-2.5 bg-white/95 backdrop-blur-sm text-[#2C1F16] hover:bg-[#2C1F16] hover:text-[#EBDEC7] rounded-xs shadow-sm border border-[#C8BAAF] press-scale z-10 flex items-center justify-center"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye className="w-3.5 h-3.5" />
        </button>

        {/* Desktop Quick View Floating Action (reveals cleanly on hover) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product, activeColor);
          }}
          className="hidden sm:flex absolute bottom-3 left-3 right-3 py-2.5 px-3 bg-white/95 backdrop-blur-md text-[#2C1F16] hover:bg-[#2C1F16] hover:text-[#EBDEC7] text-xs font-grotesque uppercase tracking-[0.18em] font-semibold border border-[#C8BAAF] items-center justify-center space-x-1.5 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transform translate-y-1 group-hover:translate-y-0 focus-visible:translate-y-0 shadow-sm rounded-xs z-10 press-scale transition-[opacity,transform,background-color,color] duration-200 ease-loom-out"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Details with Framed Swatch Wells & Editorial Typography */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between font-grotesque space-y-2.5">
        
        <div className="space-y-1">
          {/* Material Tag & Rating */}
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-[#2C1F16]/70">
            <span className="uppercase tracking-[0.14em] font-medium text-[#2C1F16]/75 truncate max-w-[65%]">
              {product.material}
            </span>
            {SHOW_RATINGS && (
            <div className="flex items-center space-x-0.5 sm:space-x-1 text-[#2C1F16]/90 flex-shrink-0">
              <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#2C1F16] text-[#2C1F16]" />
              <span className="font-semibold text-[11px] sm:text-xs tabular-nums">{product.rating}</span>
              <span className="text-[#2C1F16]/75 text-[9px] sm:text-[10px] tabular-nums">({product.reviewsCount})</span>
            </div>
            )}
          </div>

          {/* Product Title in Editorial Serif */}
          <h3 className="font-serif text-sm sm:text-[17px] text-[#2C1F16] font-normal leading-snug line-clamp-2 min-h-[2.25rem] sm:min-h-0">
            <button
              type="button"
              onClick={() => onSelectProduct(product, activeColor)}
              className="text-left hover:text-[#2C1F16]/75 transition-colors cursor-pointer focus-visible:ring-1 focus-visible:ring-[#2C1F16]"
            >
              {product.name}
            </button>
          </h3>

          {/* Concise Shade & Weight Spec */}
          <p className="text-[11px] sm:text-xs text-[#2C1F16]/75 line-clamp-1 truncate">
            {activeColor.name} · {product.threadCountOrWeight}
          </p>
        </div>

        <div className="space-y-2.5">
          {/* Ringed Swatch Wells Row (Sheet Society ring style in Loomhouse palette) */}
          <div className="flex flex-wrap items-center gap-2" aria-label="Color options">
            {displayColours.slice(0, 4).map((color) => {
              const isSelected = activeColor.name === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(color);
                    setHoverColor(null);
                  }}
                  onMouseEnter={() => setHoverColor(color)}
                  onMouseOver={() => setHoverColor(color)}
                  onPointerEnter={() => setHoverColor(color)}
                  className={`relative w-6 h-6 p-[2px] rounded-full border press-scale flex-shrink-0 focus-visible:ring-1 focus-visible:ring-[#2C1F16] ${
                    isSelected
                      ? 'border-[#2C1F16] bg-white'
                      : 'border-transparent hover:border-[#C8BAAF]'
                  }`}
                  title={color.name}
                  aria-label={`Select ${color.name}`}
                  aria-pressed={isSelected}
                >
                  <span
                    className="block w-full h-full rounded-full border border-[#2C1F16]/15"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
            {displayColours.length > 4 && (
              <span className="text-[10px] text-[#2C1F16]/75 pl-0.5 font-medium tabular-nums flex-shrink-0">
                +{displayColours.length - 4}
              </span>
            )}
          </div>

          {/* Pricing Row: Clean Editorial Alignment without Redundant Currency Prefix */}
          <div className="pt-2 border-t border-[#C8BAAF]/70 flex items-baseline justify-between">
            <div className="flex items-baseline space-x-2">
              <span className="text-sm sm:text-base text-[#2C1F16] font-semibold tracking-tight whitespace-nowrap tabular-nums">
                {hasPriceRange ? `From ${formatPKR(product.minPrice!)}` : formatPKR(product.price)}
              </span>
              {product.salePrice && (
                <span className="text-[10px] sm:text-xs text-[#2C1F16]/75 line-through tabular-nums">
                  {formatPKR(product.salePrice)}
                </span>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
