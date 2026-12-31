import React, { useRef, useState, useEffect } from 'react';
import { BeddingCategory } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CategoryStripProps {
  onSelectCategory: (category: BeddingCategory | 'all') => void;
  activeCategory?: BeddingCategory | 'all';
}

interface CategoryPill {
  label: string;
  value: BeddingCategory | 'all';
  count: number;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({ 
  onSelectCategory,
  activeCategory = 'all' 
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const categoryPills: CategoryPill[] = [
    { label: 'All Bedding', value: 'all', count: 167 },
    { label: 'Quilt Covers', value: 'Quilt Covers', count: 15 },
    { label: 'Fitted Sheets', value: 'Fitted Sheets', count: 8 },
    { label: 'Flat Sheets', value: 'Flat Sheets', count: 8 },
    { label: 'Pillowcases', value: 'Pillowcases', count: 10 },
    { label: 'Bed Sheets & Sets', value: 'Bed Sheets & Sets', count: 18 },
    { label: 'Blankets & Bed Covers', value: 'Blankets & Bed Covers', count: 19 },
    { label: 'Quilts & Pillows', value: 'Quilts & Pillows', count: 12 },
    { label: 'Protectors & Toppers', value: 'Protectors & Toppers', count: 7 },
    { label: 'Cushions', value: 'Cushions', count: 31 },
    { label: 'Bath & Towels', value: 'Bath & Towels', count: 6 },
    { label: 'Sleepwear', value: 'Sleepwear', count: 9 },
    { label: 'Wellness', value: 'Wellness', count: 8 },
    { label: 'Kids & Baby', value: 'Kids & Baby', count: 16 },
  ];

  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    checkScrollability();
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollability, { passive: true });
      window.addEventListener('resize', checkScrollability);
      return () => {
        el.removeEventListener('scroll', checkScrollability);
        window.removeEventListener('resize', checkScrollability);
      };
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -280 : 280;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="category-discovery-section"
      className="w-full bg-white pt-6 pb-2 border-b border-sand-border"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 
          DELIVERABLE B: HORIZONTAL CATEGORY PILL STRIP
          Horizontally arranged pills with active, hover, and focus states,
          smooth horizontal scrolling, and zero page-level horizontal overflow.
        */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[11px] uppercase tracking-[0.2em] text-umber/75 font-grotesque font-semibold">
              Browse by Department
            </span>
            <div className="hidden sm:flex items-center space-x-1.5">
              <button
                type="button"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                aria-label="Scroll categories left"
                className={`p-1.5 rounded-xs border border-sand-border transition-colors ${
                  canScrollLeft 
                    ? 'text-umber bg-chalk hover:bg-oat/40 cursor-pointer' 
                    : 'text-umber/20 bg-porcelain cursor-not-allowed opacity-40'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                aria-label="Scroll categories right"
                className={`p-1.5 rounded-xs border border-sand-border transition-colors ${
                  canScrollRight 
                    ? 'text-umber bg-chalk hover:bg-oat/40 cursor-pointer' 
                    : 'text-umber/20 bg-porcelain cursor-not-allowed opacity-40'
                }`}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="relative">
            {canScrollLeft && (
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
            )}
            
            <div 
              ref={scrollContainerRef}
              className="flex items-center space-x-2 sm:space-x-2.5 overflow-x-auto scrollbar-none py-2 px-1 focus:outline-none"
              tabIndex={0}
              aria-label="Category pill navigation"
            >
              {categoryPills.map((pill) => {
                const isActive = activeCategory === pill.value;
                return (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => onSelectCategory(pill.value)}
                    className={`flex items-center space-x-1.5 px-4 py-2 rounded-xs text-xs font-grotesque tracking-wider uppercase whitespace-nowrap press-scale focus-visible:ring-2 focus-visible:ring-umber focus-visible:outline-none flex-shrink-0 ${
                      isActive
                        ? 'bg-umber text-porcelain border border-umber font-semibold shadow-2xs'
                        : 'bg-chalk text-umber/85 border border-sand-border hover:border-umber hover:bg-porcelain hover:text-umber'
                    }`}
                  >
                    <span>{pill.label}</span>
                    <span className={`text-[10px] tabular-nums ${isActive ? 'text-porcelain/75' : 'text-umber/75'}`}>
                      {pill.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {canScrollRight && (
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
            )}
          </div>
        </div>
      </div>

      {/* Sheet Society–inspired 5-Column Full-Width Category Strip */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-[2px] bg-white">
        {(
          [
            {
              label: 'Fitted Sheets',
              category: 'Fitted Sheets' as BeddingCategory,
              image: '/assets/sheetsociety-catalog/fitted-sheets/fitted-sheet-alex-stripe-01.jpg',
              alt: 'Loomhouse Fitted Sheets',
            },
            {
              label: 'Quilt Covers',
              category: 'Quilt Covers' as BeddingCategory,
              image: '/assets/sheetsociety-catalog/quilt-covers/corduroy-quilt-cover-hunter-green-01.jpg',
              alt: 'Loomhouse Quilt Covers',
            },
            {
              label: 'Bed Sheets & Sets',
              category: 'Bed Sheets & Sets' as BeddingCategory,
              image: '/assets/sheetsociety-catalog/bed-sheets/linen-bedding-warm-white-01.jpg',
              alt: 'Loomhouse Bed Sheets and Sets',
            },
            {
              label: 'Blankets & Covers',
              category: 'Blankets & Bed Covers' as BeddingCategory,
              image: '/assets/sheetsociety-catalog/other-bedding/flannelette-bed-cover-jimmy-stripe-01.jpg',
              alt: 'Loomhouse Blankets and Bed Covers',
            },
            {
              label: 'Pillowcases',
              category: 'Pillowcases' as BeddingCategory,
              image: '/assets/brand/panels/08-sunlit-linen-pillows.jpg',
              alt: 'Loomhouse Pillowcases',
            },
          ]
        ).map((tile) => (
          <div
            key={tile.label}
            className="group relative aspect-[3/4] overflow-hidden bg-[#EBDEC7]"
          >
            <img
              src={tile.image}
              alt={tile.alt}
              className="w-full h-full object-cover image-reveal"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1F16]/45 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-x-3 bottom-4 z-10 flex justify-center">
              <button
                type="button"
                onClick={() => onSelectCategory(tile.category)}
                className="w-full max-w-[210px] py-2.5 px-3 bg-white text-[#2C1F16] hover:bg-[#EBDEC7] text-[10px] sm:text-[11px] font-grotesque uppercase tracking-[0.16em] font-semibold rounded-xs press-scale shadow-sm text-center whitespace-nowrap truncate"
              >
                {tile.label}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
