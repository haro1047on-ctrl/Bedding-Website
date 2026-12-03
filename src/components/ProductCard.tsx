import React, { useState, useEffect } from 'react';
import { Product, ColorVariant } from '../types';
import { Star, Eye, ImageOff } from 'lucide-react';
import { formatPKR } from '../utils/format';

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

  // Strict Colourway Image Resolution: Dedicated gallery first, single image second, missing placeholder third
  const activeGallery = (activeColor.gallery && Array.isArray(activeColor.gallery) && activeColor.gallery.length > 0)
    ? activeColor.gallery.filter(img => typeof img === 'string' && img.trim().length > 0)
    : [];
  const currentImage = activeGallery[0] || (typeof activeColor.image === 'string' && activeColor.image.trim()) || '';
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
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#EBDEC7]/45 cursor-pointer"
        onClick={() => onSelectProduct(product, activeColor)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {currentImage ? (
          <>
            <img
              src={currentImage}
              alt={`${product.name} in ${activeColor.name}`}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-loom-out text-transparent group-hover-lift"
              loading="lazy"
            />
            {isHovered && !hoverColor && secondaryImage && secondaryImage !== currentImage && (
              <img
                src={secondaryImage}
                alt={`${product.name} alternate view`}
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ease-loom-out animate-fadeIn pointer-events-none"
                loading="lazy"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#EBDEC7]/45">
            <ImageOff className="w-6 h-6 text-[#2C1F16]/40 mb-2" />
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2C1F16]/65">
              Photography Unavailable
            </span>
            <span className="text-[11px] text-[#2C1F16]/80 font-medium mt-0.5">
              {activeColor.name}
            </span>
          </div>
        )}

        {/* Badges: single woven-label style hierarchy */}
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex flex-col items-start gap-1 pointer-events-none z-10">
          {product.isBestseller && (
            <span className="px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] font-grotesque font-semibold bg-[#2C1F16] text-[#EBDEC7] rounded-xs">
              Bestseller
            </span>
          )}
          {!product.isBestseller && product.isNew && (
            <span className="px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] font-grotesque font-semibold bg-[#EBDEC7] text-[#2C1F16] border border-[#C8BAAF] rounded-xs">
              New
            </span>
          )}
        </div>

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
          className="hidden sm:flex absolute bottom-3 left-3 right-3 py-2.5 px-3 bg-white/95 backdrop-blur-md text-[#2C1F16] hover:bg-[#2C1F16] hover:text-[#EBDEC7] text-xs font-grotesque uppercase tracking-[0.18em] font-semibold border border-[#C8BAAF] items-center justify-center space-x-1.5 opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 shadow-sm rounded-xs z-10 press-scale transition-[opacity,transform,background-color,color] duration-200 ease-loom-out"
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
            <div className="flex items-center space-x-0.5 sm:space-x-1 text-[#2C1F16]/90 flex-shrink-0">
              <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#2C1F16] text-[#2C1F16]" />
              <span className="font-semibold text-[11px] sm:text-xs tabular-nums">{product.rating}</span>
              <span className="text-[#2C1F16]/60 text-[9px] sm:text-[10px] tabular-nums">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Title in Editorial Serif */}
          <h3 
            onClick={() => onSelectProduct(product, activeColor)}
            className="font-serif text-sm sm:text-[17px] text-[#2C1F16] hover:text-[#2C1F16]/75 transition-colors font-normal cursor-pointer leading-snug line-clamp-2 min-h-[2.25rem] sm:min-h-0"
          >
            {product.name}
          </h3>

          {/* Concise Shade & Weight Spec */}
          <p className="text-[11px] sm:text-xs text-[#2C1F16]/65 line-clamp-1 truncate">
            {activeColor.name} · {product.threadCountOrWeight}
          </p>
        </div>

        <div className="space-y-2.5">
          {/* Framed Swatch Wells Row (zero clipping, clear outer border box) */}
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Color options">
            {product.colors.slice(0, 5).map((color) => {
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
                  className={`relative w-6 h-6 p-[3px] rounded-xs border press-scale flex-shrink-0 focus:outline-none ${
                    isSelected
                      ? 'border-[#2C1F16] bg-white shadow-2xs'
                      : 'border-[#C8BAAF] bg-white hover:border-[#2C1F16]/65'
                  }`}
                  title={color.name}
                  aria-label={`Select ${color.name}`}
                  aria-pressed={isSelected}
                >
                  <span
                    className="block w-full h-full rounded-[1px] border border-[#2C1F16]/15"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
            {product.colors.length > 5 && (
              <span className="text-[10px] text-[#2C1F16]/65 pl-1 font-medium tabular-nums flex-shrink-0">
                +{product.colors.length - 5}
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
                <span className="text-[10px] sm:text-xs text-[#2C1F16]/55 line-through tabular-nums">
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
