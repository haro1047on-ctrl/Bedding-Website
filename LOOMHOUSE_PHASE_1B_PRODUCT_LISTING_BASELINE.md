# LOOMHOUSE — PHASE 1B PRODUCT LISTING BASELINE

**Branch Audited:** `feature/loomhouse-phase-1-brand-foundation` (`79e74c0b9515d5a003d0609f52f7a68927fc604a`)  
**MORFE Baseline Intact:** `feature/phase-6-bed-builder` (`a32105523e3be01dd87a35b3cc81c20fad543776`)  
**Scope:** Complete strictly read-only technical baseline of the MORFE Product Listing Page (PLP), cards, filters, URL persistence, search, product detail modal, and catalogue data contracts.  
**Audit Date:** 2026-12-03  

---

## 1. End-to-End Product Listing Architecture

All code contracts below were verified directly via file inspection across [src/App.tsx](file:///d:/Morfe%20work/bedding%20website/src/App.tsx), [src/components/CatalogView.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CatalogView.tsx), [src/components/ProductCard.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductCard.tsx), [src/utils/filterUtils.ts](file:///d:/Morfe%20work/bedding%20website/src/utils/filterUtils.ts), [src/components/SearchModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SearchModal.tsx), [src/components/ProductDetailModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductDetailModal.tsx), [src/components/CartDrawer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CartDrawer.tsx), [src/data/mockData.ts](file:///d:/Morfe%20work/bedding%20website/src/data/mockData.ts), [src/data/products.ts](file:///d:/Morfe%20work/bedding%20website/src/data/products.ts), and [src/data/imageManifest.json](file:///d:/Morfe%20work/bedding%20website/src/data/imageManifest.json).

### 1.1 Product Grid Structure & Responsive Behaviour (`CatalogView.tsx`)
- **Container (`CatalogView.tsx:258, 704–734`):** Max width `1440px` (`max-w-[1440px] mx-auto px-4 sm:px-8`) inside full-width `min-h-screen` container with fixed-header offset (`pt-28 sm:pt-32 pb-24`).
- **Responsive Grid (`CatalogView.tsx:723`):**
  - Mobile (`< 768px`): 2 columns (`grid-cols-2 gap-4`)
  - Tablet (`>= 768px`, `< 1024px`): 3 columns (`md:grid-cols-3 sm:gap-6`)
  - Desktop (`>= 1024px`): 4 columns (`lg:grid-cols-4 sm:gap-6`)
- **Empty State (`CatalogView.tsx:705–721`):** Centered container displaying `"No products found"` heading and `[data-testid="empty-reset-filters"]` `"Reset Filters"` button calling `clearAllFilters()`.
- **Header & Count (`CatalogView.tsx:261–291`):** Dynamic breadcrumb (`Home / Bedding / <CategoryTitle>`), dynamic category `<h1>`, category-specific editorial description (`getCategoryDescription()`, lines `223–255`), and live `[data-testid="product-count-badge"]` (`Showing N products`).

### 1.2 Product Card Composition (`ProductCard.tsx`)
- **Structure (`ProductCard.tsx:39–204`):** Root `div[data-testid="product-card"]` (`flex flex-col h-full`).
  1. **Media Stage (`lines 53–118`):** `aspect-[4/5]` container showing active colourway image (or fallback missing-photo frame), top-left status badges (`Bestseller` / `New`), and floating Quick View triggers (mobile circular icon button `sm:hidden` vs desktop hover full-pill `"Quick View"` bar `hidden sm:flex`).
  2. **Details Stack (`lines 121–202`):** Material tag + star rating/review count (`lines 125–134`), product title `<h3>` (clickable to open detail modal, `lines 137–142`), colourway & weave subtitle (`${activeColor.name} · ${product.threadCountOrWeight}`, `lines 145–147`), swatch picker row (`lines 152–181`), and PKR pricing row (`lines 184–199`).

### 1.3 Product Image Presentation & Hover Behaviour (`ProductCard.tsx`)
- **Swatch Preview State (`lines 17–28, 152–181`):**
  - `selectedColor` defaults to `product.colors[0]` and resets cleanly when `product.id` changes (`useEffect` lines `22–25`).
  - `activeColor = hoverColor || selectedColor`.
  - Hovering any swatch (`onMouseEnter`, `onMouseOver`, `onPointerEnter`) sets `hoverColor`, previewing that colourway's hero photo without clicking; moving pointer away from the card (`onMouseLeave`, `onPointerLeave`, `onMouseOut`) clears `hoverColor` cleanly so moving from a swatch to the `"Quick View"` button inside the card preserves the hovered colourway (`test_phase3_interactions.cjs` checks this explicitly!).
  - Displays up to `5` swatches inline with `+N` overflow count badge (`lines 176–180`).
- **Card Hover Secondary Angle (`lines 60–65`):** When hovering the media stage without swatch hover (`isHovered && !hoverColor && secondaryImage`), swaps smoothly from `activeGallery[0]` to `activeGallery[1] || currentImage` (`transition-all duration-500 group-hover:scale-[1.02]`).

### 1.4 Colourway Selection & Strict Image Isolation (`ProductDetailModal.tsx`, `ProductCard.tsx`, `CartDrawer.tsx`, `SearchModal.tsx`, `ShopTheLook.tsx`, `BedCanvasPreview.tsx`)
Enforces the non-negotiable 3-tier resolution contract across every component:
1. **Priority 1:** Non-empty `selectedColor.gallery` URLs (`activeGallery[0]`, full slide deck in modal).
2. **Priority 2:** Non-empty single `selectedColor.image` URL (arrows and thumbnail strip hidden when `displayImages.length <= 1` in `ProductDetailModal.tsx:325, 357`).
3. **Priority 3:** Explicit `"Photography Unavailable"` / `ImageOff` placeholder naming `selectedColor.name` (`ProductDetailModal.tsx:260–283`, `ProductCard.tsx:67–75`, `CartDrawer.tsx:148–153`, `SearchModal.tsx:161–166`).
- **Prohibited Fallbacks:** `product.images` and other colourways' images are **never** accessed as fallback.
- **Index Reset & State Continuity (`ProductDetailModal.tsx:184–214`):** Switching colourway (`handleSelectColor`) resets `selectedImageIndex` to `0`, clears `previousImageIndex` and transition timers, reconciles size availability, and **strictly preserves `quantity`**.

### 1.5 Product Names & Pricing Presentation (`format.ts`, `ProductCard.tsx`, `ProductDetailModal.tsx`)
- **Formatting Utility (`src/utils/format.ts:4–6`):** `formatPKR(amount)` outputs `` `Rs. ${Math.round(amount).toLocaleString('en-PK')}` ``.
- **PLP Card Display (`ProductCard.tsx:37, 186–198`):**
  - If `product.minPrice && product.maxPrice && product.minPrice !== product.maxPrice`, renders `"From Rs. X"`; otherwise renders `formatPKR(product.price)`.
  - Renders strike-through `product.salePrice` if present + `"PKR"` currency label.

### 1.6 Variant Pricing (`ProductDetailModal.tsx`, `App.tsx`, `mockData.ts`)
- **Formula (`ProductDetailModal.tsx:136`):**
  `const currentUnitPrice = (product.variantPrices && product.variantPrices[selectedSize]) || product.price;`
- **Propagation to Cart (`ProductDetailModal.tsx:216–220`, `App.tsx:133–167`):** `onAddToCart(product, selectedColor, selectedSize, quantity, currentUnitPrice)` stores explicit `unitPrice` on `CartItem` keyed by `` `${product.id}-${color.name}-${size}` `` (`App.tsx:143`), keeping distinct sizes or colours of the same product isolated as separate cart lines.
- **Dynamic Price Rendering on Size Buttons (`ProductDetailModal.tsx:496, 524–530`):** Each size button displays `variantPrices[size]` when available or `"Sold Out"` when unavailable.

### 1.7 Availability & Sold-Out States (`filterUtils.ts`, `ProductDetailModal.tsx`)
- **Pure Production Evaluator (`src/utils/filterUtils.ts:106–166`, `isSizeAvailable`):**
  1. Verifies size match via `normalizeText(s)` (`===` or `.startsWith`).
  2. Rejects product-level `product.unavailableSizes`.
  3. If `selectedColors` passed: checks matching colours in `product.colors` (`===` or `.includes`); returns `false` if product lacks any selected colour; returns `true` iff **at least one** matching colourway does **not** list that size in `product.colorUnavailableSizes[c.name]`.
  4. If no `selectedColors` passed: checks whether at least one colourway in `product.colors` has that size available.
- **Modal Sold-Out Behavior (`ProductDetailModal.tsx:119–130, 194–212, 501–583`):**
  - Computes `currentUnavailableSizes` for active colourway.
  - Unavailable size buttons are `disabled={true}`, styled at `opacity-50` with diagonal strike line and `"Sold Out"` label.
  - Switching to a colourway where `selectedSize` is sold out automatically falls back to the first available size for that colourway and displays a temporary notice (`sizeNotice`, 4.5s timeout); if all sizes are sold out, Add to Bag button locks (`disabled`) with `"Sold Out in <Color>"`.

### 1.8 Filtering & Sorting (`filterUtils.ts`, `CatalogView.tsx`)
- **4 Facet Groups (`filterUtils.ts:11–80`):**
  - `AVAILABLE_CATEGORIES` (`13` departments matching 167 SKUs)
  - `AVAILABLE_MATERIALS` (`17` fabric options)
  - `AVAILABLE_COLORS` (`15` canonical colour swatch filters)
  - `AVAILABLE_SIZES` (`9` bed sizes)
- **Combinatorial Logic (`productMatchesFilters`, `filterUtils.ts:171–212`):**
  - **OR** within each facet group (e.g., `Quilt Covers` OR `Fitted Sheets`; `Russet` OR `Olive`).
  - **AND** across active facet groups (e.g., Categories AND Materials AND Colours AND Sizes).
  - Size facet matching calls `isSizeAvailable(product, sz, filters.colors)` so unavailable size/colour pairs do **not** create false-positive matches.
- **Deterministic Sorting (`sortProducts`, `filterUtils.ts:217–234`):**
  - `featured` (prioritizes `isBestseller`), `price-low` (`minPrice || price` asc), `price-high` (`minPrice || price` desc), `rating` (desc) via `[...products].sort(...)` without mutating input.

### 1.9 Disjunctive Faceted Filter Counts (`computeFacetCounts`, `filterUtils.ts:240–294`)
- Implements true **disjunctive faceting**:
  - Category counts evaluate `productMatchesFilters(p, { ...filters, categories: [] })`.
  - Material counts evaluate `productMatchesFilters(p, { ...filters, materials: [] })`.
  - Colour counts evaluate `productMatchesFilters(p, { ...filters, colors: [] })`.
  - Size counts evaluate `productMatchesFilters(p, { ...filters, sizes: [] })` combined with `isSizeAvailable(p, s.value, filters.colors)`.
- Displayed dynamically across horizontal category pills (`CatalogView.tsx:307–328`), desktop dropdown options (`lines 372–586`), and mobile filter drawer (`lines 778–925`).

### 1.10 URL-Persistent Filters (`parseUrlFilters`, `serializeUrlFilters`, `CatalogView.tsx`, `App.tsx`)
- **Accepted Query Aliases (`parseUrlFilters`, `filterUtils.ts:325–417`):**
  - `category`, `fabric`/`material`, `color`/`colour`, `size`, `sort`, plus comma-separated lists and repeated parameters (`?color=Olive&color=Russet`), deduplicated via `normalizeText`, ignoring unknown/invalid colour/category/material/size values gracefully.
- **Canonical Serialization (`serializeUrlFilters`, `filterUtils.ts:430–488`):**
  - Deletes alias duplicates (`colour`, `material`), emits canonical `category`, `color`, `fabric`, `size`, `sort` (omitted when `'featured'`), sets `view=catalog` when facets/sort active, **and preserves unrelated parameters (`utm_campaign`, `ref`) and `#hash` fragments**.
- **History & Sync (`CatalogView.tsx:36–130`, `App.tsx:100–123, 224–245`):** Hydrates from URL on load, writes history via `window.history.pushState`, responds cleanly to `popstate` (browser Back/Forward), and preserves persistence across page reload.

### 1.11 Search Interactions (`SearchModal.tsx`, `Header.tsx`)
- Triggered from `Header.tsx` (desktop search icon button & mobile drawer button).
- Auto-focuses input (`inputRef`), closes on `Escape` or backdrop click, provides 6 quick-search chips (`Eve Linen`, `Darcy Corduroy`, `Jude Organic Cotton`, `Frankie Flannelette`, `Russet`, `Alex Stripe`), and filters `products` case-insensitively across `name`, `category`, `material`, `description`, and `colors[].name` (`SearchModal.tsx:44–55`).
- Renders strict 3-tier isolated thumbnails (`lines 147–168`) and opens `ProductDetailModal` with `product.colors[0]` on selection.

### 1.12 Quick-View / Product-Detail Interactions (`ProductCard.tsx`, `App.tsx`, `ProductDetailModal.tsx`)
- Clicking card image/title (`onSelectProduct`) or Quick View button (`onQuickView`) passes `(product, activeColor)` up to `App.tsx:247-250`, setting `selectedProduct` and `selectedProductColor` so `ProductDetailModal` opens directly on the hovered/selected colourway and valid initial available size (`ProductDetailModal.tsx:29–37, 53–84`).
- Also supports direct `?product=<id>` hydration in `App.tsx:82-86`.

### 1.13 Existing Mobile Filtering & Navigation (`CatalogView.tsx`, `Header.tsx`)
- **PLP Mobile Drawer (`CatalogView.tsx:608–616, 737–951`):** `button[data-testid="mobile-filter-open"]` (`lg:hidden`) opens right slide-over drawer (`data-testid="mobile-filter-drawer"`) containing Category, Fabric & Material, 2-column Colour Palette swatches, 2-column Size grid, Reset button (`data-testid="mobile-filter-reset"`), and `"View (N)"` close/apply CTA (`data-testid="mobile-filter-apply"`).
- **Header Mobile Drawer (`Header.tsx:637–851`):** Responsive `< lg` left drawer with search trigger, View All (`167`), Bed Studio link, collapsible category accordions (`>= 44px` hit targets), and Atelier links.

### 1.14 Product Catalogue & Image Data Relationships (`mockData.ts`, `products.ts`, `imageManifest.json`)
- **Three-Store Synchronized Architecture (Verified 100% Parity by `validate-catalogue.cjs`):**
  1. [src/data/mockData.ts](file:///d:/Morfe%20work/bedding%20website/src/data/mockData.ts): Runtime `PRODUCTS` array (`167` items, `263` colourways, `variantPrices`, `unavailableSizes`, `colorUnavailableSizes`).
  2. [src/data/products.ts](file:///d:/Morfe%20work/bedding%20website/src/data/products.ts): Canonical `SHEET_SOCIETY_PRODUCTS` (`CatalogProduct[]`, variant/SKU/origin metadata).
  3. [src/data/imageManifest.json](file:///d:/Morfe%20work/bedding%20website/src/data/imageManifest.json): Source ground truth (`167` handles, `926` ownership-audited image entries across `158` local `.jpg` files in `public/assets/sheetsociety-catalog/` + remote Shopify CDN URLs).

---

## 2. Protected Functionality Register (Regression Guard Checklist)

Every visual migration phase **must** keep the following contracts passing without modification to underlying logic:

| # | Protected Contract / Behavior | Primary Files & Symbols | Guarding Test Scripts |
|---|---|---|---|
| **P1** | **Catalogue Parity & Asset Integrity** (`167` products, `263` colourways, `158` local JPGs, `926` manifest assignments) | `src/data/mockData.ts` (`PRODUCTS`), `src/data/products.ts`, `src/data/imageManifest.json` | [validate-catalogue.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/validate-catalogue.cjs) (`3,302` checks) |
| **P2** | **Strict 3-Tier Colourway Image Isolation** (`gallery` -> `image` -> placeholder; `0` `product.images` fallback; index `0` reset on colour switch) | `ProductDetailModal.tsx` (`displayImages`), `ProductCard.tsx`, `CartDrawer.tsx`, `SearchModal.tsx`, `ShopTheLook.tsx`, `BedCanvasPreview.tsx` (`resolveLayerImage`) | [validate-catalogue.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/validate-catalogue.cjs), [test_components.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_components.cjs) (`28` tests), [test_gallery_isolation_unit.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_gallery_isolation_unit.cjs) (`27` tests), [test_client_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_client_interactions.cjs) (`28` CDP tests) |
| **P3** | **React Rules of Hooks Stability** (`ProductDetailModal` hooks execute unconditionally before early return) | `ProductDetailModal.tsx` (`lines 29–133`) | [validate-catalogue.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/validate-catalogue.cjs), [test_components.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_components.cjs), [test_client_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_client_interactions.cjs) |
| **P4** | **Swatch Hover Continuity -> Quick View & Dynamic Variant Pricing** | `ProductCard.tsx` (`activeColor`, `hoverColor`), `ProductDetailModal.tsx` (`currentUnitPrice`), `format.ts` | [test_phase3_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase3_interactions.cjs) (`35` CDP tests) |
| **P5** | **Colour-Specific Availability, Sold-Out Gating & Cross-Colour Size Fallback** | `filterUtils.ts` (`isSizeAvailable`), `ProductDetailModal.tsx` (`handleSelectColor`), `BedLayerAccordion.tsx` | [test_phase3_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase3_interactions.cjs), [test_filter_utils_unit.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_filter_utils_unit.cjs) |
| **P6** | **Disjunctive Faceted Filtering, Sorting & URL Query/`#hash` Persistence (`popstate` & Reload)** | `filterUtils.ts` (`parseUrlFilters`, `serializeUrlFilters`, `productMatchesFilters`, `sortProducts`, `computeFacetCounts`), `CatalogView.tsx`, `App.tsx` | [test_filter_utils_unit.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_filter_utils_unit.cjs) (`60` unit tests), [test_phase5_filters.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase5_filters.cjs) (`66` CDP tests) |
| **P7** | **Mega-Menu Traversal, 13 Category Routes, Category Pills, Mobile `>= 44px` Touch Targets & Responsive Viewports** | `Header.tsx`, `CategoryStrip.tsx`, `EditorialVignettes.tsx`, `CatalogView.tsx` | [test_phase4_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase4_interactions.cjs) (`117` CDP tests) |
| **P8** | **Composite Cart Line Keys (`productId-colorName-size`) & Shipping/Subtotal Math** | `App.tsx` (`handleAddToCart`), `CartDrawer.tsx` | [test_client_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_client_interactions.cjs), [test_phase3_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase3_interactions.cjs), [test_components.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_components.cjs) |
| **P9** | **Bed Studio Phase 6.1.1 Defaults, Sizing Cascade, SVG Hex Mapping & Disabled Phase 6.2 CTA** | `src/components/BedStudio/*` | [test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) (`51` CDP tests) |

### Testing Coverage & Assumptions Note
- **Verified Fact:** TypeScript compilation (`npx tsc --noEmit`) and all 4 non-mutating test/validator scripts (`validate-catalogue.cjs`, `test_components.cjs`, `test_filter_utils_unit.cjs`, `test_gallery_isolation_unit.cjs`) passed cleanly during audit preparation (`3,417` checks + `tsc`).
- **Known Coverage Gaps Identified:**
  1. [validate-catalogue.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/validate-catalogue.cjs) scans `fs.readdirSync('src/components')` non-recursively, omitting `src/components/BedStudio/*.tsx`.
  2. [test_phase4_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase4_interactions.cjs) Test 04 asserts hardcoded `"MORFE"` brand text, and [test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) Test 03 asserts `text-olive-ink` active utility class — both tests will require coordinated selector/brand text updates when Loomhouse branding replaces MORFE in Phase 1C+.
  3. CDP browser suites (`test_client_interactions.cjs`, `test_phase3_interactions.cjs`, `test_phase4_interactions.cjs`, `test_phase5_filters.cjs`, `test_phase6_bed_studio.cjs`) were **not** executed during Phase 1B to keep tracked JSON result files untouched.
