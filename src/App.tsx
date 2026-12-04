import React, { useRef, useState } from 'react';
import { PRODUCTS } from './data/mockData';
import { Product, BeddingCategory, BedSize, ColorVariant, CartItem, JournalArticle } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryStrip } from './components/CategoryStrip';
import { EditorialVignettes } from './components/EditorialVignettes';
import { AtelierManifesto } from './components/AtelierManifesto';
import { BestsellersRail } from './components/BestsellersRail';
import { MaterialStory } from './components/MaterialStory';
import { ShopTheLook } from './components/ShopTheLook';
import { QualityTrust } from './components/QualityTrust';
import { ReviewsSection } from './components/ReviewsSection';
import { JournalSection } from './components/JournalSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { CatalogView } from './components/CatalogView';
import { BedStudioView } from './components/BedStudio/BedStudioView';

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

  // Cart State (Initialized empty for a new visitor)
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hash deep-link navigation & URL params
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const prodId = params.get('product');
      if (prodId) {
        const found = PRODUCTS.find(p => p.id === prodId || p.id.includes(prodId));
        if (found) setSelectedProduct(found);
      }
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
          params.has('sort');
        setActiveView(isCatalog ? 'catalog' : 'home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toastTimerRef = useRef<number | null>(null);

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
    showToast(`Added ${quantity}x ${product.name} (${color.name}, ${size}) to your bag.`);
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

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#2C1F16] text-[#EBDEC7] px-5 py-3 shadow-elevated border border-[#C8BAAF]/40 text-xs font-sans flex items-center space-x-2 animate-fadeIn rounded-xs">
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[#EBDEC7]"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header (Transparent on Hero, Solid on Scroll) */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectCategory={handleSelectCategory}
        onOpenBuildBed={handleOpenBuildBed}
        onOpenMaterialGuide={() => setCareGuideOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onNavigateHome={handleNavigateHome}
        activeView={activeView}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {activeView === 'builder' ? (
          <BedStudioView
            products={PRODUCTS}
            onNavigateHome={handleNavigateHome}
            onNavigateCatalog={() => handleSelectCategory('all')}
          />
        ) : activeView === 'home' ? (
          <>
            {/* 1. Hero Campaign Section (Quiet Luxury, 3 slides, directional horizontal slide transitions) */}
            <Hero
              onExploreCollection={() => handleSelectCategory('all')}
              onOpenMaterialStory={() => handleScrollToSection('material-story-section')}
              onOpenBedroomLooks={() => handleScrollToSection('bedroom-inspiration-section')}
            />

            {/* 2. Category Discovery (Horizontal Pill Strip + Asymmetric image-led composition) */}
            <CategoryStrip 
              onSelectCategory={handleSelectCategory}
              activeCategory={catalogCategory}
            />

            {/* 3. Brand Story / Loomhouse Manifesto */}
            <div id="atelier-manifesto" className="scroll-mt-32">
              <AtelierManifesto onOpenMaterialGuide={() => setCareGuideOpen(true)} />
            </div>

            {/* 4. Loomhouse Bestsellers Single-Row Horizontal Sliding Rail */}
            <BestsellersRail
              products={PRODUCTS}
              onSelectProduct={handleSelectProduct}
              onQuickView={handleSelectProduct}
              onViewAll={() => handleSelectCategory('all')}
            />

            {/* 5. Editorial Homepage Vignettes (The Texture Edit & The Sleep Foundation) */}
            <EditorialVignettes 
              onSelectCategory={handleSelectCategory}
              onOpenMaterialGuide={() => setCareGuideOpen(true)}
            />

            {/* 5. Material Story & Fabric Science */}
            <div id="material-story-section" className="scroll-mt-32">
              <MaterialStory onOpenCareGuide={() => setCareGuideOpen(true)} />
            </div>

            {/* 6. Bedroom Inspiration Slider */}
            <ShopTheLook
              products={PRODUCTS}
              onSelectProduct={handleSelectProduct}
              onQuickView={handleSelectProduct}
            />

            {/* 7. Quality and Trust Pillars */}
            <QualityTrust />

            {/* 8. Sleeper Notes */}
            <ReviewsSection />

            {/* 9. The Loomhouse Journal */}
            <div id="atelier-journal" className="scroll-mt-32">
              <JournalSection onSelectArticle={(article) => setSelectedArticle(article)} />
            </div>

            {/* 10. Bed Studio Editorial Invitation */}
            <Newsletter onOpenBuildBed={handleOpenBuildBed} />
          </>
        ) : (
          <CatalogView
            products={PRODUCTS}
            initialCategory={catalogCategory}
            onSelectProduct={handleSelectProduct}
            onQuickView={handleSelectProduct}
            onNavigateHome={handleNavigateHome}
          />
        )}
      </main>

      {/* Comprehensive Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenBuildBed={handleOpenBuildBed}
        onOpenMaterialGuide={() => setCareGuideOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onOpenCareGuide={() => setCareGuideOpen(true)}
        onNavigateHome={handleNavigateHome}
      />

      {/* Product Detail Modal (with directional gallery slide motion) */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          initialColor={selectedProductColor}
          isOpen={!!selectedProduct}
          onClose={() => {
            setSelectedProduct(null);
            setSelectedProductColor(undefined);
          }}
          onAddToCart={handleAddToCart}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
        />
      )}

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

    </div>
  );
}

export default App;
