import React, { useRef, useState } from 'react';
import { PRODUCTS, JOURNAL_ARTICLES } from './data/mockData';
import { Product, BeddingCategory, BedSize, ColorVariant, CartItem, JournalArticle } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryStrip } from './components/CategoryStrip';
import { EditorialVignettes } from './components/EditorialVignettes';
import { BestsellersRail } from './components/BestsellersRail';
import { SplitEditorialBanner } from './components/SplitEditorialBanner';
import { QualityTrust } from './components/QualityTrust';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { trackEvent } from './utils/analytics';
import { LazySectionBoundary } from './components/ErrorBoundary';
import { findProductBySlug, withVariantParam } from './utils/productUrl';
// Heavy views/modals are code-split: catalogue, Bed Studio and product
// modal load on demand so the homepage initial bundle stays lean.
const ProductDetailModal = React.lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);
const CatalogView = React.lazy(() =>
  import('./components/CatalogView').then((m) => ({ default: m.CatalogView }))
);
const BedStudioView = React.lazy(() =>
  import('./components/BedStudio/BedStudioView').then((m) => ({ default: m.BedStudioView }))
);

const SizeGuideModal = React.lazy(() =>
  import('./components/SizeGuideModal').then((m) => ({ default: m.SizeGuideModal }))
);
const FabricCareModal = React.lazy(() =>
  import('./components/FabricCareModal').then((m) => ({ default: m.FabricCareModal }))
);
const ArticleModal = React.lazy(() =>
  import('./components/ArticleModal').then((m) => ({ default: m.ArticleModal }))
);

const isBuilderView = () => {
  if (typeof window === 'undefined') return false;
  const p = new URLSearchParams(window.location.search);
  return p.get('view') === 'builder';
};

const isCatalogSearch = () => {
  if (typeof window === 'undefined') return false;
  const p = new URLSearchParams(window.location.search);
  return (
    p.get('view') === 'catalog' ||
    p.has('category') ||
    p.has('color') ||
    p.has('colour') ||
    p.has('fabric') ||
    p.has('material') ||
    p.has('size') ||
    p.has('price') ||
    p.has('sort')
  );
};

const getInitialCategory = (): BeddingCategory | 'all' => {
  if (typeof window === 'undefined') return 'all';
  const p = new URLSearchParams(window.location.search);
  const cat = p.get('category');
  return cat ? (cat as BeddingCategory) : 'all';
};

export function App() {
  // Navigation View State
  const [activeView, setActiveView] = useState<'home' | 'catalog' | 'builder'>(() => {
    if (isBuilderView()) return 'builder';
    if (isCatalogSearch()) return 'catalog';
    return 'home';
  });
  const [catalogCategory, setCatalogCategory] = useState<BeddingCategory | 'all'>(getInitialCategory);

  // Modals & Drawers State
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [careGuideOpen, setCareGuideOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProductColor, setSelectedProductColor] = useState<ColorVariant | undefined>(undefined);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  // Cart state, persisted to localStorage and validated against the
  // catalogue on load (unknown products/colours/sizes are dropped and
  // prices are recomputed from catalogue data, never trusted from storage).
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem('loomhouse-cart-v1');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const restored: CartItem[] = [];
      const byKey = new Map<string, CartItem>();
      for (const entry of parsed.slice(0, 100)) {
        const product = PRODUCTS.find((p) => p.id === entry?.productId);
        if (!product) continue;
        const color = product.colors.find((c) => c.name === entry?.colorName);
        if (!color || !product.sizes.includes(entry?.size)) continue;
        const quantity = Math.min(99, Math.max(1, Math.floor(Number(entry?.quantity) || 1)));
        const unitPrice = (product.variantPrices && product.variantPrices[entry.size]) ?? product.price;
        const key = `${product.id}-${color.name}-${entry.size}`;
        const suiteLayer =
          typeof entry?.layerLabel === 'string' && entry.layerLabel.trim()
            ? entry.layerLabel.trim().slice(0, 60)
            : undefined;
        const existing = byKey.get(key);
        if (existing) {
          existing.quantity = Math.min(99, existing.quantity + quantity);
          if (!existing.suiteLayer && suiteLayer) existing.suiteLayer = suiteLayer;
        } else {
          const item: CartItem = {
            id: key,
            product,
            selectedColor: color,
            selectedSize: entry.size,
            quantity,
            unitPrice,
            suiteLayer,
          };
          byKey.set(key, item);
          restored.push(item);
        }
      }
      return restored;
    } catch {
      return [];
    }
  });

  React.useEffect(() => {
    try {
      window.localStorage.setItem(
        'loomhouse-cart-v1',
        JSON.stringify(cartItems.map((i) => ({
          productId: i.product.id,
          colorName: i.selectedColor.name,
          size: i.selectedSize,
          quantity: i.quantity,
          ...(i.suiteLayer ? { layerLabel: i.suiteLayer } : {}),
        })))
      );
    } catch {
      // Storage unavailable (private mode etc.) — cart still works in memory.
    }
  }, [cartItems]);

  // Per-view document title
  React.useEffect(() => {
    document.title =
      activeView === 'builder'
        ? 'Bed Studio | Loomhouse'
        : activeView === 'catalog'
        ? 'Shop Bedding | Loomhouse'
        : 'Loomhouse | TEXTILES | HOME | LIVING';
  }, [activeView]);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hash deep-link navigation & URL params
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('product')) syncProductFromUrl();
      if (params.get('cart') === 'true') {
        setCartOpen(true);
      }
    }

    if (window.location.hash) {
      setTimeout(() => {
        const el = document.querySelector(window.location.hash);
        el?.scrollIntoView({ behavior: 'auto' });
      }, 150);
    }
  }, []);

  // Listen for browser Back/Forward (popstate) between Home, Catalog, and Bed Studio
  React.useEffect(() => {
    const handlePopState = () => {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        if (params.get('view') === 'builder') {
          setActiveView('builder');
          productPushedRef.current = false;
          syncProductFromUrl();
          return;
        }
        const isCatalog =
          params.get('view') === 'catalog' ||
          params.has('category') ||
          params.has('color') ||
          params.has('colour') ||
          params.has('fabric') ||
          params.has('material') ||
          params.has('size') ||
          params.has('price') ||
          params.has('sort');
        setActiveView(isCatalog ? 'catalog' : 'home');
        productPushedRef.current = false;
        syncProductFromUrl();
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toastTimerRef = useRef<number | null>(null);
  // True when we pushed the ?product= entry ourselves, so closing the
  // modal can use history.back() and Back/Forward stay coherent.
  const productPushedRef = useRef(false);
  // Last product a view_product event fired for, so deep-link/popstate
  // opens are tracked once and re-opens after close fire again.
  const lastViewedProductRef = useRef<string | null>(null);

  const syncProductFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const prodId = params.get('product');
    if (!prodId) {
      lastViewedProductRef.current = null;
      setSelectedProduct(null);
      setSelectedProductColor(undefined);
      return;
    }
    // Exact slug only: a truncated ?product= must not open a substring match.
    const found = findProductBySlug(PRODUCTS, prodId);
    if (!found) {
      // Invalid slug: ignore gracefully, keep current view.
      lastViewedProductRef.current = null;
      setSelectedProduct(null);
      setSelectedProductColor(undefined);
      return;
    }
    const colourParam = params.get('variant');
    const colour = colourParam
      ? found.colors.find((c) => c.name.toLowerCase() === colourParam.toLowerCase())
      : undefined;
    if (lastViewedProductRef.current !== found.id) {
      lastViewedProductRef.current = found.id;
      trackEvent('view_product', { product_id: found.id });
    }
    setSelectedProduct(found);
    setSelectedProductColor(colour);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  };

  // Cart operations
  const handleAddToCart = (
    product: Product,
    color: ColorVariant,
    size: BedSize,
    quantity: number,
    unitPrice?: number
  ) => {
    const itemUnitPrice = unitPrice !== undefined
      ? unitPrice
      : ((product.variantPrices && product.variantPrices[size]) ?? product.price);
    const itemKey = `${product.id}-${color.name}-${size}`;
    setCartItems(prev => {
      const existing = prev.find(i => i.id === itemKey);
      if (existing) {
        return prev.map(i => i.id === itemKey ? {
          ...i,
          quantity: i.quantity + quantity,
          unitPrice: i.unitPrice ?? itemUnitPrice,
        } : i);
      }
      return [
        ...prev,
        {
          id: itemKey,
          product,
          selectedColor: color,
          selectedSize: size,
          quantity,
          unitPrice: itemUnitPrice,
        }
      ];
    });
    trackEvent('add_to_cart', { product_id: product.id, quantity, value: itemUnitPrice * quantity });
    showToast(`Added ${quantity}x ${product.name} (${color.name}, ${size}) to your bag.`);
    setCartOpen(true);
  };

  // Bed Studio: enabled layers become normal cart lines, merged by the
  // same composite key as single adds. No bundle discount is applied.
  const handleAddSuiteToBag = (
    lines: { product: Product; color: ColorVariant; size: BedSize; quantity: number; layerLabel: string }[],
    suiteTotal: number
  ) => {
    setCartItems(prev => {
      const next = [...prev];
      for (const line of lines) {
        const unitPrice = (line.product.variantPrices && line.product.variantPrices[line.size]) ?? line.product.price;
        const key = `${line.product.id}-${line.color.name}-${line.size}`;
        const idx = next.findIndex(i => i.id === key);
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            quantity: Math.min(99, next[idx].quantity + line.quantity),
            suiteLayer: next[idx].suiteLayer ?? line.layerLabel,
          };
        } else {
          next.push({
            id: key,
            product: line.product,
            selectedColor: line.color,
            selectedSize: line.size,
            quantity: line.quantity,
            unitPrice,
            suiteLayer: line.layerLabel,
          });
        }
      }
      return next;
    });
    trackEvent('add_suite_to_bag', { layers: lines.length, value: suiteTotal });
    showToast(`Added your ${lines.length}-layer suite to your bag.`);
    setCartOpen(true);
  };

  const openCart = () => {
    trackEvent('view_cart', { items: totalCartCount });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    // Checkout is deferred: no begin_checkout event until a real
    // checkout flow exists, so analytics never overstate intent.
    alert('Thank you for exploring Loomhouse! All orders are packaged in reusable natural linen pouches with complimentary express delivery.');
  };

  // Navigation handlers
  const handleNavigateHome = () => {
    setActiveView('home');
    setCatalogCategory('all');
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.delete('view');
      params.delete('category');
      params.delete('color');
      params.delete('colour');
      params.delete('fabric');
      params.delete('material');
      params.delete('size');
      params.delete('price');
      params.delete('sort');
      const remaining = params.toString();
      const newUrl = window.location.pathname + (remaining ? `?${remaining}` : '') + window.location.hash;
      window.history.pushState(null, '', newUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBuildBed = () => {
    setActiveView('builder');
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('view', 'builder');
      params.delete('category');
      params.delete('color');
      params.delete('colour');
      params.delete('fabric');
      params.delete('material');
      params.delete('size');
      params.delete('price');
      params.delete('sort');
      const newUrl = window.location.pathname + '?' + params.toString() + window.location.hash;
      window.history.pushState(null, '', newUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: BeddingCategory | 'all') => {
    setCatalogCategory(category);
    setActiveView('catalog');
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      params.set('view', 'catalog');
      params.delete('color');
      params.delete('colour');
      params.delete('fabric');
      params.delete('material');
      params.delete('size');
      params.delete('price');
      params.delete('sort');
      if (category !== 'all') {
        params.set('category', category);
      } else {
        params.delete('category');
      }
      const newUrl = window.location.pathname + '?' + params.toString() + window.location.hash;
      window.history.pushState(null, '', newUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product, initialColor?: ColorVariant) => {
    setSelectedProduct(product);
    setSelectedProductColor(initialColor);
    lastViewedProductRef.current = product.id;
    trackEvent('view_product', { product_id: product.id });
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const alreadyThere = params.get('product') === product.id;
      params.set('product', product.id);
      if (initialColor) params.set('variant', initialColor.name);
      else params.delete('variant');
      const newUrl = window.location.pathname + '?' + params.toString() + window.location.hash;
      if (alreadyThere) {
        window.history.replaceState(null, '', newUrl);
      } else {
        window.history.pushState(null, '', newUrl);
        productPushedRef.current = true;
      }
    }
  };

  const handleCloseProduct = () => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('product')) {
      if (productPushedRef.current) {
        productPushedRef.current = false;
        window.history.back(); // popstate closes the modal
        return;
      }
      const params = new URLSearchParams(window.location.search);
      params.delete('product');
      params.delete('variant');
      const remaining = params.toString();
      window.history.replaceState(
        null, '',
        window.location.pathname + (remaining ? `?${remaining}` : '') + window.location.hash
      );
    }
    lastViewedProductRef.current = null;
    setSelectedProduct(null);
    setSelectedProductColor(undefined);
  };

  // Colourway change inside the modal: keep ?variant= shareable via
  // replaceState (no history spam), preserving all other params.
  // Deliberately does not setSelectedProductColor — that would reset
  // the modal's size/quantity state via its initialColor effect.
  const handleProductColorChange = (color: ColorVariant) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (!selectedProduct || params.get('product') !== selectedProduct.id) return;
    const newUrl =
      window.location.pathname +
      withVariantParam(window.location.search, color.name) +
      window.location.hash;
    window.history.replaceState(null, '', newUrl);
  };

  const handleScrollToSection = (sectionId: string) => {
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-porcelain text-soft-graphite flex flex-col font-sans selection:bg-oat selection:text-umber">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-[#2C1F16] focus:text-[#EBDEC7] focus:px-4 focus:py-2 focus:text-xs"
      >
        Skip to content
      </a>

      {/* Toast Notification */}
      {toastMessage && (
        <div role="status" aria-live="polite" className="fixed bottom-6 right-6 z-50 bg-[#2C1F16] text-[#EBDEC7] px-5 py-3 shadow-elevated border border-[#C8BAAF]/40 text-xs font-sans flex items-center space-x-2 animate-fadeIn rounded-xs">
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[#EBDEC7]"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header (Transparent on Hero, Solid on Scroll) */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={openCart}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectCategory={handleSelectCategory}
        onOpenBuildBed={handleOpenBuildBed}
        onOpenMaterialGuide={() => setCareGuideOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onOpenJournal={() => setSelectedArticle(JOURNAL_ARTICLES[0])}
        onNavigateHome={handleNavigateHome}
        activeView={activeView}
      />

      {/* Main Content Router */}
      <main id="main-content" className="flex-1">
        {activeView === 'builder' ? (
          <LazySectionBoundary label="Bed Studio" resetKey={activeView}>
          <React.Suspense fallback={<div className="pt-32 pb-24 text-center text-xs uppercase tracking-[0.2em] text-[#2C1F16]/75" role="status">Loading Bed Studio…</div>}>
          <BedStudioView
            products={PRODUCTS}
            onNavigateHome={handleNavigateHome}
            onNavigateCatalog={() => handleSelectCategory('all')}
            onAddSuiteToBag={handleAddSuiteToBag}
          />
          </React.Suspense>
          </LazySectionBoundary>
        ) : activeView === 'home' ? (
          <>
            {/* Hero Video / Living-Still Section */}
            <Hero
              onExploreCollection={() => handleSelectCategory('all')}
              onOpenMaterialStory={() => setCareGuideOpen(true)}
              onOpenBedroomLooks={() => handleSelectCategory('Bed Sheets & Sets')}
            />

            {/* Band 1: 4-Column Product Rail */}
            <BestsellersRail
              products={PRODUCTS}
              onSelectProduct={handleSelectProduct}
              onQuickView={handleSelectProduct}
              onViewAll={() => handleSelectCategory('all')}
            />

            {/* Band 2: Full-Bleed 50/50 Split Editorial Banner */}
            <SplitEditorialBanner
              onSelectCategory={handleSelectCategory}
              onOpenBuildBed={handleOpenBuildBed}
            />

            {/* Band 3: 2x2 Editorial Promo Tile Grid */}
            <EditorialVignettes
              onSelectCategory={handleSelectCategory}
              onOpenMaterialGuide={() => setCareGuideOpen(true)}
            />

            {/* Band 4: 5-Column Full-Width Category Strip + Pill Discovery */}
            <CategoryStrip
              onSelectCategory={handleSelectCategory}
              activeCategory={catalogCategory}
            />

            {/* Band 5: 4-Column Trust & Craft Pillars */}
            <QualityTrust />
          </>
        ) : (
          <LazySectionBoundary label="The catalogue" resetKey={activeView}>
          <React.Suspense fallback={<div className="pt-32 pb-24 text-center text-xs uppercase tracking-[0.2em] text-[#2C1F16]/75" role="status">Loading bedding…</div>}>
          <CatalogView
            products={PRODUCTS}
            initialCategory={catalogCategory}
            onSelectProduct={handleSelectProduct}
            onQuickView={handleSelectProduct}
            onNavigateHome={handleNavigateHome}
          />
          </React.Suspense>
          </LazySectionBoundary>
        )}
      </main>

      {/* Warm Loomhouse 5-Column Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenBuildBed={handleOpenBuildBed}
        onOpenMaterialGuide={() => setCareGuideOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onOpenCareGuide={() => setCareGuideOpen(true)}
        onOpenJournal={() => setSelectedArticle(JOURNAL_ARTICLES[0])}
        onNavigateHome={handleNavigateHome}
      />

      {/* Product Detail Modal: boundary wraps the modal only, so a slow
          or failed chunk never unmounts the cart drawer / search. */}
      <LazySectionBoundary label="Product details" compact resetKey={selectedProduct?.id}>
      <React.Suspense fallback={null}>
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          initialColor={selectedProductColor}
          isOpen={!!selectedProduct}
          onClose={handleCloseProduct}
          onAddToCart={handleAddToCart}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
          onColorChange={handleProductColorChange}
        />
      )}
      </React.Suspense>
      </LazySectionBoundary>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        onExplore={() => {
          setActiveView('catalog');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={handleSelectProduct}
      />

      {/* Secondary Modals (lazy-loaded on demand) */}
      <LazySectionBoundary label="That guide" compact resetKey={`${sizeGuideOpen}-${careGuideOpen}-${selectedArticle?.id ?? ''}`}>
      <React.Suspense fallback={null}>
        {sizeGuideOpen && (
          <SizeGuideModal
            isOpen={sizeGuideOpen}
            onClose={() => setSizeGuideOpen(false)}
          />
        )}

        {careGuideOpen && (
          <FabricCareModal
            isOpen={careGuideOpen}
            onClose={() => setCareGuideOpen(false)}
          />
        )}

        {selectedArticle && (
          <ArticleModal
            article={selectedArticle}
            isOpen={!!selectedArticle}
            onClose={() => setSelectedArticle(null)}
            onExploreBedding={() => handleSelectCategory('all')}
          />
        )}
      </React.Suspense>
      </LazySectionBoundary>

    </div>
  );
}

export default App;
