import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';

interface SlideData {
  id: string;
  eyebrow: string;
  headline: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  primaryAction: 'shop-bedding' | 'discover-linen' | 'shop-bedroom';
  secondaryAction: 'explore-collection' | 'explore-details' | 'view-all';
  image: string;
  alt: string;
  objectPosition?: string;
  layout?: 'fullbleed' | 'split';
  splitBg?: string;
}

const HERO_SLIDES: SlideData[] = [
  {
    id: 'slide-01',
    eyebrow: 'TEXTILES · HOME · LIVING',
    headline: 'Pure woven linen for quiet spaces.',
    primaryCtaText: 'SHOP BEDDING',
    secondaryCtaText: 'EXPLORE THE COLLECTION',
    primaryAction: 'shop-bedding',
    secondaryAction: 'explore-collection',
    image: '/assets/brand/panels/08-sunlit-linen-pillows.jpg',
    alt: 'Loomhouse sunlit oatmeal linen pillows styled on natural bedding',
    objectPosition: 'center center',
    layout: 'fullbleed',
  },
  {
    id: 'slide-02',
    eyebrow: 'TEXTILES · HOME · LIVING',
    headline: 'Textiles crafted for calm, tactile living.',
    primaryCtaText: 'SHOP BEDDING',
    secondaryCtaText: 'EXPLORE THE COLLECTION',
    primaryAction: 'shop-bedding',
    secondaryAction: 'explore-collection',
    image: '/assets/brand/panels/01-leaf-shadow-lockup.jpg',
    alt: 'Loomhouse sunlit paper lockup with botanical shadow',
    layout: 'split',
    splitBg: 'bg-[#EBDEC7]',
  },
  {
    id: 'slide-03',
    eyebrow: 'WOVEN TRIM · NATURAL FIBRES',
    headline: 'Considered details in every finished seam.',
    primaryCtaText: 'DISCOVER OUR BED LINEN',
    secondaryCtaText: 'EXPLORE THE DETAILS',
    primaryAction: 'discover-linen',
    secondaryAction: 'explore-details',
    image: '/assets/brand/panels/09-side-seam-tag.jpg',
    alt: 'Loomhouse woven side-seam textile label stitched into linen',
    objectPosition: 'center center',
    layout: 'fullbleed',
  },
  {
    id: 'slide-04',
    eyebrow: '100% FRENCH FLAX & COTTON',
    headline: 'Softened weaves made to last.',
    primaryCtaText: 'SHOP BEDDING',
    secondaryCtaText: 'EXPLORE THE DETAILS',
    primaryAction: 'discover-linen',
    secondaryAction: 'explore-details',
    image: '/assets/brand/panels/02-woven-label-linen.jpg',
    alt: 'Loomhouse woven textile label on natural oatmeal linen',
    objectPosition: 'center center',
    layout: 'fullbleed',
  },
  {
    id: 'slide-05',
    eyebrow: 'SIGNATURE ESPRESSO & WARM SAND',
    headline: 'Thoughtful layers for every room.',
    primaryCtaText: 'SHOP ALL BEDDING',
    secondaryCtaText: 'VIEW THE DETAILS',
    primaryAction: 'shop-bedroom',
    secondaryAction: 'view-all',
    image: '/assets/brand/panels/10-espresso-lockup.png',
    alt: 'Loomhouse wordmark and descriptor on deep espresso ground',
    layout: 'split',
    splitBg: 'bg-[#2C1F16]',
  },
  {
    id: 'slide-06',
    eyebrow: 'SIGNATURE PACKAGING',
    headline: 'Presented with quiet restraint.',
    primaryCtaText: 'SHOP ALL BEDDING',
    secondaryCtaText: 'EXPLORE THE COLLECTION',
    primaryAction: 'shop-bedroom',
    secondaryAction: 'explore-collection',
    image: '/assets/brand/panels/07-gift-boxes.jpg',
    alt: 'Loomhouse signature beige and espresso gift boxes',
    objectPosition: 'center center',
    layout: 'fullbleed',
  },
  {
    id: 'slide-07',
    eyebrow: 'FRENCH FLAX LINEN & COTTON CORDUROY',
    headline: 'Tactile warmth for slow mornings.',
    primaryCtaText: 'SHOP BEDDING',
    secondaryCtaText: 'EXPLORE THE COLLECTION',
    primaryAction: 'shop-bedding',
    secondaryAction: 'explore-collection',
    image: '/assets/sheetsociety-catalog/bed-sheets/corduroy-bedding-russet-01.jpg',
    alt: 'Loomhouse Darcy Corduroy and Eve Linen bedding styled in natural light',
    objectPosition: 'center 36%',
    layout: 'fullbleed',
  },
];

const SLIDE_DURATION = 6000;

interface HeroProps {
  onExploreCollection: () => void;
  onOpenMaterialStory?: () => void;
  onOpenBedroomLooks?: () => void;
  initialSlideIndex?: number;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreCollection,
  onOpenMaterialStory,
  onOpenBedroomLooks,
  initialSlideIndex = 0,
}) => {
  const getInitialSlide = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const slideParam = params.get('slide');
      if (slideParam !== null) {
        const parsed = parseInt(slideParam, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < HERO_SLIDES.length) {
          return parsed;
        }
      }
    }
    return initialSlideIndex;
  };

  const [currentIndex, setCurrentIndex] = useState(getInitialSlide);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [textVisible, setTextVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const isPaused = isHovered || isFocused;

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const autoAdvanceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const textTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isMountedRef = useRef(true);

  // Check prefers-reduced-motion media query
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
      const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    }
  }, []);

  // Preload images and manage mount state
  useEffect(() => {
    isMountedRef.current = true;
    HERO_SLIDES.forEach(slide => {
      const img = new Image();
      img.src = slide.image;
    });

    return () => {
      isMountedRef.current = false;
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }
      if (textTimeoutRef.current) {
        clearTimeout(textTimeoutRef.current);
        textTimeoutRef.current = null;
      }
    };
  }, []);

  const goToSlide = useCallback((targetIndex: number) => {
    if (targetIndex === currentIndex) return;

    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    if (textTimeoutRef.current) {
      clearTimeout(textTimeoutRef.current);
      textTimeoutRef.current = null;
    }

    setTextVisible(false);
    setCurrentIndex(targetIndex);
    setProgressKey(k => k + 1);

    textTimeoutRef.current = setTimeout(() => {
      if (isMountedRef.current) {
        setTextVisible(true);
      }
    }, 150);
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % HERO_SLIDES.length;
    goToSlide(nextIndex);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    const prevIndex = (currentIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    goToSlide(prevIndex);
  }, [currentIndex, goToSlide]);

  // Automated advancement every 6 seconds when not paused
  useEffect(() => {
    if (isPaused) {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }
      return;
    }

    autoAdvanceTimerRef.current = setTimeout(() => {
      if (isMountedRef.current) {
        const nextIndex = (currentIndex + 1) % HERO_SLIDES.length;
        setCurrentIndex(nextIndex);
        setProgressKey(k => k + 1);
        setTextVisible(false);

        if (textTimeoutRef.current) clearTimeout(textTimeoutRef.current);
        textTimeoutRef.current = setTimeout(() => {
          if (isMountedRef.current) {
            setTextVisible(true);
          }
        }, 150);
      }
    }, SLIDE_DURATION);

    return () => {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
        autoAdvanceTimerRef.current = null;
      }
    };
  }, [currentIndex, isPaused]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Touch swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const handlePrimaryClick = (action: SlideData['primaryAction']) => {
    if (action === 'shop-bedding' || action === 'discover-linen') {
      onExploreCollection();
    } else if (action === 'shop-bedroom') {
      if (onOpenBedroomLooks) {
        onOpenBedroomLooks();
      } else {
        onExploreCollection();
      }
    }
  };

  const handleSecondaryClick = (action: SlideData['secondaryAction']) => {
    if (action === 'explore-collection' || action === 'view-all') {
      onExploreCollection();
    } else if (action === 'explore-details') {
      if (onOpenMaterialStory) {
        onOpenMaterialStory();
      } else {
        onExploreCollection();
      }
    }
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      className="relative w-full h-[100svh] min-h-[640px] sm:min-h-[680px] overflow-hidden bg-[#2C1F16] select-none font-grotesque"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={() => setIsFocused(false)}
      aria-roledescription="carousel"
      aria-label="Loomhouse Bedding Campaign Showcase"
    >
      {/* Smooth Crossfading Slide Images with Subtle Zoom Effect */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentIndex;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out will-change-opacity ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
              aria-hidden={!isCurrent}
            >
              {slide.layout === 'split' ? (
                <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 bg-[#2C1F16]">
                  <div className="hidden lg:block lg:col-span-5 bg-[#2C1F16]" />
                  <div className={`lg:col-span-7 h-full flex items-center justify-center pt-24 pb-44 lg:py-24 px-6 sm:px-12 lg:px-16 ${slide.splitBg || 'bg-[#EBDEC7]'}`}>
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="w-full max-w-2xl max-h-full object-contain shadow-elevated rounded-xs"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                  {/* Mobile & Top Header Contrast Scrims */}
                  <div className="lg:hidden absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#2C1F16] via-[#2C1F16]/85 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#2C1F16]/75 via-[#2C1F16]/30 to-transparent pointer-events-none" />
                </div>
              ) : (
                <>
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-loom-out ${
                      isCurrent && !prefersReducedMotion ? 'scale-105' : 'scale-100'
                    }`}
                    style={{ objectPosition: slide.objectPosition || 'center center' }}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />

                  {/* Contrast Overlays for Consistent High-Legibility Typography */}
                  <div className="absolute inset-0 bg-[#2C1F16]/20 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C1F16]/75 via-[#2C1F16]/30 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#2C1F16]/65 via-[#2C1F16]/25 to-transparent pointer-events-none" />
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Campaign Copy & CTAs */}
      <div className="absolute bottom-16 sm:bottom-20 lg:bottom-20 left-4 sm:left-8 lg:left-[4.8vw] right-4 sm:right-auto z-30 max-w-xl lg:max-w-2xl pointer-events-auto">
        <div
          key={currentSlide.id}
          className="animate-fadeIn"
        >
          {/* Eyebrow Line */}
          <div className="inline-flex items-center space-x-2.5 mb-2 sm:mb-3.5">
            <span className="w-1.5 h-1.5 rounded-[1px] bg-[#EBDEC7] flex-shrink-0" />
            <span className="font-grotesque text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-white/95 font-medium">
              {currentSlide.eyebrow}
            </span>
          </div>

          {/* Main Campaign Headline */}
          <h1 className="font-awesome text-[1.95rem] sm:text-5xl lg:text-[3.8rem] text-white font-normal leading-[1.1] tracking-normal text-balance mb-4 sm:mb-8 drop-shadow-md">
            {currentSlide.headline}
          </h1>

          {/* Two Refined Shopping CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2.5 sm:space-y-0 sm:space-x-4 pt-1">
            {/* Primary CTA */}
            <button
              type="button"
              onClick={() => handlePrimaryClick(currentSlide.primaryAction)}
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-[#EBDEC7] text-[#2C1F16] hover:bg-white text-xs font-grotesque uppercase tracking-[0.2em] font-semibold press-scale flex items-center justify-center space-x-2 shadow-md group text-center rounded-xs"
            >
              <span>{currentSlide.primaryCtaText}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#2C1F16] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 transition-transform duration-150 ease-loom-out" />
            </button>

            {/* Secondary CTA */}
            <button
              type="button"
              onClick={() => handleSecondaryClick(currentSlide.secondaryAction)}
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-[#2C1F16]/45 backdrop-blur-sm border border-[#EBDEC7]/75 text-white hover:bg-[#2C1F16]/70 hover:border-white text-xs font-grotesque uppercase tracking-[0.2em] font-medium press-scale flex items-center justify-center space-x-2 text-center rounded-xs"
            >
              <span>{currentSlide.secondaryCtaText}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress Indicators (Automated 6-second fill, pause on hover/focus, no slide numbering or arrow buttons) */}
      <div 
        className="absolute bottom-5 sm:bottom-20 lg:bottom-20 right-4 sm:right-8 lg:right-[4.8vw] z-30 flex items-center space-x-2 pointer-events-auto"
        aria-label="Hero slide indicators"
      >
        {HERO_SLIDES.map((_, idx) => {
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              className="group relative h-1 sm:h-1.5 w-10 sm:w-16 rounded-full bg-white/30 overflow-hidden transition-colors duration-150 ease-loom-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label={`Go to slide ${idx + 1} of ${HERO_SLIDES.length}`}
              aria-current={isCurrent ? 'true' : undefined}
            >
              {isCurrent ? (
                <span
                  key={progressKey}
                  className={`absolute inset-0 w-full bg-white rounded-full ${
                    !prefersReducedMotion ? 'animate-hero-progress' : ''
                  }`}
                  style={{
                    animationPlayState: isPaused ? 'paused' : 'running',
                  }}
                />
              ) : (
                <span className="absolute inset-0 bg-transparent [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-white/40 rounded-full transition-colors duration-150 ease-loom-out" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
