import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Search, Menu, X, ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { BeddingCategory } from '../types';
import { LoomhouseWordmark, LoomhouseMonogram } from './LoomhouseLogo';
import { useAnimatedMount } from '../hooks/useMotion';
import { PRODUCTS } from '../data/mockData';

const categoryCount = (category: string): string => {
  const n = PRODUCTS.filter((p) => p.category === category).length;
  return n > 0 ? `${n} Designs` : '';
};

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onSelectCategory: (category: BeddingCategory | 'all') => void;
  onOpenBuildBed?: () => void;
  onOpenMaterialGuide: () => void;
  onOpenSizeGuide: () => void;
  onOpenJournal?: () => void;
  onNavigateHome: () => void;
  activeView: string;
}

const ANNOUNCEMENT_MESSAGES = [
  { text: 'Pure French flax linen & organic cotton bedding', cta: 'Shop Bedding', action: 'catalog' as const },
  { text: 'Complimentary express delivery over Rs. 15,000', cta: 'Shop Bedding', action: 'catalog' as const },
  { text: 'Compose every layer around your own bed size', cta: 'Bed Studio', action: 'builder' as const },
];

interface DepartmentItem {
  label: string;
  category: BeddingCategory | 'all';
  count: string;
  desc: string;
  badge?: string;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onSelectCategory,
  onOpenBuildBed,
  onOpenMaterialGuide,
  onOpenSizeGuide,
  onOpenJournal,
  onNavigateHome,
  activeView,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [announcementPaused, setAnnouncementPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { rendered: mobileDrawerRendered, visible: mobileDrawerVisible } = useAnimatedMount(mobileMenuOpen, 180);
  const [mobileSectionOpen, setMobileSectionOpen] = useState<string | null>('bedding-essentials');
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [infoMenuOpen, setInfoMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (announcementPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [announcementPaused]);

  // Outside click & Escape-key dismissal
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setShopMenuOpen(false);
        setInfoMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShopMenuOpen(false);
        setInfoMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleShopMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setShopMenuOpen(true);
    setInfoMenuOpen(false);
  };

  const handleShopMouseLeave = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setShopMenuOpen(false);
    }, 220);
  };

  const isTransparent = activeView === 'home' && !isScrolled && !shopMenuOpen;

  // The 11 Approved Sub-Departments mapped across organized columns
  const beddingEssentials: DepartmentItem[] = [
    { label: 'Quilt Covers', category: 'Quilt Covers', count: categoryCount('Quilt Covers'), desc: 'Linen, corduroy & organic cotton with invisible zippers' },
    { label: 'Fitted Sheets', category: 'Fitted Sheets', count: categoryCount('Fitted Sheets'), desc: '55cm extra-deep wall with thick ribbed elastic' },
    { label: 'Flat Sheets', category: 'Flat Sheets', count: categoryCount('Flat Sheets'), desc: 'Generously tailored drape in French flax & percale' },
    { label: 'Pillowcase Pairs', category: 'Pillowcases', count: categoryCount('Pillowcases'), desc: 'Standard & European tailored envelope pairs' },
    { label: 'Bed Sheets & Sets', category: 'Bed Sheets & Sets', count: categoryCount('Bed Sheets & Sets'), desc: 'Complete coordinated duvet and sheet suites' },
  ];

  const layersAndAccents: DepartmentItem[] = [
    { label: 'Blankets & Bed Covers', category: 'Blankets & Bed Covers', count: categoryCount('Blankets & Bed Covers'), desc: 'Rory washed cotton & flannelette layers' },
    { label: 'Cushions', category: 'Cushions', count: categoryCount('Cushions'), desc: 'Plush bouclé, velvet & ribbed corduroy cushions' },
    { label: 'Quilts & Pillows', category: 'Quilts & Pillows', count: categoryCount('Quilts & Pillows'), desc: 'Australian wool, cloud corn & recycled down' },
    { label: 'Protectors & Toppers', category: 'Protectors & Toppers', count: categoryCount('Protectors & Toppers'), desc: 'Breathable mattress & pillow protection' },
  ];

  const livingAndFamily: DepartmentItem[] = [
    { label: 'Bath & Towels', category: 'Bath & Towels', count: categoryCount('Bath & Towels'), desc: '600 GSM organic cotton bath sheets & robes' },
    { label: 'Sleepwear', category: 'Sleepwear', count: categoryCount('Sleepwear'), desc: 'Cloudknit jersey loungewear & flannelette robes' },
    { label: 'Wellness', category: 'Wellness', count: categoryCount('Wellness'), desc: 'Mulberry silk eye masks & calming sleep mists' },
    { label: 'Kids & Baby', category: 'Kids & Baby', count: categoryCount('Kids & Baby'), desc: 'Cot sheets, toddler quilts & baby swaddles' },
  ];

  const signatureFabrics = [
    { name: 'Eve Linen', desc: '100% French Flax Linen', category: 'Quilt Covers' as BeddingCategory },
    { name: 'Darcy Corduroy', desc: 'Plush Ribbed Cotton', category: 'Quilt Covers' as BeddingCategory },
    { name: 'Eden Cotton', desc: 'Smooth Cotton Percale', category: 'Fitted Sheets' as BeddingCategory },
    { name: 'Jude Organic Cotton', desc: 'Crisp Certified Organic', category: 'Bed Sheets & Sets' as BeddingCategory },
    { name: 'Frankie Flannelette', desc: 'Brushed Cozy Warmth', category: 'Blankets & Bed Covers' as BeddingCategory },
    { name: 'Leo Washed Cotton', desc: 'Soft Lived-In Finish', category: 'Quilt Covers' as BeddingCategory },
  ];

  const handleCategoryClick = (category: BeddingCategory | 'all') => {
    onSelectCategory(category);
    setShopMenuOpen(false);
    setMobileMenuOpen(false);
  };

  const handleScrollToSection = (sectionId: string) => {
    setShopMenuOpen(false);
    setInfoMenuOpen(false);
    setMobileMenuOpen(false);
    if (activeView !== 'home') {
      onNavigateHome();
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      ref={headerRef} 
      className="fixed top-0 left-0 w-full z-40 pointer-events-none"
    >
      
      {/* 
        Announcement Strip: Loomhouse Ticker (#2C1F16 Deep Brown / #EBDEC7 Warm Beige)
      */}
      <div
        className="w-full py-2 px-3 sm:px-6 text-center pointer-events-auto bg-[#2C1F16] text-[#EBDEC7] border-b border-[#C8BAAF]/25 font-grotesque text-xs font-medium"
        onMouseEnter={() => setAnnouncementPaused(true)}
        onMouseLeave={() => setAnnouncementPaused(false)}
        onFocus={() => setAnnouncementPaused(true)}
        onBlur={() => setAnnouncementPaused(false)}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-between text-[10px] sm:text-xs">
          <span className="hidden md:inline font-semibold tracking-[0.2em] uppercase text-[#C8BAAF]">
            Textiles | Home | Living
          </span>
          <div className="mx-auto flex items-center space-x-2 truncate font-medium">
            <span key={announcementIdx} className="truncate animate-fadeIn">
              {ANNOUNCEMENT_MESSAGES[announcementIdx].text}
            </span>
            <span>·</span>
            <button 
              type="button" 
              className="underline decoration-[#C8BAAF] underline-offset-2 cursor-pointer flex-shrink-0 font-semibold hover:text-white" 
              onClick={() =>
                ANNOUNCEMENT_MESSAGES[announcementIdx].action === 'builder' && onOpenBuildBed
                  ? onOpenBuildBed()
                  : handleCategoryClick('all')
              }
            >
              {ANNOUNCEMENT_MESSAGES[announcementIdx].cta}
            </button>
          </div>
          <span className="hidden md:inline w-44" aria-hidden="true" />
        </div>
      </div>

      {/* 
        Main Header Navigation
        Transparent over hero image, transitions to solid porcelain on scroll or mega-menu open.
      */}
      <nav
        className={`w-full transition-[background-color,color,border-color] duration-200 ease-loom-out pointer-events-auto ${
          isTransparent
            ? 'bg-transparent text-chalk border-b border-white/10'
            : 'bg-[#EBDEC7]/95 backdrop-blur-md text-umber border-b border-sand-border shadow-subtle'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-3 pb-3 sm:pb-3.5">
          
          {/* Single-Row Transparent Header: Left Nav / Mobile Menu | Centered Wordmark | Right Search & Bag */}
          <div className="relative flex items-center justify-between gap-4">
            
            {/* Left: Mobile Hamburger Button (mobile) & Desktop Single-Row Nav */}
            <div className="flex items-center w-14 lg:w-auto lg:grow lg:basis-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-1.5 -ml-1 transition-colors lg:hidden ${
                  isTransparent ? 'text-chalk hover:text-white' : 'text-umber hover:text-soft-graphite'
                }`}
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5 stroke-[1.5]" />
              </button>

              <div className="hidden lg:flex items-center gap-4 xl:gap-5 text-[10px] xl:text-[11px] font-grotesque tracking-[0.15em] xl:tracking-[0.2em] uppercase font-medium whitespace-nowrap">
                {/* BEDDING / SHOP with Full Multi-Column Mega-Menu */}
                <div 
                  className="relative"
                  onMouseEnter={handleShopMouseEnter}
                  onMouseLeave={handleShopMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => setShopMenuOpen(prev => !prev)}
                    onFocus={handleShopMouseEnter}
                    aria-expanded={shopMenuOpen}
                    aria-haspopup="true"
                    className={`py-1 inline-flex items-center space-x-1 transition-colors focus-visible:ring-1 focus-visible:ring-umber ${
                      isTransparent ? 'text-chalk/90 hover:text-white' : 'text-umber/90 hover:text-olive-ink'
                    } ${shopMenuOpen ? 'text-olive-ink font-semibold' : ''}`}
                  >
                    <span>Bedding</span>
                    <ChevronDown className={`w-3 h-3 stroke-[1.5] transition-transform duration-200 ease-loom-out ${shopMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Hover bridge helper element (avoids dead pointer zone between button and panel) */}
                  <div className="absolute top-full left-0 w-full h-3 pointer-events-auto" />
                </div>

                {/* BED STUDIO */}
                <button
                  type="button"
                  data-testid="header-bed-studio-link"
                  onClick={() => {
                    setShopMenuOpen(false);
                    setInfoMenuOpen(false);
                    onOpenBuildBed?.();
                  }}
                  className={`py-1 inline-flex items-center transition-colors focus-visible:ring-1 focus-visible:ring-umber ${
                    activeView === 'builder'
                      ? 'text-olive-ink font-semibold'
                      : isTransparent
                      ? 'text-chalk/90 hover:text-white'
                      : 'text-umber/90 hover:text-olive-ink'
                  }`}
                >
                  <span>Bed Studio</span>
                </button>

                {/* FABRICS */}
                <button
                  type="button"
                  onClick={onOpenMaterialGuide}
                  className={`py-1 transition-colors focus-visible:ring-1 focus-visible:ring-umber ${
                    isTransparent ? 'text-chalk/90 hover:text-white' : 'text-umber/90 hover:text-olive-ink'
                  }`}
                >
                  Fabrics
                </button>

                {/* STORY */}
                <button
                  type="button"
                  onClick={() => handleScrollToSection('atelier-manifesto')}
                  className={`py-1 transition-colors focus-visible:ring-1 focus-visible:ring-umber ${
                    isTransparent ? 'text-chalk/90 hover:text-white' : 'text-umber/90 hover:text-olive-ink'
                  }`}
                >
                  Story
                </button>

                {/* CARE & SIZING (INFO DROPDOWN) */}
                <div
                  className="relative"
                  onMouseEnter={() => setInfoMenuOpen(true)}
                  onMouseLeave={() => setInfoMenuOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setInfoMenuOpen(prev => !prev)}
                    aria-expanded={infoMenuOpen}
                    aria-haspopup="true"
                    className={`py-1 inline-flex items-center space-x-1 transition-colors focus-visible:ring-1 focus-visible:ring-umber ${
                      isTransparent ? 'text-chalk/90 hover:text-white' : 'text-umber/90 hover:text-olive-ink'
                    }`}
                  >
                    <span>Care &amp; Sizing</span>
                    <ChevronDown className={`w-3 h-3 stroke-[1.5] transition-transform duration-200 ease-loom-out ${infoMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {infoMenuOpen && (
                    <div 
                      className="absolute top-full left-0 mt-1 w-56 bg-chalk border border-sand-border rounded-xs shadow-elevated p-3 space-y-2 origin-top animate-dropdownEnter z-50 text-left"
                      onMouseEnter={() => setInfoMenuOpen(true)}
                      onMouseLeave={() => setInfoMenuOpen(false)}
                    >
                      <div className="overflow-hidden rounded-xs border border-sand-border bg-porcelain">
                        <img
                          src="/assets/brand/panels/06-embossed-cardstock.jpg"
                          alt="Loomhouse blind-debossed brand cardstock"
                          className="w-full h-14 object-cover"
                        />
                      </div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-umber/75 font-grotesque font-semibold px-1">
                        Loomhouse Craft & Care
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenMaterialGuide();
                          setInfoMenuOpen(false);
                        }}
                        className="w-full text-left text-xs font-sans text-umber hover:text-olive-ink py-1.5 px-2 hover:bg-porcelain rounded-xs block transition-colors"
                      >
                        Our Materials &amp; Weaves
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenSizeGuide();
                          setInfoMenuOpen(false);
                        }}
                        className="w-full text-left text-xs font-sans text-umber hover:text-olive-ink py-1.5 px-2 hover:bg-porcelain rounded-xs block transition-colors"
                      >
                        Mattress &amp; Bed Sizing Guide
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleScrollToSection('bedroom-inspiration-section');
                          setInfoMenuOpen(false);
                        }}
                        className="w-full text-left text-xs font-sans text-umber hover:text-olive-ink py-1.5 px-2 hover:bg-porcelain rounded-xs block transition-colors"
                      >
                        Curated Bedroom Looks
                      </button>
                    </div>
                  )}
                </div>

                {/* JOURNAL */}
                <button
                  type="button"
                  onClick={() => {
                    setShopMenuOpen(false);
                    setInfoMenuOpen(false);
                    if (onOpenJournal) {
                      onOpenJournal();
                    } else {
                      handleScrollToSection('atelier-journal');
                    }
                  }}
                  className={`py-1 transition-colors focus-visible:ring-1 focus-visible:ring-umber ${
                    isTransparent ? 'text-chalk/90 hover:text-white' : 'text-umber/90 hover:text-olive-ink'
                  }`}
                >
                  Journal
                </button>
              </div>
            </div>

            {/* Centered Brand Wordmark -> Monogram Morph on Scroll */}
            <div className="flex-1 lg:flex-none text-center flex justify-center items-center">
              <button
                type="button"
                data-testid="header-logo-button"
                onClick={onNavigateHome}
                className="group inline-flex flex-col items-center focus:outline-none py-1.5 press-scale focus-visible:ring-1 focus-visible:ring-umber"
                aria-label="Loomhouse Homepage"
              >
                {isScrolled && !shopMenuOpen ? (
                  <LoomhouseMonogram className="h-7 w-auto text-[#2C1F16] transition-opacity duration-200" />
                ) : (
                  <LoomhouseWordmark
                    className={`h-6 sm:h-7 w-auto transition-colors ${
                      isTransparent ? 'text-[#EBDEC7] drop-shadow-sm group-hover:text-white' : 'text-[#2C1F16] group-hover:text-[#2C1F16]/80'
                    }`}
                  />
                )}
                <span className="sr-only">Loomhouse</span>
              </button>
            </div>

            {/* Right: Search & Shopping Bag */}
            <div className="flex items-center justify-end space-x-2 sm:space-x-5 w-14 lg:w-auto lg:grow lg:basis-0">
              <button
                type="button"
                onClick={onOpenSearch}
                className={`p-1.5 transition-colors flex items-center space-x-1.5 text-xs font-grotesque tracking-wider uppercase font-medium focus-visible:ring-1 focus-visible:ring-umber ${
                  isTransparent ? 'text-chalk/90 hover:text-white' : 'text-umber/80 hover:text-soft-graphite'
                }`}
                aria-label="Search bedding catalogue"
              >
                <Search className="w-4 h-4 stroke-[1.5]" />
                <span className="hidden sm:inline">Search</span>
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                className={`relative p-1.5 transition-colors flex items-center space-x-1.5 text-xs font-grotesque tracking-wider uppercase font-medium focus-visible:ring-1 focus-visible:ring-umber ${
                  isTransparent ? 'text-chalk/90 hover:text-white' : 'text-umber/90 hover:text-soft-graphite'
                }`}
                aria-label={`Open shopping bag with ${cartCount} items`}
              >
                <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[1.5]" />
                <span className="hidden sm:inline">Bag</span>
                {cartCount > 0 && (
                  <span className={`inline-flex items-center justify-center min-w-[16px] h-[16px] sm:min-w-[18px] sm:h-[18px] px-1 text-[9px] sm:text-[10px] font-grotesque font-bold rounded-full ${
                    isTransparent ? 'bg-chalk text-umber shadow-sm' : 'bg-umber text-porcelain'
                  }`}>
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

          </div>

        </div>

        {/* 
          FULL MULTI-COLUMN MEGA-MENU FLYOUT (DELIVERABLE A)
          Encompasses all 11 approved sub-departments + Signature Fabrics + Editorial Vignette
        */}
        {shopMenuOpen && (
          <div 
            id="desktop-mega-menu-panel"
            className="w-full bg-white border-b border-sand-border shadow-elevated origin-top animate-dropdownEnter z-50 text-left pointer-events-auto"
            onMouseEnter={handleShopMouseEnter}
            onMouseLeave={handleShopMouseLeave}
          >
            {/* Sheet Society–style secondary category quick-tab strip */}
            <div className="w-full bg-[#EBDEC7] border-b border-sand-border/80">
              <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-2 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar text-[11px] font-grotesque tracking-wide text-umber">
                <div className="flex items-center gap-6 whitespace-nowrap">
                  {(
                    [
                      { label: 'Bedding', cat: 'all' },
                      { label: 'Quilt Covers', cat: 'Quilt Covers' },
                      { label: 'Quilts & Pillows', cat: 'Quilts & Pillows' },
                      { label: 'Protectors & Toppers', cat: 'Protectors & Toppers' },
                      { label: 'Blankets & Bed Covers', cat: 'Blankets & Bed Covers' },
                      { label: 'Cushions', cat: 'Cushions' },
                      { label: 'Bath & Towels', cat: 'Bath & Towels' },
                      { label: 'Wellness', cat: 'Wellness' },
                      { label: 'Sleepwear', cat: 'Sleepwear' },
                      { label: 'Kids & Baby', cat: 'Kids & Baby' },
                    ] as const
                  ).map((tab, idx) => (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() => handleCategoryClick(tab.cat as BeddingCategory | 'all')}
                      className={`py-0.5 border-b-2 transition-colors ${
                        idx === 0
                          ? 'border-umber font-semibold text-umber'
                          : 'border-transparent text-umber/80 hover:text-umber hover:border-umber/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-4">
              
              {/* 5-Column Clean Layout */}
              <div className="grid grid-cols-5 gap-8 xl:gap-10">
                
                {/* Column 1: Bedding Essentials (Departments 1-5) */}
                <div>
                  <div className="flex items-center justify-between pb-2.5 mb-3.5 border-b border-sand-border">
                    <h3 className="text-[11px] font-grotesque font-bold text-umber uppercase tracking-[0.2em]">
                      Bedding Essentials
                    </h3>
                  </div>
                  
                  <ul className="space-y-3 font-sans">
                    <li>
                      <button
                        type="button"
                        onClick={() => handleCategoryClick('all')}
                        className="text-xs font-sans font-semibold text-umber hover:text-olive-ink flex items-center justify-between w-full group py-0.5 text-left tracking-wide"
                      >
                        <span className="underline decoration-sand-border underline-offset-4 group-hover:decoration-olive-ink">
                          View Complete Catalogue
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-olive-ink opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    </li>

                    {beddingEssentials.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => handleCategoryClick(item.category)}
                          className="text-xs font-sans text-soft-graphite hover:text-umber flex items-baseline justify-between w-full group py-0.5 text-left transition-colors"
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                          <span className="text-[10px] text-umber/75 tabular-nums group-hover:text-olive-ink transition-colors">{item.count}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Layers, Accents & Comfort (Departments 6-9) */}
                <div>
                  <div className="flex items-center justify-between pb-2.5 mb-3.5 border-b border-sand-border">
                    <h3 className="text-[11px] font-grotesque font-bold text-umber uppercase tracking-[0.2em]">
                      Layers &amp; Comfort
                    </h3>
                  </div>

                  <ul className="space-y-3 font-sans">
                    {layersAndAccents.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => handleCategoryClick(item.category)}
                          className="text-xs font-sans text-soft-graphite hover:text-umber flex items-baseline justify-between w-full group py-0.5 text-left transition-colors"
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                          <span className="text-[10px] text-umber/75 tabular-nums group-hover:text-olive-ink transition-colors">{item.count}</span>
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-sand-border/60">
                    <button
                      type="button"
                      onClick={() => handleScrollToSection('bedroom-inspiration-section')}
                      className="text-[11px] font-grotesque tracking-wider uppercase text-olive-ink hover:text-umber font-semibold inline-flex items-center space-x-1.5"
                    >
                      <span>Explore Lookbook</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Column 3: Living, Bath & Family (Departments 10-11 & Lifestyle) */}
                <div>
                  <div className="flex items-center justify-between pb-2.5 mb-3.5 border-b border-sand-border">
                    <h3 className="text-[11px] font-grotesque font-bold text-umber uppercase tracking-[0.2em]">
                      Living &amp; Family
                    </h3>
                  </div>

                  <ul className="space-y-3 font-sans">
                    {livingAndFamily.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => handleCategoryClick(item.category)}
                          className="text-xs font-sans text-soft-graphite hover:text-umber flex items-baseline justify-between w-full group py-0.5 text-left transition-colors"
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform">{item.label}</span>
                          <span className="text-[10px] text-umber/75 tabular-nums group-hover:text-olive-ink transition-colors">{item.count}</span>
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-sand-border/60">
                    <div className="bg-[#C8BAAF]/25 p-2.5 rounded-sm border border-[#C8BAAF]">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2C1F16] block">Loomhouse Craft</span>
                      <p className="text-[11px] text-[#2C1F16]/80 mt-0.5 leading-snug">
                        Pure natural cotton and flax fibres tailored for everyday living.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column 4: Signature Fabrics */}
                <div>
                  <div className="flex items-center justify-between pb-2.5 mb-3.5 border-b border-sand-border">
                    <h3 className="text-[11px] font-grotesque font-bold text-umber uppercase tracking-[0.2em]">
                      Shop by Fabric
                    </h3>
                  </div>

                  <ul className="space-y-2.5 font-sans">
                    {signatureFabrics.map((fabric) => (
                      <li key={fabric.name}>
                        <button
                          type="button"
                          onClick={() => handleCategoryClick(fabric.category)}
                          className="w-full text-left group py-1"
                        >
                          <span className="text-xs font-medium text-umber group-hover:text-olive-ink block">
                            {fabric.name}
                          </span>
                          <span className="text-[10px] text-soft-graphite/70 block">
                            {fabric.desc}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 5: Curated Editorial Showcase Card */}
                <div className="bg-porcelain border border-sand-border p-4.5 rounded-sm flex flex-col justify-between shadow-xs">
                  <div>
                    <span className="text-[9px] tracking-[0.2em] uppercase font-bold text-umber block">
                      Loomhouse Edit
                    </span>
                    <h4 className="font-serif text-lg text-umber mt-1 font-normal leading-tight">
                      Darcy Corduroy in Russet
                    </h4>
                    <p className="text-xs text-soft-graphite/80 mt-1.5 leading-relaxed">
                      Pre-washed heavyweight cotton corduroy with velvety ribs and hidden zipper closures.
                    </p>
                  </div>

                  <div className="mt-3 overflow-hidden rounded-sm border border-sand-border/80">
                    <img
                      src="/assets/sheetsociety-catalog/quilt-covers/corduroy-quilt-cover-russet-01.jpg"
                      alt="Darcy Corduroy Quilt Cover in Russet"
                      className="w-full h-32 object-cover hover:scale-[1.025] transition-transform duration-500 ease-[var(--ease-out)]"
                      loading="lazy"
              decoding="async"
                    />
                  </div>

                  <div className="mt-3 pt-3 border-t border-sand-border space-y-2">
                    <button
                      type="button"
                      onClick={() => handleCategoryClick('Quilt Covers')}
                      className="w-full py-2 bg-umber text-porcelain text-xs font-grotesque uppercase tracking-wider font-semibold hover:bg-soft-graphite transition-colors flex items-center justify-center space-x-1.5"
                    >
                      <span>Explore Darcy Corduroy</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      data-testid="megamenu-bed-studio-link"
                      onClick={() => {
                        setShopMenuOpen(false);
                        onOpenBuildBed?.();
                      }}
                  className="w-full py-2 bg-porcelain text-umber border border-sand-border rounded-xs text-[11px] font-grotesque uppercase tracking-wider font-medium hover:border-umber press-scale flex items-center justify-center"
                >
                  <span>Open Bed Studio</span>
                </button>
                  </div>
                </div>

              </div>

              {/* Brand Craft & Packaging Strip */}
              <div className="mt-4 pt-3.5 border-t border-sand-border/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-grotesque uppercase tracking-[0.2em] text-umber/70 font-semibold">
                    Brand Craft &amp; Packaging
                  </span>
                  <span className="text-[10px] font-grotesque uppercase tracking-[0.18em] text-umber/75">
                    Textiles · Home · Living
                  </span>
                </div>
                <div className="flex items-stretch gap-3">
                  {[
                    {
                      src: '/assets/brand/panels/02-woven-label-linen.jpg',
                      alt: 'Loomhouse woven textile label on oatmeal linen',
                      title: 'Woven Textile Label',
                    },
                    {
                      src: '/assets/brand/panels/05-twill-ribbon.jpg',
                      alt: 'Loomhouse printed cotton twill ribbon',
                      title: 'Twill Cotton Ribbon',
                    },
                    {
                      src: '/assets/brand/panels/03-hangtag-cord.jpg',
                      alt: 'Loomhouse debossed cardstock hangtag with cord',
                      title: 'Debossed Hangtag',
                    },
                    {
                      src: '/assets/brand/panels/07-gift-boxes.jpg',
                      alt: 'Loomhouse signature beige and espresso gift boxes',
                      title: 'Signature Gift Box',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="group flex-1 flex items-center space-x-2.5 p-1.5 bg-porcelain border border-sand-border hover:border-umber/45 transition-colors rounded-xs"
                    >
                      <div className="w-14 h-10 shrink-0 overflow-hidden rounded-xs border border-sand-border/70 bg-sand-bg">
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="w-full h-full object-cover group-hover:scale-[1.025] transition-transform duration-500 ease-[var(--ease-out)]"
                        />
                      </div>
                      <span className="text-[11px] font-grotesque uppercase tracking-[0.12em] text-umber font-medium leading-snug">
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </nav>

      {/* 
        Responsive Mobile Navigation Drawer
        Fully hierarchical, touch-friendly, zero horizontal overflow
      */}
      {mobileDrawerRendered && (
        <div className="fixed inset-0 z-50 lg:hidden pointer-events-auto">
          {/* Backdrop */}
          <div
            className={`fixed inset-0 bg-umber/50 backdrop-blur-sm transition-opacity duration-200 ease-loom-out ${
              mobileDrawerVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer content */}
          <div
            className={`fixed inset-y-0 left-0 w-full max-w-sm bg-porcelain p-6 shadow-2xl flex flex-col justify-between overflow-y-auto transition-transform duration-[220ms] ease-loom-drawer ${
              mobileDrawerVisible ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div>
              {/* Header inside drawer */}
              <div className="flex items-center justify-between pb-5 border-b border-sand-border">
                <div>
                  <LoomhouseWordmark className="h-6 w-auto text-[#2C1F16]" />
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#2C1F16]/70 mt-1">TEXTILES | HOME | LIVING</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 text-umber hover:text-soft-graphite focus:outline-none"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              {/* Mobile Search Bar */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 bg-chalk border border-sand-border text-xs text-umber/70"
                >
                  <span>Search linen, duvet covers, sizes...</span>
                  <Search className="w-4 h-4 text-umber/50" />
                </button>
              </div>

              {/* Mobile Navigation Sections */}
              <div className="mt-6 space-y-4">
                
                {/* View All Button */}
                <button
                  type="button"
                  onClick={() => handleCategoryClick('all')}
                  className="w-full min-h-[44px] text-left py-2 font-serif text-lg text-umber hover:text-olive-ink flex items-center justify-between border-b border-sand-border"
                >
                  <span>View All Bedding (167)</span>
                  <ArrowRight className="w-4 h-4 text-olive-ink" />
                </button>

                {/* Bed Studio Interactive Builder */}
                <button
                  type="button"
                  data-testid="mobile-bed-studio-link"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBuildBed?.();
                  }}
                  className="w-full min-h-[44px] text-left py-2.5 font-serif text-lg text-umber hover:text-olive-ink flex items-center justify-between border-b border-sand-border bg-oat/20 px-2 rounded-xs"
                >
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">Bed Studio</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-olive-ink" />
                </button>

                {/* Section 1: Bedding Essentials */}
                <div className="border-b border-sand-border pb-3">
                  <button
                    type="button"
                    onClick={() => setMobileSectionOpen(mobileSectionOpen === 'bedding-essentials' ? null : 'bedding-essentials')}
                    className="w-full min-h-[44px] flex items-center justify-between py-2 text-xs font-grotesque font-bold uppercase tracking-wider text-umber"
                  >
                    <span>Bedding Essentials</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileSectionOpen === 'bedding-essentials' ? 'rotate-180' : ''}`} />
                  </button>

                  {mobileSectionOpen === 'bedding-essentials' && (
                    <div className="mt-2 pl-2 space-y-1 pt-1">
                      {beddingEssentials.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleCategoryClick(item.category)}
                          className="w-full min-h-[44px] text-left text-sm font-sans text-soft-graphite hover:text-olive-ink flex items-center justify-between py-2"
                        >
                          <span>{item.label}</span>
                          <span className="text-xs text-umber/75">{item.count}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Section 2: Layers & Accents */}
                <div className="border-b border-sand-border pb-3">
                  <button
                    type="button"
                    onClick={() => setMobileSectionOpen(mobileSectionOpen === 'layers-accents' ? null : 'layers-accents')}
                    className="w-full min-h-[44px] flex items-center justify-between py-2 text-xs font-grotesque font-bold uppercase tracking-wider text-umber"
                  >
                    <span>Layers &amp; Comfort</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileSectionOpen === 'layers-accents' ? 'rotate-180' : ''}`} />
                  </button>

                  {mobileSectionOpen === 'layers-accents' && (
                    <div className="mt-2 pl-2 space-y-1 pt-1">
                      {layersAndAccents.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleCategoryClick(item.category)}
                          className="w-full min-h-[44px] text-left text-sm font-sans text-soft-graphite hover:text-olive-ink flex items-center justify-between py-2"
                        >
                          <span>{item.label}</span>
                          <span className="text-xs text-umber/75">{item.count}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Section 3: Living & Family */}
                <div className="border-b border-sand-border pb-3">
                  <button
                    type="button"
                    onClick={() => setMobileSectionOpen(mobileSectionOpen === 'living-family' ? null : 'living-family')}
                    className="w-full min-h-[44px] flex items-center justify-between py-2 text-xs font-grotesque font-bold uppercase tracking-wider text-umber"
                  >
                    <span>Living &amp; Family</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileSectionOpen === 'living-family' ? 'rotate-180' : ''}`} />
                  </button>

                  {mobileSectionOpen === 'living-family' && (
                    <div className="mt-2 pl-2 space-y-1 pt-1">
                      {livingAndFamily.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleCategoryClick(item.category)}
                          className="w-full min-h-[44px] text-left text-sm font-sans text-soft-graphite hover:text-olive-ink flex items-center justify-between py-2"
                        >
                          <span>{item.label}</span>
                          <span className="text-xs text-umber/75">{item.count}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Section 4: Loomhouse & Information */}
                <div className="pt-2 space-y-1 text-sm font-sans">
                  <p className="text-[10px] uppercase tracking-widest text-umber/75 font-semibold mb-2">
                    Loomhouse
                  </p>

                  <button
                    type="button"
                    onClick={() => handleScrollToSection('atelier-manifesto')}
                    className="w-full min-h-[44px] flex items-center text-left py-2 text-soft-graphite hover:text-olive-ink"
                  >
                    Our Story &amp; Manifesto
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenMaterialGuide();
                    }}
                    className="w-full min-h-[44px] flex items-center text-left py-2 text-soft-graphite hover:text-olive-ink"
                  >
                    Fabric Science &amp; Materials
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenSizeGuide();
                    }}
                    className="w-full min-h-[44px] flex items-center text-left py-2 text-soft-graphite hover:text-olive-ink"
                  >
                    Mattress Sizing Guide
                  </button>

                  <button
                    type="button"
                    onClick={() => handleScrollToSection('atelier-journal')}
                    className="w-full min-h-[44px] flex items-center text-left py-2 text-soft-graphite hover:text-olive-ink"
                  >
                    The Journal
                  </button>
                </div>

              </div>
            </div>

            {/* Mobile Drawer Footer */}
            <div className="pt-6 border-t border-sand-border text-xs text-umber/75 space-y-3 font-sans">
              <div className="overflow-hidden rounded-xs border border-sand-border bg-[#2C1F16]">
                <img
                  src="/assets/brand/panels/04-espresso-monogram.png"
                  alt="Loomhouse interwoven monogram in warm sand on espresso ground"
                  className="w-full h-16 object-contain"
                />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-umber">PKR (Rs.) · Complimentary express delivery over Rs. 15,000</p>
                <p>Textiles · Home · Living — Pure Natural Fibres</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
