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
  video?: string;
  mobileVideo?: string;
  alt: string;
  objectPosition?: string;
  motionClass?: string;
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
    video: '/assets/videos/loomhouse-hero.webm',
    alt: 'Loomhouse sunlit oatmeal linen pillows styled on natural bedding',
    objectPosition: 'center center',
    motionClass: 'scale-[1.05] translate-x-1',
  },
  {
    id: 'slide-02',
    eyebrow: 'FRENCH FLAX LINEN & COTTON CORDUROY',
    headline: 'Tactile warmth for slow mornings.',
    primaryCtaText: 'SHOP BEDDING',
    secondaryCtaText: 'EXPLORE THE COLLECTION',
    primaryAction: 'shop-bedding',
    secondaryAction: 'explore-collection',
    image: '/assets/sheetsociety-catalog/bed-sheets/corduroy-bedding-russet-01.jpg',
    alt: 'Loomhouse Darcy Corduroy and Eve Linen bedding styled in natural light',
    objectPosition: 'center 36%',
    motionClass: 'scale-[1.05] -translate-x-1',
  },
  {
    id: 'slide-03',
    eyebrow: 'BREATHABLE ORGANIC COTTON PERCALE',
    headline: 'Woven cool for restful nights.',
    primaryCtaText: 'DISCOVER OUR BED LINEN',
    secondaryCtaText: 'EXPLORE THE DETAILS',
    primaryAction: 'discover-linen',
    secondaryAction: 'explore-details',
    image: '/assets/sheetsociety-catalog/quilt-covers/corduroy-quilt-cover-hunter-green-01.jpg',
    alt: 'Loomhouse Darcy Corduroy quilt cover in Hunter Green styled in natural light',
    objectPosition: 'center 38%',
    motionClass: 'scale-[1.06] -translate-y-1',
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
  // Poster-first: hero video only on larger screens without Save-Data /
  // reduced-motion. Small screens, save-data and reduced-motion get the
  // poster image and never download the video.
  const [allowHeroVideo, setAllowHeroVideo] = useState(false);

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

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const wide = window.matchMedia('(min-width: 768px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const saveData = Boolean((navigator as any).connection?.saveData);
      setAllowHeroVideo(wide.matches && !reduced.matches && !saveData);
    };
    update();
    wide.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      wide.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  // Preload images and manage mount state
  useEffect(() => {
    isMountedRef.current = true;
    // Only the first (LCP) slide is preloaded; later slides load lazily
    // via their lazy <img> so mobile data is not spent upfront.
    const img = new Image();
    img.src = HERO_SLIDES[0].image;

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
    if (isPaused || prefersReducedMotion) {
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
  }, [currentIndex, isPaused, prefersReducedMotion]);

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
      className="relative w-full h-[100svh] min-h-[640px] sm:min-h-[680px] overflow-hidden bg-[#2C1F16] select-none touch-pan-y font-grotesque"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={() => setIsFocused(false)}
      aria-roledescription="carousel"
      aria-label="Atelier Hero Campaign"
    >
      {/* Smooth Crossfading Slide Images with Living-Still Directional Motion */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentIndex;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full ${
                prefersReducedMotion ? 'transition-opacity duration-200' : 'transition-opacity duration-1000 ease-loom-out'
              } ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
              aria-hidden={!isCurrent}
            >
              {slide.video && allowHeroVideo && !prefersReducedMotion ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={slide.image}
                  className="w-full h-full object-cover"
                  aria-label={slide.alt}
                >
                  {slide.mobileVideo && (
                    <source src={slide.mobileVideo} media="(max-width: 767px)" type="video/mp4" />
                  )}
                  <source src={slide.video} type={slide.video.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
                </video>
              ) : (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-loom-out ${
                    isCurrent && !prefersReducedMotion ? (slide.motionClass || 'scale-105') : 'scale-100 translate-x-0 translate-y-0'
                  }`}
                  style={{ objectPosition: slide.objectPosition || 'center center' }}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  width={1600}
                  height={1000}
                />
              )}

              {/* Contrast Overlays for Consistent High-Legibility Typography */}
              <div className="absolute inset-0 bg-[#2C1F16]/20 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1F16]/75 via-[#2C1F16]/30 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#2C1F16]/65 via-[#2C1F16]/25 to-transparent pointer-events-none" />
            </div>
          );
        })}
      </div>

      {/* Centered Campaign Copy & CTAs (Sheet Society–inspired centered focal balance) */}
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-4 sm:px-8 pt-16 text-center pointer-events-none">
        <div
          key={currentSlide.id}
          className="max-w-3xl mx-auto animate-fadeIn pointer-events-auto"
        >
          {/* Main Campaign Headline */}
          <h1 className="font-awesome text-[2.35rem] sm:text-6xl lg:text-[4.5rem] text-white font-normal leading-[1.06] tracking-[-0.015em] text-balance mb-3 sm:mb-4 drop-shadow-md">
            {currentSlide.headline}
          </h1>

          {/* Concise Subline */}
          <p className="font-serif text-base sm:text-xl text-[#EBDEC7] font-normal tracking-wide mb-6 sm:mb-8 drop-shadow-sm">
            {currentSlide.eyebrow}
          </p>

          {/* Single Centered CTA (Sheet Society style in Loomhouse palette) */}
          <div className="flex items-center justify-center pt-1">
            <button
              type="button"
              onClick={() => handlePrimaryClick(currentSlide.primaryAction)}
              className="px-8 sm:px-10 py-3.5 sm:py-4 bg-[#EBDEC7] text-[#2C1F16] hover:bg-white text-xs font-grotesque uppercase tracking-[0.2em] font-semibold press-scale inline-flex items-center justify-center space-x-2 shadow-md group text-center rounded-xs"
            >
              <span>{currentSlide.primaryCtaText}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#2C1F16] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 transition-transform duration-150 ease-loom-out" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Indicators (Centered at bottom) */}
      <div 
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-2 pointer-events-auto"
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
