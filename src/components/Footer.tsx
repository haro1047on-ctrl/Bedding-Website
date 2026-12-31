import React, { useState } from 'react';
import { BeddingCategory } from '../types';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { LoomhouseLockup, LoomhouseMonogram } from './LoomhouseLogo';

interface FooterProps {
  onSelectCategory: (category: BeddingCategory | 'all') => void;
  onOpenBuildBed: () => void;
  onOpenMaterialGuide: () => void;
  onOpenSizeGuide: () => void;
  onOpenCareGuide: () => void;
  onOpenJournal?: () => void;
  onNavigateHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenBuildBed,
  onOpenMaterialGuide,
  onOpenSizeGuide,
  onOpenCareGuide,
  onOpenJournal,
  onNavigateHome,
}) => {
  const [email, setEmail] = useState('');
  const [newsletterNotice, setNewsletterNotice] = useState<string | null>(null);
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
    shop: false,
    materials: false,
    help: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    // Honest state: no capture backend exists yet, so never claim a
    // signup or promise a welcome code. Validate, then say so plainly.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setNewsletterNotice('Please enter a valid email address.');
      return;
    }
    setNewsletterNotice(
      'Our newsletter is launching soon — signups are not open yet, so nothing was saved. Please check back shortly.'
    );
  };

  return (
    <footer className="w-full bg-[#EBDEC7] text-[#2C1F16] border-t border-[#C8BAAF] pt-12 sm:pt-16 pb-10 font-grotesque">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Desktop 5-Column Sheet Society Layout in Warm Loomhouse Sand */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-[#C8BAAF]">
          {/* Col 1: Shop Bedding (2 cols) */}
          <div className="md:col-span-2 space-y-3 text-xs">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#2C1F16] font-semibold">
              Shop Bedding
            </p>
            <ul className="space-y-2 text-[#2C1F16]/80">
              <li>
                <button onClick={() => onSelectCategory('all')} className="hover:text-[#2C1F16] transition-colors">
                  All Bedding
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Quilt Covers')} className="hover:text-[#2C1F16] transition-colors">
                  Quilt Covers
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Fitted Sheets')} className="hover:text-[#2C1F16] transition-colors">
                  Fitted Sheets
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Flat Sheets')} className="hover:text-[#2C1F16] transition-colors">
                  Flat Sheets
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Pillowcases')} className="hover:text-[#2C1F16] transition-colors">
                  Pillowcases
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Bed Sheets & Sets')} className="hover:text-[#2C1F16] transition-colors">
                  Bed Sheets &amp; Sets
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Blankets & Bed Covers')} className="hover:text-[#2C1F16] transition-colors">
                  Blankets &amp; Covers
                </button>
              </li>
              <li>
                <button onClick={onOpenBuildBed} className="hover:text-[#2C1F16] font-semibold underline underline-offset-4">
                  Bed Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Our Materials (2 cols) */}
          <div className="md:col-span-2 space-y-3 text-xs">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#2C1F16] font-semibold">
              Our Materials
            </p>
            <ul className="space-y-2 text-[#2C1F16]/80">
              <li>
                <button onClick={onOpenMaterialGuide} className="hover:text-[#2C1F16] transition-colors">
                  Eve French Flax Linen
                </button>
              </li>
              <li>
                <button onClick={onOpenMaterialGuide} className="hover:text-[#2C1F16] transition-colors">
                  Darcy Ribbed Corduroy
                </button>
              </li>
              <li>
                <button onClick={onOpenMaterialGuide} className="hover:text-[#2C1F16] transition-colors">
                  Eden Washed Cotton
                </button>
              </li>
              <li>
                <button onClick={onOpenMaterialGuide} className="hover:text-[#2C1F16] transition-colors">
                  Frankie Flannelette
                </button>
              </li>
              <li>
                <button onClick={onOpenCareGuide} className="hover:text-[#2C1F16] transition-colors">
                  Fabric Care &amp; Laundry
                </button>
              </li>
              {onOpenJournal && (
                <li>
                  <button onClick={onOpenJournal} className="hover:text-[#2C1F16] transition-colors">
                    The Journal
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Col 3: Help (2 cols) */}
          <div className="md:col-span-2 space-y-3 text-xs">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#2C1F16] font-semibold">
              Help
            </p>
            <ul className="space-y-2 text-[#2C1F16]/80">
              <li>
                <button onClick={onOpenSizeGuide} className="hover:text-[#2C1F16] transition-colors">
                  Bed Size Guide
                </button>
              </li>
              <li>
                <a href="#shipping" className="hover:text-[#2C1F16] transition-colors">
                  Shipping &amp; Delivery
                </a>
              </li>
              <li>
                <a href="#returns" className="hover:text-[#2C1F16] transition-colors">
                  Returns &amp; Exchanges
                </a>
              </li>
              <li>
                <a href="#warranty" className="hover:text-[#2C1F16] transition-colors">
                  Care &amp; Longevity
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#2C1F16] transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Brand (2 cols) */}
          <div className="md:col-span-2 space-y-3 text-xs">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#2C1F16] font-semibold">
              Contact Us
            </p>
            <ul className="space-y-2 text-[#2C1F16]/80">
              <li>
                <span className="block font-medium text-[#2C1F16]">concierge@loomhouse.com</span>
              </li>
              <li>
                <span>Mon–Fri, 9am–6pm PKT</span>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="text-left focus-visible:outline-2 focus-visible:outline-[#2C1F16] focus-visible:outline-offset-2 rounded-xs group inline-block"
                  aria-label="Loomhouse Home"
                >
                  <LoomhouseLockup className="h-9 w-auto text-[#2C1F16] group-hover:opacity-80 transition-opacity" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Newsletter Signup (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#2C1F16] font-semibold">
              Keep Dreaming
            </p>
            <p className="text-xs text-[#2C1F16]/80 leading-relaxed">
              Join the Loomhouse community for new weaves and rest notes. Newsletter signups open soon.
            </p>
            <form onSubmit={handleSubscribe} className="flex w-full">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="bg-white border border-[#C8BAAF] text-[#2C1F16] text-xs px-3.5 py-2.5 rounded-l-xs flex-1 min-w-0 placeholder:text-[#2C1F16]/75 focus-visible:outline-2 focus-visible:outline-[#2C1F16] focus-visible:outline-offset-1 focus:border-[#2C1F16] transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-[#2C1F16] text-[#EBDEC7] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold rounded-r-xs hover:bg-[#2C1F16]/90 press-scale flex items-center justify-center flex-shrink-0"
                aria-label="Subscribe to Loomhouse newsletter"
              >
                <span>Sign Up</span>
              </button>
            </form>
            {newsletterNotice && (
              <p role="status" className="text-[11px] text-[#2C1F16] font-medium animate-fadeIn">
                {newsletterNotice}
              </p>
            )}
          </div>
        </div>

        {/* Mobile Brand + Newsletter + Accordion Stack */}
        <div className="md:hidden space-y-6 pb-8 border-b border-[#C8BAAF]">
          <button
            type="button"
            onClick={onNavigateHome}
            className="text-left focus-visible:outline-2 focus-visible:outline-[#2C1F16] focus-visible:outline-offset-2 rounded-xs inline-block"
            aria-label="Loomhouse Home"
          >
            <LoomhouseLockup className="h-10 w-auto text-[#2C1F16]" />
          </button>

          <form onSubmit={handleSubscribe} className="flex w-full">
            <label htmlFor="footer-newsletter-email-mobile" className="sr-only">
              Email address
            </label>
            <input
              id="footer-newsletter-email-mobile"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="bg-white border border-[#C8BAAF] text-[#2C1F16] text-xs px-3.5 py-2.5 rounded-l-xs flex-1 min-w-0 placeholder:text-[#2C1F16]/75"
              required
            />
            <button
              type="submit"
              className="bg-[#2C1F16] text-[#EBDEC7] px-4 py-2.5 text-xs font-semibold rounded-r-xs press-scale flex items-center justify-center flex-shrink-0"
              aria-label="Subscribe to Loomhouse newsletter"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {newsletterNotice && (
            <p role="status" className="text-[11px] text-[#2C1F16] font-medium animate-fadeIn">
              {newsletterNotice}
            </p>
          )}

          <div className="space-y-3 text-xs">
            <div className="border-b border-[#C8BAAF] pb-3">
              <button
                type="button"
                onClick={() => toggleSection('shop')}
                className="w-full flex items-center justify-between text-left py-2 text-[11px] uppercase tracking-widest text-[#2C1F16] font-semibold"
                aria-expanded={openSections.shop}
              >
                <span>Shop Bedding</span>
                <ChevronDown className={`w-4 h-4 text-[#2C1F16]/70 transition-transform duration-200 ${openSections.shop ? 'rotate-180' : ''}`} />
              </button>
              <div className="accordion-grid" data-open={openSections.shop ? 'true' : 'false'}>
                <div className="accordion-inner">
                  <ul className="space-y-1.5 pt-2 pb-1 text-[#2C1F16]/80">
                    <li><button onClick={() => onSelectCategory('all')} className="py-1 block">All Bedding</button></li>
                    <li><button onClick={() => onSelectCategory('Quilt Covers')} className="py-1 block">Quilt Covers</button></li>
                    <li><button onClick={() => onSelectCategory('Fitted Sheets')} className="py-1 block">Fitted Sheets</button></li>
                    <li><button onClick={() => onSelectCategory('Pillowcases')} className="py-1 block">Pillowcases</button></li>
                    <li><button onClick={onOpenBuildBed} className="py-1 block font-semibold">Bed Studio</button></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-b border-[#C8BAAF] pb-3">
              <button
                type="button"
                onClick={() => toggleSection('materials')}
                className="w-full flex items-center justify-between text-left py-2 text-[11px] uppercase tracking-widest text-[#2C1F16] font-semibold"
                aria-expanded={openSections.materials}
              >
                <span>Our Materials</span>
                <ChevronDown className={`w-4 h-4 text-[#2C1F16]/70 transition-transform duration-200 ${openSections.materials ? 'rotate-180' : ''}`} />
              </button>
              <div className="accordion-grid" data-open={openSections.materials ? 'true' : 'false'}>
                <div className="accordion-inner">
                  <ul className="space-y-1.5 pt-2 pb-1 text-[#2C1F16]/80">
                    <li><button onClick={onOpenMaterialGuide} className="py-1 block">Material &amp; Weave Guide</button></li>
                    <li><button onClick={onOpenSizeGuide} className="py-1 block">Bed Size Guide</button></li>
                    <li><button onClick={onOpenCareGuide} className="py-1 block">Fabric Care &amp; Laundry</button></li>
                    {onOpenJournal && <li><button onClick={onOpenJournal} className="py-1 block">The Journal</button></li>}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#2C1F16]/75 space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <LoomhouseMonogram className="h-3.5 w-auto text-[#2C1F16]/80" />
            <span>© {new Date().getFullYear()} Loomhouse. All rights reserved.</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#privacy" className="hover:text-[#2C1F16] transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#2C1F16] transition-colors">Terms of Service</a>
            <a href="#accessibility" className="hover:text-[#2C1F16] transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
