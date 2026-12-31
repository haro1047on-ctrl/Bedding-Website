import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Product, BeddingCategory, BeddingMaterial, BedSize, ColorVariant, FilterState } from '../types';
import { ProductCard } from './ProductCard';
import { ChevronDown, X, SlidersHorizontal, Check, RotateCcw } from 'lucide-react';
import { useAnimatedMount } from '../hooks/useMotion';
import { SHOW_RATINGS } from '../config';

const isLightHex = (hex: string) => {
  const c = hex.replace('#', '');
  if (c.length !== 6) return false;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 165;
};
import {
  DEFAULT_FILTER_STATE,
  AVAILABLE_CATEGORIES,
  AVAILABLE_MATERIALS,
  AVAILABLE_COLORS,
  AVAILABLE_SIZES,
  AVAILABLE_PRICE_RANGES,
  normalizeText,
  productMatchesFilters,
  sortProducts,
  computeFacetCounts,
  getActiveFilterCount,
  parseUrlFilters,
  serializeUrlFilters,
} from '../utils/filterUtils';

interface CatalogViewProps {
  products: Product[];
  initialCategory?: BeddingCategory | 'all';
  onSelectProduct: (product: Product, initialColor?: ColorVariant) => void;
  onQuickView: (product: Product, initialColor?: ColorVariant) => void;
  onNavigateHome: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  products,
  initialCategory = 'all',
  onSelectProduct,
  onQuickView,
  onNavigateHome,
}) => {
  // Initialize filter state from URL if present, otherwise from initialCategory
  const [filters, setFilters] = useState<FilterState>(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      const fromUrl = parseUrlFilters(window.location.search);
      if (getActiveFilterCount(fromUrl) > 0 || fromUrl.sortBy !== 'featured') {
        return fromUrl;
      }
    }
    if (initialCategory && initialCategory !== 'all') {
      return {
        ...DEFAULT_FILTER_STATE,
        categories: [initialCategory],
      };
    }
    return { ...DEFAULT_FILTER_STATE };
  });

  const [activeDropdown, setActiveDropdown] = useState<'category' | 'material' | 'color' | 'size' | 'price' | 'sort' | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { rendered: mobileDrawerRendered, visible: mobileDrawerVisible } = useAnimatedMount(mobileFiltersOpen, 180);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activeDropdown) {
        const trigger = dropdownRef.current?.querySelector<HTMLElement>(
          `[data-testid="filter-dropdown-${activeDropdown}"]`
        );
        setActiveDropdown(null);
        trigger?.focus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [activeDropdown]);

  // Listen to browser Back/Forward navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      if (typeof window !== 'undefined') {
        const urlFilters = parseUrlFilters(window.location.search);
        setFilters(urlFilters);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronize FilterState into browser URL query parameters
  const updateUrl = useCallback((newFilters: FilterState, method: 'push' | 'replace' = 'push') => {
    if (typeof window === 'undefined') return;
    const currentSearch = window.location.search;
    const newSearch = serializeUrlFilters(newFilters, currentSearch);
    if (newSearch !== currentSearch) {
      const hash = (newSearch.includes('#') || !window.location.hash) ? '' : window.location.hash;
      const newUrl = window.location.pathname + newSearch + hash;
      if (method === 'push') {
        window.history.pushState(null, '', newUrl);
      } else {
        window.history.replaceState(null, '', newUrl);
      }
    }
  }, []);

  // Synchronize when parent updates initialCategory (e.g. from Mega-Menu)
  const isFirstMountRef = useRef(true);
  const prevInitialCategoryRef = useRef(initialCategory);

  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      prevInitialCategoryRef.current = initialCategory;
      return;
    }
    if (prevInitialCategoryRef.current !== initialCategory) {
      prevInitialCategoryRef.current = initialCategory;
      if (initialCategory && initialCategory !== 'all') {
        setFilters(prev => {
          const next: FilterState = { ...prev, categories: [initialCategory] };
          updateUrl(next, 'push');
          return next;
        });
      } else if (initialCategory === 'all') {
        setFilters(prev => {
          const next: FilterState = { ...prev, categories: [] };
          updateUrl(next, 'push');
          return next;
        });
      }
    }
  }, [initialCategory, updateUrl]);

  // Central filter update helper
  const updateFilters = useCallback((updater: (prev: FilterState) => FilterState, method: 'push' | 'replace' = 'push') => {
    setFilters(prev => {
      const next = updater(prev);
      updateUrl(next, method);
      return next;
    });
  }, [updateUrl]);

  // Facet toggle helpers
  const toggleCategory = (cat: BeddingCategory) => {
    updateFilters(prev => {
      const exists = prev.categories.some(c => normalizeText(c) === normalizeText(cat));
      const nextCats = exists
        ? prev.categories.filter(c => normalizeText(c) !== normalizeText(cat))
        : [...prev.categories, cat];
      return { ...prev, categories: nextCats };
    });
  };

  const toggleMaterial = (mat: BeddingMaterial) => {
    updateFilters(prev => {
      const exists = prev.materials.some(m => normalizeText(m) === normalizeText(mat));
      const nextMats = exists
        ? prev.materials.filter(m => normalizeText(m) !== normalizeText(mat))
        : [...prev.materials, mat];
      return { ...prev, materials: nextMats };
    });
  };

  const toggleColor = (colLabel: string) => {
    updateFilters(prev => {
      const exists = prev.colors.some(c => normalizeText(c) === normalizeText(colLabel));
      const nextColors = exists
        ? prev.colors.filter(c => normalizeText(c) !== normalizeText(colLabel))
        : [...prev.colors, colLabel];
      return { ...prev, colors: nextColors };
    });
  };

  const toggleSize = (sz: BedSize) => {
    updateFilters(prev => {
      const exists = prev.sizes.some(s => normalizeText(s) === normalizeText(sz));
      const nextSizes = exists
        ? prev.sizes.filter(s => normalizeText(s) !== normalizeText(sz))
        : [...prev.sizes, sz];
      return { ...prev, sizes: nextSizes };
    });
  };

  const togglePriceRange = (range: string) => {
    updateFilters(prev => {
      const exists = prev.priceRanges.includes(range);
      return {
        ...prev,
        priceRanges: exists
          ? prev.priceRanges.filter(r => r !== range)
          : [...prev.priceRanges, range],
      };
    });
  };

  const removeFilter = (type: 'category' | 'material' | 'color' | 'size' | 'price', value: string) => {
    updateFilters(prev => {
      switch (type) {
        case 'category':
          return { ...prev, categories: prev.categories.filter(c => normalizeText(c) !== normalizeText(value)) };
        case 'material':
          return { ...prev, materials: prev.materials.filter(m => normalizeText(m) !== normalizeText(value)) };
        case 'color':
          return { ...prev, colors: prev.colors.filter(c => normalizeText(c) !== normalizeText(value)) };
        case 'size':
          return { ...prev, sizes: prev.sizes.filter(s => normalizeText(s) !== normalizeText(value)) };
        case 'price':
          return { ...prev, priceRanges: prev.priceRanges.filter(r => r !== value) };
      }
    });
  };

  const clearAllFilters = () => {
    updateFilters(prev => ({
      ...DEFAULT_FILTER_STATE,
      sortBy: prev.sortBy,
    }));
    setActiveDropdown(null);
  };

  const handleSortChange = (newSort: FilterState['sortBy']) => {
    updateFilters(prev => ({ ...prev, sortBy: newSort }), 'push');
  };

  // Filter & Sort evaluation
  const filteredProducts = useMemo(() => {
    const matched = products.filter(p => productMatchesFilters(p, filters));
    return sortProducts(matched, filters.sortBy);
  }, [products, filters]);

  // Dynamic facet counts calculated via disjunctive faceting
  const facetCounts = useMemo(() => {
    return computeFacetCounts(products, filters);
  }, [products, filters]);

  const activeFiltersCount = useMemo(() => {
    return getActiveFilterCount(filters);
  }, [filters]);

  // Dynamic Category Title and Description
  const getCategoryTitle = () => {
    if (filters.categories.length === 0) return 'Bedding';
    if (filters.categories.length === 1) return filters.categories[0];
    if (filters.categories.length === 2) return `${filters.categories[0]} & ${filters.categories[1]}`;
    return `Bedding (${filters.categories.length} Categories)`;
  };

  const getCategoryDescription = () => {
    if (filters.categories.length === 1) {
      switch (filters.categories[0]) {
        case 'Quilt Covers':
          return 'Elevate your sleep space with our signature French flax linen, plush ribbed corduroy, and crisp organic cotton quilt covers with hidden invisible zipper closures.';
        case 'Fitted Sheets':
          return 'Featuring our signature 55cm extra-deep wall and 3cm thick ribbed elastic that stays snug and anchored to even the deepest mattresses.';
        case 'Flat Sheets':
          return 'Crafted with a generous 20cm folded double-layer top hem for effortless styling and luxurious layering.';
        case 'Pillowcases':
          return 'Finished with our deep 22cm envelope closure to ensure your pillow stays tucked discreetly inside all night.';
        case 'Bed Sheets & Sets':
          return 'Complete coordinated bedtime suites comprising fitted sheet, flat sheet, and matching pillowcase sets.';
        case 'Blankets & Bed Covers':
          return 'Lightweight waffle blankets and quilted textured bed covers for year-round warmth and visual depth.';
        case 'Quilts & Pillows':
          return 'Naturally breathable, temperature-regulating quilts and pillows filled with Australian wool, plant-based corn fibre, and recycled down.';
        case 'Protectors & Toppers':
          return 'Protect and extend your mattress and pillows with quilted cotton, waterproof shields, and thermo-regulating Cool Mode layers.';
        case 'Cushions':
          return 'Tactile bouclé, cotton corduroy, and plush velvet accent cushions to elevate and finish your bedroom sanctuary.';
        case 'Bath & Towels':
          return '600 GSM combed cotton bath sheets, hand towels, and bath mats with plush absorption and enduring softness.';
        case 'Sleepwear':
          return 'Ultra-soft Cloudknit jersey and double-brushed flannelette loungewear tailored for restorative sleep.';
        case 'Wellness':
          return 'Magnesium soaks, calming sleep mists, natural wax candles, and mulberry silk pillowcases for intentional bedtime rituals.';
        case 'Kids & Baby':
          return 'Cot fitted sheets, bassinet bedding, and organic swaddles crafted for gentle skin and sweet dreams.';
      }
    }
    return 'Explore our complete range of bed linen, quilt covers, sheets, and pillowcases. Thoughtfully designed in 100% natural fibres with cohesive palettes and lived-in softness.';
  };

  return (
    <div className="w-full bg-[#EBDEC7] min-h-dvh pb-24 pt-28 sm:pt-32 font-grotesque text-[#2C1F16]">
      
      {/* Editorial Title Banner */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-4 pb-6">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs font-grotesque text-[#2C1F16]/75 mb-3" aria-label="Breadcrumb">
          <button onClick={onNavigateHome} className="hover:text-[#2C1F16] transition-colors">
            Home
          </button>
          <span>/</span>
          <span className="text-[#2C1F16]/70">Bedding</span>
          {filters.categories.length > 0 && (
            <>
              <span>/</span>
              <span className="text-[#2C1F16] font-medium">{getCategoryTitle()}</span>
            </>
          )}
        </nav>

        {/* Title and Short Narrative */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#C8BAAF]">
          <div>
            <h1 className="font-awesome text-4xl sm:text-5xl lg:text-6xl text-[#2C1F16] font-normal tracking-normal text-balance">
              {getCategoryTitle()}
            </h1>
            <p className="text-xs sm:text-sm text-[#2C1F16]/75 font-grotesque mt-2.5 max-w-2xl leading-relaxed text-pretty">
              {getCategoryDescription()}
            </p>
          </div>

          <div data-testid="product-count-badge" aria-live="polite" className="text-xs font-grotesque text-[#2C1F16]/75 whitespace-nowrap self-start md:self-end">
            Showing <strong className="text-[#2C1F16] font-medium">{filteredProducts.length}</strong> products
          </div>
        </div>

        {/* Loomhouse Horizontal Category Pill Strip */}
        <div className="py-4 flex items-center space-x-2 overflow-x-auto no-scrollbar border-b border-[#C8BAAF]">
          <button
            type="button"
            data-testid="pill-category-all"
            onClick={() => updateFilters(prev => ({ ...prev, categories: [] }))}
            className={`px-4 py-2 rounded-xs text-xs font-medium tracking-wide whitespace-nowrap press-scale ${
              filters.categories.length === 0
                ? 'bg-[#2C1F16] text-[#EBDEC7] shadow-sm'
                : 'bg-white border border-[#C8BAAF] text-[#2C1F16] hover:border-[#2C1F16]'
            }`}
          >
            All Bedding
          </button>
          {AVAILABLE_CATEGORIES.map((cat) => {
            const isActive = filters.categories.some(c => normalizeText(c) === normalizeText(cat.value));
            const count = facetCounts.categories[cat.value] || 0;
            if (count === 0 && !isActive) return null;
            return (
              <button
                key={cat.label}
                type="button"
                data-testid={`pill-category-${cat.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                onClick={() => toggleCategory(cat.value)}
                className={`px-4 py-2 rounded-xs text-xs font-medium tracking-wide whitespace-nowrap press-scale flex items-center space-x-1.5 ${
                  isActive
                    ? 'bg-[#2C1F16] text-[#EBDEC7] shadow-sm'
                    : 'bg-white border border-[#C8BAAF] text-[#2C1F16] hover:border-[#2C1F16]'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] ${isActive ? 'text-[#EBDEC7]/80' : 'text-[#2C1F16]/75'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Loomhouse Horizontal Filter Dropdown Toolbar */}
        <div ref={dropdownRef} className="relative py-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#C8BAAF]">
          
          {/* Desktop Filter Dropdown Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            
            {/* Category Dropdown */}
            <div className="relative">
              <button
                type="button"
                data-testid="filter-dropdown-category"
                aria-expanded={activeDropdown === 'category'}
                aria-haspopup="true"
                onClick={() => setActiveDropdown(activeDropdown === 'category' ? null : 'category')}
                className={`px-3.5 py-2 border rounded-xs text-xs font-medium flex items-center space-x-2 press-scale ${
                  filters.categories.length > 0
                    ? 'border-[#2C1F16] bg-[#2C1F16] text-[#EBDEC7]'
                    : activeDropdown === 'category'
                    ? 'border-[#2C1F16] bg-white text-[#2C1F16]'
                    : 'border-[#C8BAAF] bg-white text-[#2C1F16] hover:border-[#2C1F16]'
                }`}
              >
                <span>Category {filters.categories.length > 0 ? `(${filters.categories.length})` : ''}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'category' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'category' && (
                <div data-testid="dropdown-menu-category" className="absolute top-full left-0 mt-1.5 w-72 bg-white border border-[#C8BAAF] shadow-elevated p-3.5 z-30 rounded-xs origin-top-left animate-fadeIn max-h-96 overflow-y-auto">
                  <div className="flex items-center justify-between mb-2.5 px-1 border-b border-sand-border/40 pb-2">
                    <span className="text-[11px] font-semibold text-[#2C1F16]/75 uppercase tracking-wider">
                      Categories
                    </span>
                    {filters.categories.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateFilters(prev => ({ ...prev, categories: [] }))}
                        className="text-[10px] text-terracotta underline hover:opacity-80"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="space-y-1">
                    {AVAILABLE_CATEGORIES.map((cat) => {
                      const isSelected = filters.categories.some(c => normalizeText(c) === normalizeText(cat.value));
                      const count = facetCounts.categories[cat.value] || 0;
                      return (
                        <button
                          key={cat.value}
                          type="button"
                          data-testid={`option-category-${cat.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          aria-pressed={isSelected}
                          onClick={() => toggleCategory(cat.value)}
                          className={`w-full text-left px-2.5 py-1.5 text-xs rounded hover:bg-[#EBDEC7]/45 flex items-center justify-between transition-colors ${
                            isSelected ? 'font-semibold text-[#2C1F16] bg-[#EBDEC7]/65' : 'text-[#2C1F16]/85'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <div className={`w-3.5 h-3.5 border rounded flex items-center justify-center ${isSelected ? 'bg-umber border-umber text-white' : 'border-sand-border'}`}>
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </div>
                            <span>{cat.label}</span>
                          </div>
                          <span className="text-[10px] text-soft-graphite/75 tabular-nums">({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Fabric Dropdown */}
            <div className="relative">
              <button
                type="button"
                data-testid="filter-dropdown-material"
                aria-expanded={activeDropdown === 'material'}
                aria-haspopup="true"
                onClick={() => setActiveDropdown(activeDropdown === 'material' ? null : 'material')}
                className={`px-3.5 py-2 border rounded-xs text-xs font-medium flex items-center space-x-2 press-scale ${
                  filters.materials.length > 0
                    ? 'border-[#2C1F16] bg-[#2C1F16] text-[#EBDEC7]'
                    : activeDropdown === 'material'
                    ? 'border-[#2C1F16] bg-white text-[#2C1F16]'
                    : 'border-[#C8BAAF] bg-white text-[#2C1F16] hover:border-[#2C1F16]'
                }`}
              >
                <span>Fabric {filters.materials.length > 0 ? `(${filters.materials.length})` : ''}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'material' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'material' && (
                <div data-testid="dropdown-menu-material" className="absolute top-full left-0 mt-1.5 w-72 bg-white border border-[#C8BAAF] shadow-elevated p-3.5 z-30 rounded-xs origin-top-left animate-fadeIn max-h-96 overflow-y-auto">
                  <div className="flex items-center justify-between mb-2.5 px-1 border-b border-sand-border/40 pb-2">
                    <span className="text-[11px] font-semibold text-[#2C1F16]/75 uppercase tracking-wider">
                      Select Fabric
                    </span>
                    {filters.materials.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateFilters(prev => ({ ...prev, materials: [] }))}
                        className="text-[10px] text-terracotta underline hover:opacity-80"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="space-y-1">
                    {AVAILABLE_MATERIALS.map((mat) => {
                      const isSelected = filters.materials.some(m => normalizeText(m) === normalizeText(mat.value));
                      const count = facetCounts.materials[mat.value] || 0;
                      return (
                        <button
                          key={mat.value}
                          type="button"
                          data-testid={`option-material-${mat.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          aria-pressed={isSelected}
                          onClick={() => toggleMaterial(mat.value)}
                          className={`w-full text-left px-2.5 py-1.5 text-xs rounded hover:bg-[#EBDEC7]/45 flex items-center justify-between transition-colors ${
                            isSelected ? 'font-semibold text-[#2C1F16] bg-[#EBDEC7]/65' : 'text-[#2C1F16]/85'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <div className={`w-3.5 h-3.5 border rounded flex items-center justify-center ${isSelected ? 'bg-umber border-umber text-white' : 'border-sand-border'}`}>
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </div>
                            <span className="truncate">{mat.label}</span>
                          </div>
                          <span className="text-[10px] text-soft-graphite/75 tabular-nums">({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Colour Dropdown */}
            <div className="relative">
              <button
                type="button"
                data-testid="filter-dropdown-color"
                aria-expanded={activeDropdown === 'color'}
                aria-haspopup="true"
                onClick={() => setActiveDropdown(activeDropdown === 'color' ? null : 'color')}
                className={`px-3.5 py-2 border rounded-xs text-xs font-medium flex items-center space-x-2 press-scale ${
                  filters.colors.length > 0
                    ? 'border-[#2C1F16] bg-[#2C1F16] text-[#EBDEC7]'
                    : activeDropdown === 'color'
                    ? 'border-[#2C1F16] bg-white text-[#2C1F16]'
                    : 'border-[#C8BAAF] bg-white text-[#2C1F16] hover:border-[#2C1F16]'
                }`}
              >
                <span>Colour {filters.colors.length > 0 ? `(${filters.colors.length})` : ''}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'color' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'color' && (
                <div data-testid="dropdown-menu-color" className="absolute top-full left-0 mt-1.5 w-80 bg-white border border-[#C8BAAF] shadow-elevated p-3.5 z-30 rounded-xs origin-top-left animate-fadeIn max-h-96 overflow-y-auto">
                  <div className="flex items-center justify-between mb-2.5 px-1 border-b border-sand-border/40 pb-2">
                    <span className="text-[11px] font-semibold text-[#2C1F16]/75 uppercase tracking-wider">
                      Palette Swatches
                    </span>
                    {filters.colors.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateFilters(prev => ({ ...prev, colors: [] }))}
                        className="text-[10px] text-terracotta underline hover:opacity-80"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {AVAILABLE_COLORS.map((c) => {
                      const isSelected = filters.colors.some(col => normalizeText(col) === normalizeText(c.label));
                      const count = facetCounts.colors[c.label] || 0;
                      return (
                        <button
                          key={c.label}
                          type="button"
                          data-testid={`option-color-${c.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          aria-pressed={isSelected}
                          onClick={() => toggleColor(c.label)}
                          className={`text-left px-2 py-1.5 text-xs rounded hover:bg-[#EBDEC7]/45 flex items-center justify-between transition-colors ${
                            isSelected ? 'font-semibold bg-[#EBDEC7] text-[#2C1F16]' : 'text-[#2C1F16]/80'
                          }`}
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <span
                              className="w-4 h-4 rounded-[2px] border border-[#2C1F16]/25 flex-shrink-0 relative flex items-center justify-center"
                              style={{ backgroundColor: c.hex }}
                            >
                              {isSelected && <Check className={`w-2.5 h-2.5 stroke-[3] ${isLightHex(c.hex) ? 'text-[#2C1F16]' : 'text-white'}`} />}
                            </span>
                            <span className="truncate">{c.label}</span>
                          </div>
                          <span className="text-[10px] text-soft-graphite/75 tabular-nums ml-1">({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Size Dropdown */}
            <div className="relative">
              <button
                type="button"
                data-testid="filter-dropdown-size"
                aria-expanded={activeDropdown === 'size'}
                aria-haspopup="true"
                onClick={() => setActiveDropdown(activeDropdown === 'size' ? null : 'size')}
                className={`px-3.5 py-2 border rounded-xs text-xs font-medium flex items-center space-x-2 press-scale ${
                  filters.sizes.length > 0
                    ? 'border-[#2C1F16] bg-[#2C1F16] text-[#EBDEC7]'
                    : activeDropdown === 'size'
                    ? 'border-[#2C1F16] bg-white text-[#2C1F16]'
                    : 'border-[#C8BAAF] bg-white text-[#2C1F16] hover:border-[#2C1F16]'
                }`}
              >
                <span>Size {filters.sizes.length > 0 ? `(${filters.sizes.length})` : ''}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'size' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'size' && (
                <div data-testid="dropdown-menu-size" className="absolute top-full left-0 mt-1.5 w-64 bg-white border border-[#C8BAAF] shadow-elevated p-3.5 z-30 rounded-xs origin-top-left animate-fadeIn">
                  <div className="flex items-center justify-between mb-2.5 px-1 border-b border-sand-border/40 pb-2">
                    <span className="text-[11px] font-semibold text-[#2C1F16]/75 uppercase tracking-wider">
                      Available Sizes
                    </span>
                    {filters.sizes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateFilters(prev => ({ ...prev, sizes: [] }))}
                        className="text-[10px] text-terracotta underline hover:opacity-80"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="space-y-1">
                    {AVAILABLE_SIZES.map((s) => {
                      const isSelected = filters.sizes.some(sz => normalizeText(sz) === normalizeText(s.value));
                      const count = facetCounts.sizes[s.value] || 0;
                      return (
                        <button
                          key={s.value}
                          type="button"
                          data-testid={`option-size-${s.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          aria-pressed={isSelected}
                          onClick={() => toggleSize(s.value)}
                          className={`w-full text-left px-2.5 py-1.5 text-xs rounded hover:bg-[#EBDEC7]/45 flex items-center justify-between transition-colors ${
                            isSelected ? 'font-semibold text-[#2C1F16] bg-[#EBDEC7]/65' : 'text-[#2C1F16]/85'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <div className={`w-3.5 h-3.5 border rounded flex items-center justify-center ${isSelected ? 'bg-umber border-umber text-white' : 'border-sand-border'}`}>
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </div>
                            <span>{s.label}</span>
                          </div>
                          <span className="text-[10px] text-soft-graphite/75 tabular-nums">({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Price Dropdown */}
            <div className="relative">
              <button
                type="button"
                data-testid="filter-dropdown-price"
                aria-expanded={activeDropdown === 'price'}
                aria-haspopup="true"
                onClick={() => setActiveDropdown(activeDropdown === 'price' ? null : 'price')}
                className={`px-3.5 py-2 border rounded-xs text-xs font-medium flex items-center space-x-2 press-scale ${
                  filters.priceRanges.length > 0
                    ? 'border-[#2C1F16] bg-[#2C1F16] text-[#EBDEC7]'
                    : activeDropdown === 'price'
                    ? 'border-[#2C1F16] bg-white text-[#2C1F16]'
                    : 'border-[#C8BAAF] bg-white text-[#2C1F16] hover:border-[#2C1F16]'
                }`}
              >
                <span>Price {filters.priceRanges.length > 0 ? `(${filters.priceRanges.length})` : ''}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'price' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'price' && (
                <div data-testid="dropdown-menu-price" className="absolute top-full left-0 mt-1.5 w-64 bg-white border border-[#C8BAAF] shadow-elevated p-3.5 z-30 rounded-xs origin-top-left animate-fadeIn">
                  <div className="flex items-center justify-between mb-2.5 px-1 border-b border-sand-border/40 pb-2">
                    <span className="text-[11px] font-semibold text-[#2C1F16]/75 uppercase tracking-wider">Price (PKR)</span>
                    {filters.priceRanges.length > 0 && (
                      <button type="button" onClick={() => updateFilters(prev => ({ ...prev, priceRanges: [] }))} className="text-[10px] text-terracotta underline hover:opacity-80">Reset</button>
                    )}
                  </div>
                  <div className="space-y-1">
                    {AVAILABLE_PRICE_RANGES.map((r) => {
                      const isSelected = filters.priceRanges.includes(r.value);
                      const count = facetCounts.priceRanges[r.value] || 0;
                      return (
                        <button
                          key={r.value}
                          type="button"
                          data-testid={`option-price-${r.value}`}
                          aria-pressed={isSelected}
                          onClick={() => togglePriceRange(r.value)}
                          className={`w-full text-left px-2.5 py-1.5 text-xs rounded hover:bg-[#EBDEC7]/45 flex items-center justify-between transition-colors ${isSelected ? 'font-semibold text-[#2C1F16] bg-[#EBDEC7]/65' : 'text-[#2C1F16]/85'}`}
                        >
                          <div className="flex items-center space-x-2">
                            <div className={`w-3.5 h-3.5 border rounded flex items-center justify-center ${isSelected ? 'bg-umber border-umber text-white' : 'border-sand-border'}`}>
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </div>
                            <span>{r.label}</span>
                          </div>
                          <span className="text-[10px] text-soft-graphite/75 tabular-nums">({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Clear All Filters Button if any active */}
            {activeFiltersCount > 0 && (
              <button
                type="button"
                data-testid="clear-filters-toolbar"
                onClick={clearAllFilters}
                className="text-xs text-[#2C1F16]/75 underline hover:text-[#2C1F16] flex items-center space-x-1 pl-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear ({activeFiltersCount})</span>
              </button>
            )}

          </div>

          {/* Mobile Filter Button */}
          <button
            type="button"
            data-testid="mobile-filter-open"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden px-4 py-2 bg-white border border-[#C8BAAF] text-xs font-medium text-[#2C1F16] flex items-center space-x-2 rounded-xs press-scale cursor-pointer hover:border-[#2C1F16] transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}</span>
          </button>

          {/* Sort By Dropdown (Right Side) */}
          <div className="flex items-center space-x-2 text-xs font-grotesque">
            <label htmlFor="catalog-sort" className="text-[#2C1F16]/75">Sort:</label>
            <select
              id="catalog-sort"
              data-testid="sort-select"
              value={filters.sortBy}
              onChange={(e) => handleSortChange(e.target.value as any)}
              className="bg-white border border-[#C8BAAF] text-xs text-[#2C1F16] py-2 px-3 rounded-xs focus:border-[#2C1F16] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High (PKR)</option>
              <option value="price-high">Price: High to Low (PKR)</option>
              {SHOW_RATINGS && <option value="rating">Highest Rated</option>}
            </select>
          </div>

        </div>

        {/* DELIVERABLE: Active Filter Chips Row */}
        {activeFiltersCount > 0 && (
          <div data-testid="active-filter-chips" className="py-3 flex flex-wrap items-center gap-2 border-b border-[#C8BAAF] animate-fadeIn">
            <span className="text-[11px] uppercase tracking-wider text-[#2C1F16]/75 font-semibold mr-1">
              Active:
            </span>
            {filters.categories.map(cat => (
              <button
                key={`chip-cat-${cat}`}
                type="button"
                data-testid={`active-chip-category-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                onClick={() => removeFilter('category', cat)}
                className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white border border-sand-border text-xs rounded-xs text-umber hover:border-umber hover:bg-oat/20 transition-colors duration-150 cursor-pointer shadow-2xs"
              >
                <span>{cat}</span>
                <X className="w-3 h-3 text-[#2C1F16]/75 hover:text-[#2C1F16]" />
              </button>
            ))}
            {filters.materials.map(mat => (
              <button
                key={`chip-mat-${mat}`}
                type="button"
                data-testid={`active-chip-material-${mat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                onClick={() => removeFilter('material', mat)}
                className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white border border-sand-border text-xs rounded-xs text-umber hover:border-umber hover:bg-oat/20 transition-colors duration-150 cursor-pointer shadow-2xs"
              >
                <span>Fabric: {mat}</span>
                <X className="w-3 h-3 text-[#2C1F16]/75 hover:text-[#2C1F16]" />
              </button>
            ))}
            {filters.colors.map(col => (
              <button
                key={`chip-col-${col}`}
                type="button"
                data-testid={`active-chip-color-${col.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                onClick={() => removeFilter('color', col)}
                className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white border border-sand-border text-xs rounded-xs text-umber hover:border-umber hover:bg-oat/20 transition-colors duration-150 cursor-pointer shadow-2xs"
              >
                <span>Colour: {col}</span>
                <X className="w-3 h-3 text-[#2C1F16]/75 hover:text-[#2C1F16]" />
              </button>
            ))}
            {filters.sizes.map(sz => (
              <button
                key={`chip-sz-${sz}`}
                type="button"
                data-testid={`active-chip-size-${sz.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                onClick={() => removeFilter('size', sz)}
                className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white border border-sand-border text-xs rounded-xs text-umber hover:border-umber hover:bg-oat/20 transition-colors duration-150 cursor-pointer shadow-2xs"
              >
                <span>Size: {sz}</span>
                <X className="w-3 h-3 text-[#2C1F16]/75 hover:text-[#2C1F16]" />
              </button>
            ))}
            {filters.priceRanges.map(range => {
              const label = AVAILABLE_PRICE_RANGES.find(r => r.value === range)?.label || range;
              return (
                <button
                  key={`chip-price-${range}`}
                  type="button"
                  data-testid={`active-chip-price-${range}`}
                  onClick={() => removeFilter('price', range)}
                  className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white border border-sand-border text-xs rounded-xs text-umber hover:border-umber hover:bg-oat/20 transition-colors duration-150 cursor-pointer shadow-2xs"
                >
                  <span>Price: {label}</span>
                  <X className="w-3 h-3 text-[#2C1F16]/75 hover:text-[#2C1F16]" />
                </button>
              );
            })}
            <button
              type="button"
              data-testid="clear-all-filters"
              onClick={clearAllFilters}
              className="text-xs text-[#2C1F16]/75 hover:text-[#2C1F16] underline ml-2 py-1 cursor-pointer transition-colors"
            >
              Clear All
            </button>
          </div>
        )}

      </div>

      {/* Main Full-Width 4-Column Responsive Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-6">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 bg-white border border-[#C8BAAF] p-8 space-y-3 rounded-xs shadow-2xs">
            <h3 className="font-awesome text-3xl text-[#2C1F16] font-normal">
              No products found
            </h3>
            <p className="text-xs text-[#2C1F16]/70 font-grotesque max-w-sm mx-auto leading-relaxed">
              We couldn't find any bedding items matching your current filters. Try removing some filters or resetting to view all products.
            </p>
            <button
              type="button"
              data-testid="empty-reset-filters"
              onClick={clearAllFilters}
              className="mt-3 px-6 py-2.5 bg-[#2C1F16] text-[#EBDEC7] text-xs font-grotesque uppercase tracking-widest hover:bg-[#2C1F16]/90 rounded-xs press-scale cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>

      {/* Mobile Filters Drawer */}
      {mobileDrawerRendered && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className={`fixed inset-0 bg-[#2C1F16]/50 backdrop-blur-sm transition-opacity duration-200 ease-loom-out ${
              mobileDrawerVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div
            data-testid="mobile-filter-drawer"
            className={`fixed inset-y-0 right-0 w-full max-w-xs bg-[#EBDEC7] border-l border-[#C8BAAF] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto z-10 transition-transform duration-[220ms] ease-loom-drawer ${
              mobileDrawerVisible ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#C8BAAF]">
                <span className="font-awesome text-2xl text-[#2C1F16] font-normal">Filters</span>
                <button 
                  type="button"
                  data-testid="mobile-filter-close"
                  onClick={() => setMobileFiltersOpen(false)} 
                  className="p-1 text-[#2C1F16] hover:opacity-70 transition-opacity"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Filter Options */}
              <div className="mt-5 space-y-6 text-xs font-grotesque">
                
                {/* Categories */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-semibold text-[#2C1F16] uppercase tracking-wider block">
                      Category
                    </span>
                    {filters.categories.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateFilters(prev => ({ ...prev, categories: [] }))}
                        className="text-[10px] text-terracotta underline"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                    {AVAILABLE_CATEGORIES.map((c) => {
                      const isSelected = filters.categories.some(cat => normalizeText(cat) === normalizeText(c.value));
                      const count = facetCounts.categories[c.value] || 0;
                      return (
                        <button
                          key={c.value}
                          type="button"
                          data-testid={`mobile-option-category-${c.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          onClick={() => toggleCategory(c.value)}
                          className={`w-full text-left py-2 px-2.5 rounded flex items-center justify-between transition-colors ${
                            isSelected ? 'bg-[#2C1F16] text-[#EBDEC7] font-medium' : 'text-[#2C1F16]/80 hover:bg-white'
                          }`}
                        >
                          <span>{c.label}</span>
                          <span className={`text-[10px] tabular-nums ${isSelected ? 'text-[#EBDEC7]/80' : 'text-[#2C1F16]/75'}`}>
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fabric & Material */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-semibold text-[#2C1F16] uppercase tracking-wider block">
                      Fabric &amp; Material
                    </span>
                    {filters.materials.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateFilters(prev => ({ ...prev, materials: [] }))}
                        className="text-[10px] text-terracotta underline"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                    {AVAILABLE_MATERIALS.map((m) => {
                      const isSelected = filters.materials.some(mat => normalizeText(mat) === normalizeText(m.value));
                      const count = facetCounts.materials[m.value] || 0;
                      return (
                        <button
                          key={m.value}
                          type="button"
                          onClick={() => toggleMaterial(m.value)}
                          className={`w-full text-left py-2 px-2.5 rounded flex items-center justify-between transition-colors ${
                            isSelected ? 'bg-[#2C1F16] text-[#EBDEC7] font-medium' : 'text-[#2C1F16]/80 hover:bg-white'
                          }`}
                        >
                          <span className="truncate">{m.label}</span>
                          <span className={`text-[10px] tabular-nums ${isSelected ? 'text-[#EBDEC7]/80' : 'text-[#2C1F16]/75'}`}>
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Colour */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-semibold text-[#2C1F16] uppercase tracking-wider block">
                      Colour Palette
                    </span>
                    {filters.colors.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateFilters(prev => ({ ...prev, colors: [] }))}
                        className="text-[10px] text-terracotta underline"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-1">
                    {AVAILABLE_COLORS.map((c) => {
                      const isSelected = filters.colors.some(col => normalizeText(col) === normalizeText(c.label));
                      const count = facetCounts.colors[c.label] || 0;
                      return (
                        <button
                          key={c.label}
                          type="button"
                          onClick={() => toggleColor(c.label)}
                          className={`text-left py-1.5 px-2 rounded border flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'bg-[#2C1F16] border-[#2C1F16] text-[#EBDEC7]'
                              : 'bg-white border-[#C8BAAF] text-[#2C1F16]/80'
                          }`}
                        >
                          <div className="flex items-center space-x-1.5 truncate">
                            <span
                              className="w-3.5 h-3.5 rounded-[2px] border border-[#2C1F16]/25 flex-shrink-0"
                              style={{ backgroundColor: c.hex }}
                            />
                            <span className="truncate text-[11px]">{c.label}</span>
                          </div>
                          <span className={`text-[9px] tabular-nums ${isSelected ? 'text-[#EBDEC7]/80' : 'text-[#2C1F16]/75'}`}>
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bed Size */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-semibold text-[#2C1F16] uppercase tracking-wider block">
                      Size
                    </span>
                    {filters.sizes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => updateFilters(prev => ({ ...prev, sizes: [] }))}
                        className="text-[10px] text-terracotta underline"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {AVAILABLE_SIZES.map((s) => {
                      const isSelected = filters.sizes.some(sz => normalizeText(sz) === normalizeText(s.value));
                      const count = facetCounts.sizes[s.value] || 0;
                      return (
                        <button
                          key={s.value}
                          type="button"
                          onClick={() => toggleSize(s.value)}
                          className={`py-2 px-2.5 border text-center rounded text-xs flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'bg-[#2C1F16] text-[#EBDEC7] font-medium border-[#2C1F16]'
                              : 'bg-white border-[#C8BAAF] text-[#2C1F16] hover:border-[#2C1F16]'
                          }`}
                        >
                          <span>{s.label}</span>
                          <span className={`text-[10px] tabular-nums ${isSelected ? 'text-[#EBDEC7]/80' : 'text-[#2C1F16]/75'}`}>
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-semibold text-[#2C1F16] uppercase tracking-wider block">Price</span>
                    {filters.priceRanges.length > 0 && (
                      <button type="button" onClick={() => updateFilters(prev => ({ ...prev, priceRanges: [] }))} className="text-[10px] text-terracotta underline">Reset</button>
                    )}
                  </div>
                  <div className="space-y-1">
                    {AVAILABLE_PRICE_RANGES.map((r) => {
                      const isSelected = filters.priceRanges.includes(r.value);
                      const count = facetCounts.priceRanges[r.value] || 0;
                      return (
                        <button
                          key={r.value}
                          type="button"
                          data-testid={`mobile-option-price-${r.value}`}
                          aria-pressed={isSelected}
                          onClick={() => togglePriceRange(r.value)}
                          className={`w-full text-left py-2 px-2.5 rounded flex items-center justify-between transition-colors ${isSelected ? 'bg-[#2C1F16] text-[#EBDEC7] font-medium' : 'text-[#2C1F16]/80 hover:bg-white'}`}
                        >
                          <span>{r.label}</span>
                          <span className={`text-[10px] tabular-nums ${isSelected ? 'text-[#EBDEC7]/80' : 'text-[#2C1F16]/75'}`}>({count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>

            <div className="pt-6 border-t border-[#C8BAAF] flex space-x-2 mt-6">
              <button
                type="button"
                data-testid="mobile-filter-reset"
                onClick={clearAllFilters}
                className="flex-1 py-3 border border-[#C8BAAF] text-xs text-[#2C1F16] font-grotesque uppercase tracking-wider rounded hover:bg-white transition-colors cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                data-testid="mobile-filter-apply"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-3 bg-[#2C1F16] text-[#EBDEC7] text-xs font-grotesque uppercase tracking-wider font-semibold rounded hover:bg-[#2C1F16]/90 transition-colors cursor-pointer"
              >
                View ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
