import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Product, BedSize, ColorVariant } from '../types';
import { X, Star, ShieldCheck, Plus, Minus, ChevronDown, Check, ArrowLeft, ArrowRight, ImageOff } from 'lucide-react';
import { formatPKR } from '../utils/format';

interface ProductDetailModalProps {
  product: Product;
  initialColor?: ColorVariant;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    color: ColorVariant,
    size: BedSize,
    quantity: number,
    unitPrice?: number
  ) => void;
  onOpenSizeGuide: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialColor,
  isOpen,
  onClose,
  onAddToCart,
  onOpenSizeGuide,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(() => initialColor || product?.colors?.[0] || { name: '', hex: '', image: '' });
  const [selectedSize, setSelectedSize] = useState<BedSize>(() => {
    if (!product || !product.sizes || product.sizes.length === 0) return 'Queen';
    const initCol = initialColor || product.colors?.[0];
    const unavail = (product.colorUnavailableSizes && initCol && product.colorUnavailableSizes[initCol.name])
      || (initCol && initCol.name === product.colors[0]?.name ? product.unavailableSizes : [])
      || [];
    return product.sizes.find(s => !unavail.includes(s)) || product.sizes[0];
  });
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [previousImageIndex, setPreviousImageIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(1);
  const [openAccordion, setOpenAccordion] = useState<string>('features');
  const [isAddedFeedback, setIsAddedFeedback] = useState<boolean>(false);
  const [sizeNotice, setSizeNotice] = useState<string | null>(null);

  const touchStartXRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const feedbackTimerRef = useRef<NodeJS.Timeout | null>(null);
  const noticeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Synchronize and reset modal state when product or initialColor changes
  useEffect(() => {
    if (product) {
      const defColor = initialColor || product.colors[0];
      const unavail = (product.colorUnavailableSizes && defColor && product.colorUnavailableSizes[defColor.name])
        || (defColor && defColor.name === product.colors[0]?.name ? product.unavailableSizes : [])
        || [];
      const validSize = product.sizes.find(s => !unavail.includes(s)) || product.sizes[0];

      setSelectedColor(defColor);
      setSelectedSize(validSize);
      setSelectedImageIndex(0);
      setPreviousImageIndex(null);
      setDirection('next');
      setIsTransitioning(false);
      setQuantity(1);
      setOpenAccordion('features');
      setIsAddedFeedback(false);
      setSizeNotice(null);
    }
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = null;
    }
  }, [product?.id, initialColor?.name]);

  // Clean up pending timers on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  // Strict Colourway Image Resolution Rules (Must execute unconditionally on EVERY render):
  // 1. Verified dedicated gallery: If selectedColor.gallery exists, is an array, and has non-empty URLs, use ONLY those images.
  // 2. Single verified image: If selectedColor.image exists and is a non-empty string, use ONLY that single image.
  // 3. Missing photography: Return empty array [], triggering the dedicated missing-image placeholder.
  // PROHIBITED: NEVER fall back to product.images, another colour's hero image, or arbitrary manifest assets.
  const displayImages = useMemo<string[]>(() => {
    if (selectedColor?.gallery && Array.isArray(selectedColor.gallery) && selectedColor.gallery.length > 0) {
      const validGallery = selectedColor.gallery.filter(
        img => typeof img === 'string' && img.trim().length > 0
      );
      if (validGallery.length > 0) return validGallery;
    }
    if (selectedColor?.image && typeof selectedColor.image === 'string' && selectedColor.image.trim().length > 0) {
      return [selectedColor.image.trim()];
    }
    return [];
  }, [selectedColor?.gallery, selectedColor?.image]);

  // Safe image index bounded strictly by displayImages.length
  const safeImageIndex = displayImages.length > 0
    ? Math.min(Math.max(0, selectedImageIndex), displayImages.length - 1)
    : 0;

  // Authentic Unavailable Sizes for Active Colourway (Unconditional hook)
  const currentUnavailableSizes = useMemo<BedSize[]>(() => {
    if (!product) return [];
    if (product.colorUnavailableSizes && selectedColor?.name && product.colorUnavailableSizes[selectedColor.name]) {
      return product.colorUnavailableSizes[selectedColor.name];
    }
    if (selectedColor?.name === product.colors?.[0]?.name && product.unavailableSizes) {
      return product.unavailableSizes;
    }
    return [];
  }, [product, selectedColor?.name]);

  const isSelectedSizeUnavailable = currentUnavailableSizes.includes(selectedSize);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Early return ONLY after ALL React hooks have executed unconditionally in consistent order
  if (!isOpen || !product) return null;

  // Dynamic price calculation based on variant selection
  const currentUnitPrice = (product.variantPrices && product.variantPrices[selectedSize]) || product.price;

  const changeImage = (targetIndex: number) => {
    if (displayImages.length <= 1) return;
    if (isTransitioning || targetIndex === safeImageIndex) return;
    if (targetIndex < 0 || targetIndex >= displayImages.length) return;

    const dir = targetIndex > safeImageIndex ? 'next' : 'prev';
    setDirection(dir);
    setPreviousImageIndex(safeImageIndex);
    setSelectedImageIndex(targetIndex);
    setIsTransitioning(true);

    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => {
      setPreviousImageIndex(null);
      setIsTransitioning(false);
    }, 450);
  };

  const handleNextImage = () => {
    if (displayImages.length <= 1) return;
    const nextIdx = (safeImageIndex + 1) % displayImages.length;
    changeImage(nextIdx);
  };

  const handlePrevImage = () => {
    if (displayImages.length <= 1) return;
    const prevIdx = (safeImageIndex - 1 + displayImages.length) % displayImages.length;
    changeImage(prevIdx);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (displayImages.length <= 1) return;
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (displayImages.length <= 1 || touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    if (deltaX < -40) {
      handleNextImage();
    } else if (deltaX > 40) {
      handlePrevImage();
    }
    touchStartXRef.current = null;
  };

  const handleSelectColor = (color: ColorVariant) => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    setSelectedColor(color);
    setSelectedImageIndex(0);
    setPreviousImageIndex(null);
    setIsTransitioning(false);

    // Reconcile size availability for the newly selected colourway
    const newUnavailable = (product.colorUnavailableSizes && product.colorUnavailableSizes[color.name])
      || (color.name === product.colors[0]?.name ? product.unavailableSizes : [])
      || [];

    if (newUnavailable.includes(selectedSize)) {
      // Find the first available size for this colourway
      const fallbackSize = product.sizes.find(s => !newUnavailable.includes(s));
      if (fallbackSize) {
        setSelectedSize(fallbackSize);
        setSizeNotice(`"${selectedSize}" is sold out in ${color.name}. Switched to ${fallbackSize}.`);
      } else {
        setSizeNotice(`All sizes for ${color.name} are currently sold out.`);
      }
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = setTimeout(() => setSizeNotice(null), 4500);
    } else {
      if (sizeNotice) setSizeNotice(null);
    }
    // Quantity is strictly preserved across colourway changes
  };

  const handleAddToCart = () => {
    if (isSelectedSizeUnavailable) return;
    // Preserve base product and pass explicit variant unit price
    onAddToCart(product, selectedColor, selectedSize, quantity, currentUnitPrice);
    setIsAddedFeedback(true);
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => setIsAddedFeedback(false), 2200);
  };

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? '' : section);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-grotesque">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#2C1F16]/55 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Dialog Content */}
      <div 
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative w-full max-w-5xl bg-[#EBDEC7] border border-[#C8BAAF] shadow-2xl my-auto z-10 max-h-[92dvh] overflow-y-auto rounded-xs animate-modalEnter"
      >
        
        {/* Sticky Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-white/95 backdrop-blur-sm border border-[#C8BAAF] text-[#2C1F16] hover:bg-[#2C1F16] hover:text-[#EBDEC7] press-scale rounded-xs shadow-sm"
          aria-label="Close product modal"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10">
          
          {/* Left Column: Photo Gallery with Directional Slide Motion (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Main Stage Image / Missing Photography Placeholder */}
            {displayImages.length === 0 ? (
              <div 
                className="relative aspect-[4/3] sm:aspect-[1/1] w-full overflow-hidden bg-white/85 border border-[#C8BAAF] rounded-xs flex flex-col items-center justify-center p-6 text-center select-none"
                role="status"
                aria-label={`Photography unavailable for ${selectedColor?.name || 'this colourway'}`}
              >
                <div className="w-14 h-14 rounded-xs bg-[#C8BAAF]/25 border border-[#C8BAAF] flex items-center justify-center text-[#2C1F16]/60 mb-3">
                  <ImageOff className="w-6 h-6 stroke-[1.5]" />
                </div>
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#2C1F16]/75 mb-1">
                  Photography Unavailable
                </span>
                <h4 className="text-sm font-medium text-[#2C1F16] mb-1.5">
                  {selectedColor?.name ? `${selectedColor.name} Colourway` : 'Selected Colourway'}
                </h4>
                <p className="text-xs text-[#2C1F16]/65 max-w-xs leading-relaxed">
                  Studio photography is currently in preparation for this shade. Crafted to order in 100% authentic {product.material.toLowerCase()}.
                </p>

                {/* Vignette badge for missing photography */}
                <div className="absolute bottom-3 left-3 z-20 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-grotesque text-[#2C1F16] border border-[#C8BAAF] rounded-xs">
                  {product.material} · {selectedColor.name} (Photography pending)
                </div>
              </div>
            ) : (
              <div 
                className="relative aspect-[4/3] sm:aspect-[1/1] w-full overflow-hidden bg-[#C8BAAF]/30 border border-[#C8BAAF] rounded-xs select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {displayImages.map((img, idx) => {
                  const isCurrent = idx === safeImageIndex;
                  const isPrevious = idx === previousImageIndex;
                  if (!isCurrent && !isPrevious) return null;

                  return (
                    <div
                      key={`${img}-${idx}`}
                      className={`absolute inset-0 w-full h-full ${isTransitioning ? 'will-change-transform' : ''} ${
                        isCurrent ? 'z-10' : 'z-0'
                      }`}
                      style={{
                        transition: isTransitioning
                          ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms ease'
                          : 'none',
                        transform: isCurrent
                          ? 'translateX(0%)'
                          : isPrevious && direction === 'next'
                          ? 'translateX(-100%)'
                          : isPrevious && direction === 'prev'
                          ? 'translateX(100%)'
                          : 'translateX(0%)',
                        opacity: isCurrent ? 1 : 0.85,
                      }}
                    >
                      <img
                        src={img}
                        alt={`${product.name} - ${selectedColor.name} (View ${idx + 1})`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })}

                {/* Prev / Next Gallery Navigation Arrows (Rendered ONLY when multiple images exist) */}
                {displayImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      disabled={isTransitioning}
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-xs bg-white/90 backdrop-blur-md border border-[#C8BAAF] text-[#2C1F16] hover:bg-white press-scale transition-[transform,background-color,opacity] duration-150 ease-loom-out flex items-center justify-center shadow-md disabled:opacity-50"
                      aria-label="Previous product image"
                    >
                      <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNextImage}
                      disabled={isTransitioning}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-xs bg-white/90 backdrop-blur-md border border-[#C8BAAF] text-[#2C1F16] hover:bg-white press-scale transition-[transform,background-color,opacity] duration-150 ease-loom-out flex items-center justify-center shadow-md disabled:opacity-50"
                      aria-label="Next product image"
                    >
                      <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                    </button>
                  </>
                )}

                {/* Vignette badge */}
                <div className="absolute bottom-3 left-3 z-20 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-grotesque text-[#2C1F16] border border-[#C8BAAF] rounded-xs tabular-nums">
                  {product.material} · {selectedColor.name} ({safeImageIndex + 1}/{displayImages.length})
                </div>
              </div>
            )}

            {/* Thumbnail Strip (Rendered ONLY when multiple images exist) */}
            {displayImages.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {displayImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => changeImage(idx)}
                    className={`relative w-20 h-20 flex-shrink-0 border overflow-hidden transition-all rounded ${
                      safeImageIndex === idx ? 'border-[#2C1F16] ring-2 ring-[#2C1F16]' : 'border-[#C8BAAF] opacity-75 hover:opacity-100'
                    }`}
                    aria-label={`Show image ${idx + 1}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Loomhouse Feature Highlight Box */}
            <div className="p-4 bg-white border border-[#C8BAAF] rounded text-xs text-[#2C1F16]/80 leading-relaxed space-y-1.5">
              <p className="font-semibold text-[#2C1F16]">
                Why You'll Love It:
              </p>
              <p>
                {product.category === 'Quilt Covers' && 'Features our invisible zipper closure along the bottom seam. No more struggling with loose buttons or duvet inserts bunching up.'}
                {product.category === 'Fitted Sheets' && 'Engineered with our signature 55cm extra-deep wall and 3cm thick ribbed elastic that anchors firmly to any mattress height.'}
                {product.category === 'Pillowcases' && 'Constructed with our deep 22cm envelope closure so pillows stay neatly covered and never poke out.'}
                {product.category === 'Flat Sheets' && 'Tailored with a generous 20cm folded double-layer top hem for elegant turn-down styling.'}
                {product.category !== 'Quilt Covers' && product.category !== 'Fitted Sheets' && product.category !== 'Pillowcases' && product.category !== 'Flat Sheets' && 'Woven from 100% natural, breathable fibres. Pre-washed with natural pumice stones for that buttery, lived-in feel from night one.'}
              </p>
            </div>

          </div>

          {/* Right Column: Buying Choices & Specs (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs font-grotesque text-[#2C1F16]/75 mb-1 pr-12 lg:pr-0">
                <span className="uppercase tracking-widest font-semibold text-[#2C1F16]">
                  {product.category}
                </span>
                <div className="flex items-center space-x-1 text-[#2C1F16]">
                  <Star className="w-3.5 h-3.5 fill-[#2C1F16] text-[#2C1F16]" />
                  <span className="font-medium tabular-nums">{product.rating}</span>
                  <span className="text-[#2C1F16]/70 tabular-nums">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Title & Dynamic Price */}
              <h2 className="font-awesome text-2xl sm:text-3xl text-[#2C1F16] font-normal leading-snug text-balance">
                {product.name}
              </h2>

              <div className="flex items-baseline space-x-3 mt-2.5">
                <span className="text-2xl text-[#2C1F16] font-semibold tracking-tight font-grotesque tabular-nums">
                  {formatPKR(currentUnitPrice)}
                </span>
                <span className="text-xs text-[#2C1F16]/75 font-medium">
                  {selectedSize} size
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#2C1F16]/80 mt-3 leading-relaxed text-pretty">
                {product.description}
              </p>

              {/* Color Swatch Picker */}
              <div className="mt-6 pt-5 border-t border-[#C8BAAF]">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-[#2C1F16]/70 uppercase tracking-wider font-semibold">
                    Colour: <strong className="text-[#2C1F16]">{selectedColor.name}</strong>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => handleSelectColor(color)}
                        aria-label={`Select ${color.name}`}
                        aria-pressed={isSelected}
                        className={`group relative w-9 h-9 p-[3px] rounded-xs border press-scale focus-visible:ring-2 focus-visible:ring-[#2C1F16] focus-visible:ring-offset-2 ${
                          isSelected
                            ? 'border-[#2C1F16] bg-white shadow-2xs'
                            : 'border-[#C8BAAF] bg-white/75 hover:border-[#2C1F16]/70'
                        }`}
                        title={color.name}
                      >
                        <span 
                          className="block w-full h-full rounded-[1px] border border-[#2C1F16]/15"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector with Dynamic Price Sync */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-[#2C1F16]/70 uppercase tracking-wider font-semibold">
                    Size: <strong className="text-[#2C1F16]">{selectedSize}</strong>
                  </span>
                  {product.sizes.length > 1 && (
                    <button
                      type="button"
                      onClick={onOpenSizeGuide}
                      className="text-[#2C1F16] underline hover:text-[#2C1F16]/70 text-xs"
                    >
                      Size Guide
                    </button>
                  )}
                </div>

                {/* Cross-Colourway Fallback Notice */}
                {sizeNotice && (
                  <div className="mb-3 p-2.5 bg-white/85 border border-[#C8BAAF] rounded-xs text-xs text-[#2C1F16]/85 flex items-center space-x-2 animate-fadeIn">
                    <span className="w-1.5 h-1.5 rounded-xs bg-[#2C1F16] flex-shrink-0" />
                    <span>{sizeNotice}</span>
                  </div>
                )}

                {product.sizes.length === 1 ? (
                  <div className="flex items-center space-x-2 py-1">
                    <span data-single-size="true" className="px-3.5 py-1.5 bg-white/85 border border-[#C8BAAF] rounded-xs text-xs font-medium text-[#2C1F16]">
                      {product.sizes[0]}
                    </span>
                    {product.dimensions[product.sizes[0]] && (
                      <span className="text-xs text-[#2C1F16]/75">
                        ({product.dimensions[product.sizes[0]]})
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {product.sizes.map((size) => {
                      const isSelected = selectedSize === size;
                      const isUnavailable = currentUnavailableSizes.includes(size);
                      const sizePrice = product.variantPrices ? product.variantPrices[size] : product.price;
                      return (
                        <button
                          key={size}
                          type="button"
                          disabled={isUnavailable}
                          onClick={() => {
                            if (!isUnavailable) setSelectedSize(size);
                          }}
                          data-size={size}
                          data-available={!isUnavailable}
                          className={`relative py-2.5 px-2 text-center rounded-xs border text-xs press-scale overflow-hidden ${
                            isUnavailable
                              ? 'bg-[#C8BAAF]/25 border-[#C8BAAF] text-[#2C1F16]/65 cursor-not-allowed'
                              : isSelected
                              ? 'bg-[#2C1F16] text-[#EBDEC7] border-[#2C1F16] font-medium shadow-2xs'
                              : 'bg-white border-[#C8BAAF] text-[#2C1F16] hover:border-[#2C1F16]'
                          }`}
                          aria-label={`${size}${isUnavailable ? ' - Sold out' : ''}`}
                        >
                          <span className={`block font-medium ${isUnavailable ? 'line-through text-[#2C1F16]/65' : ''}`}>
                            {size}
                          </span>
                          {sizePrice && (
                            <span className={`block text-[10px] mt-0.5 tabular-nums ${
                              isUnavailable ? 'text-[#2C1F16]/65' : isSelected ? 'text-[#EBDEC7]/85' : 'text-[#2C1F16]/70'
                            }`}>
                              {isUnavailable ? 'Sold Out' : formatPKR(sizePrice)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
                {product.dimensions[selectedSize] && (
                  <p className="text-[11px] text-[#2C1F16]/75 mt-2">
                    Dimensions: {product.dimensions[selectedSize]}
                  </p>
                )}
              </div>

              {/* Quantity and Add to Cart Row */}
              <div className="mt-6 pt-5 border-t border-[#C8BAAF] flex items-center space-x-3">
                {/* Quantity */}
                <div className="flex items-center border border-[#C8BAAF] bg-white rounded-xs">
                  <button
                    type="button"
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#2C1F16] hover:text-[#2C1F16]/75 press-scale"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-semibold text-[#2C1F16] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#2C1F16] hover:text-[#2C1F16]/75 press-scale"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add To Cart Button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isAddedFeedback || isSelectedSizeUnavailable}
                  className={`flex-1 py-3.5 px-4 text-xs font-grotesque uppercase tracking-widest font-semibold press-scale transition-colors duration-150 ease-loom-out flex items-center justify-center space-x-2 rounded-xs shadow-sm ${
                    isSelectedSizeUnavailable
                      ? 'bg-[#C8BAAF]/35 text-[#2C1F16]/55 cursor-not-allowed border border-[#C8BAAF]'
                      : isAddedFeedback 
                      ? 'bg-[#C8BAAF] text-[#2C1F16]' 
                      : 'bg-[#2C1F16] text-[#EBDEC7] hover:bg-[#2C1F16]/90'
                  }`}
                >
                  {isSelectedSizeUnavailable ? (
                    <span>{selectedSize} Sold Out in {selectedColor.name}</span>
                  ) : isAddedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Bag — {formatPKR(currentUnitPrice * quantity)}</span>
                  )}
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-5 grid grid-cols-2 gap-3 text-[11px] text-[#2C1F16]/75">
                <div className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2C1F16] flex-shrink-0" />
                  <span>Pre-Washed Natural Fibres</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2C1F16] flex-shrink-0" />
                  <span>OEKO-TEX® Certified</span>
                </div>
              </div>

            </div>

            {/* Informative Accordions */}
            <div className="border-t border-[#C8BAAF] divide-y divide-[#C8BAAF] mt-6 text-xs">
              
              {/* Accordion: Fabric & Construction */}
              <div>
                <button
                  onClick={() => toggleAccordion('fabric')}
                  aria-expanded={openAccordion === 'fabric'}
                  className="w-full py-3 flex items-center justify-between text-left text-[#2C1F16] font-semibold"
                >
                  <span>Fabric & Weave Construction</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ease-loom-out ${openAccordion === 'fabric' ? 'rotate-180' : ''}`} />
                </button>
                <div className="accordion-grid" data-open={openAccordion === 'fabric'}>
                  <div className="accordion-inner">
                    <div className="pb-3 text-[#2C1F16]/80 space-y-2 leading-relaxed">
                      <p>{product.weaveDetails}</p>
                      <p><strong>Fabric Weight:</strong> {product.threadCountOrWeight}</p>
                      <p><strong>Certification:</strong> {product.certification}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion: What's Included */}
              <div>
                <button
                  onClick={() => toggleAccordion('includes')}
                  aria-expanded={openAccordion === 'includes'}
                  className="w-full py-3 flex items-center justify-between text-left text-[#2C1F16] font-semibold"
                >
                  <span>What's Included</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ease-loom-out ${openAccordion === 'includes' ? 'rotate-180' : ''}`} />
                </button>
                <div className="accordion-grid" data-open={openAccordion === 'includes'}>
                  <div className="accordion-inner">
                    <div className="pb-3 text-[#2C1F16]/80 space-y-1.5">
                      {product.includes.map((item, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <span className="text-[#2C1F16]">•</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion: Laundering & Care */}
              <div>
                <button
                  onClick={() => toggleAccordion('care')}
                  aria-expanded={openAccordion === 'care'}
                  className="w-full py-3 flex items-center justify-between text-left text-[#2C1F16] font-semibold"
                >
                  <span>Care Instructions</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ease-loom-out ${openAccordion === 'care' ? 'rotate-180' : ''}`} />
                </button>
                <div className="accordion-grid" data-open={openAccordion === 'care'}>
                  <div className="accordion-inner">
                    <div className="pb-3 text-[#2C1F16]/80 space-y-1.5">
                      {product.care.map((tip, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <span className="text-[#2C1F16]">•</span>
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
