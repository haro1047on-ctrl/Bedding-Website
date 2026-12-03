# LOOMHOUSE — PHASE 0: EXISTING REPOSITORY AUDIT & MIGRATION ASSESSMENT

**Project Target Brand:** Loomhouse — `TEXTILES | HOME | LIVING`  
**Audit Subject Repository:** `haro1047on-ctrl/Bedding-Website` (previously **MORFE — The Quiet Atelier**, and earlier **SEREIN Atelier**)  
**Active Branch Audited:** `feature/phase-6-bed-builder`  
**Current HEAD Commit:** `a32105523e3be01dd87a35b3cc81c20fad543776`  
**Audit Date:** 2026-11-30  
**Audit Mode:** Strictly Read-Only Repository Investigation (Zero Implementation Changes)  

---

## 1. Executive Summary

This Phase 0 audit evaluates the existing bedding e-commerce storefront codebase (`haro1047on-ctrl/Bedding-Website`) to establish a factual baseline before migrating the project from **MORFE — The Quiet Atelier** to **Loomhouse — TEXTILES | HOME | LIVING**, aligned with [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) and guided structurally/functionally by Sheet Society (`https://sheetsociety.com/`).

### Key Conclusions
1. **Strong Reusable Engineering Core:** The codebase contains mature, production-tested React 18 / TypeScript 5 / Vite 5 / Tailwind CSS 3 infrastructure across 167 catalogue products, 263 colourways, 3-tier strict colourway image isolation, dynamic variant pricing (`variantPrices`), variant/colourway availability checks (`isSizeAvailable`), disjunctive faceted filtering with URL query persistence (`filterUtils.ts` + `CatalogView.tsx`), multi-column mega-menu navigation (`Header.tsx`), interactive hotspot lookbook (`ShopTheLook.tsx`), and slide-over cart management (`CartDrawer.tsx`).
2. **Phase 6 Status (Bed Studio):** Phase 6.1 and Phase 6.1.1 compliance corrections are committed (`ad591fc`, `a321055`), delivering an interactive 5-layer configurator (`src/components/BedStudio/*`) with 3 active default layers, 2 optional layers disabled by default, SVG architectural preview, isolated photo deck, and no premature cart bundle logic. Phase 6.2 (bundle cart addition, suite discounts, Shop the Look batch cart) has **not** started.
3. **Current Working-Tree Anomaly:** The working tree is **not clean**. There is an uncommitted modification in [scripts/test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) (reverting Test 27 from `pillowcases` to `blanket`) and an untracked [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf). No Loomhouse code migration exists anywhere in `src/`, `index.html`, or `tailwind.config.js`.
4. **Critical Pre-Migration Gaps & Technical Debt Discovered:**
   - **Pending Brand Assets (Hard Gate for Phase 1 Execution):** Original editable **Loomhouse** wordmark and monogram vector files (`.svg`/`.ai`/`.eps`) are not supplied. Neither **Acros** nor **Helvetica Neue** font files exist in `public/fonts/` or locally on the system, and `Loom house branding.pdf` does not specify heading-vs-body font assignment.
   - **Legacy Triple-Brand Drift:** Alongside `MORFE`, the codebase still contains leftover `SEREIN Atelier` brand references ([src/App.tsx](file:///d:/Morfe%20work/bedding%20website/src/App.tsx), [src/components/SizeGuideModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SizeGuideModal.tsx), [src/components/FabricCareModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/FabricCareModal.tsx), [src/components/ArticleModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ArticleModal.tsx), [package.json](file:///d:/Morfe%20work/bedding%20website/package.json)) and Sheet Society-derived brand/policy copy (`Certified B Corp`, `30-day returns`, `3-year warranty`, `100-night sleep trial`, `Melbourne & Lahore`).
   - **Code Defects & Styling Drift:** `SizeGuideModal.tsx` contains a React Rules of Hooks violation (`useState` called after conditional `if (!isOpen) return null`); `Footer.tsx` contains 7 dead anchor links (`#shipping`, `#returns`, `#warranty`, `#faq`, `#privacy`, `#terms`, `#accessibility`); several components reference undefined Tailwind classes (`bg-sand-subtle`, `rounded-xs`, `shadow-2xs`, `backdrop-blur-xs`); `BestsellersGrid.tsx` is orphaned dead code; and `validate-catalogue.cjs` does not scan `src/components/BedStudio/`.

---

## 2. Repository and Git Status

Inspection executed via read-only Git commands (`git status`, `git branch -a`, `git log -n 10 --oneline`, `git show --stat a321055 ad591fc`):

- **Repository Root:** `d:\Morfe work\bedding website`
- **Remote Origin:** `https://github.com/haro1047on-ctrl/Bedding-Website.git`
- **Current Branch:** `feature/phase-6-bed-builder` (up to date with `origin/feature/phase-6-bed-builder`)
- **Current HEAD Commit:** `a32105523e3be01dd87a35b3cc81c20fad543776` (`fix(phase6.1): correct scope boundaries, default layers, and verify 51-assertion test suite`)
- **Local Branches:** `feature/phase-3-product-variants-dynamic-pricing`, `feature/phase-4-homepage-mega-menu`, `feature/phase-5-plp-faceted-filtering`, `feature/phase-6-bed-builder` (active), `main`
- **Remote Branches:** `origin/HEAD -> origin/main`, `origin/feature/phase-3-product-variants-dynamic-pricing`, `origin/feature/phase-4-homepage-mega-menu`, `origin/feature/phase-5-plp-faceted-filtering`, `origin/feature/phase-6-bed-builder`, `origin/main`

### Answers to Required Git & Phase Determinations
1. **Does the current branch contain Phase 6 work?** **Yes.** Commit `ad591fce4bc2878d33ae651e69de1398b349f2b2` introduced `src/components/BedStudio/*` (5 files), `BedStudioView` routing in `src/App.tsx`, header/drawer links in `src/components/Header.tsx`, and `scripts/test_phase6_bed_studio.cjs`.
2. **Was Phase 6.1 implemented?** **Yes.** The foundational 5-layer configurator, presets, vector canvas preview, isolated photography deck, independent layer sizing, and disabled cart CTA were implemented in `ad591fc`.
3. **Were Phase 6.1.1 compliance corrections performed?** **Yes.** Commit `a32105523e3be01dd87a35b3cc81c20fad543776` set optional layers (`flatSheet`, `blanket`) to `enabled: false` by default (3 of 5 active), removed premature suite-total pricing and unapproved express delivery text from `BedStudioSummaryBar.tsx`, added `incompatible-size-notice` in `BedLayerAccordion.tsx`, added `photography-placeholder` test ID in `BedCanvasPreview.tsx`, and expanded `BedSize` union types in `src/types/index.ts`.
4. **Was Phase 6.2 or other work started?** **No.** `handleAddBundleToCart`, bundle discount logic, cart grouping, and Shop the Look batch-to-bag functionality do not exist anywhere in `src/`.
5. **Does the current working tree contain uncommitted changes?** **Yes.**
   - **Modified (unstaged):** [scripts/test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) — two formatting brace changes and Test 27 changed from targeting `div[data-layer-accordion="pillowcases"]` back to `div[data-layer-accordion="blanket"]`. (Note: under King master size, the default blanket `rory-washed-cotton-bed-cover-mahogany` includes `King`, so `incompatible-size-notice` does not mount for Blanket under King.)
   - **Untracked:** [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf).
6. **Is current HEAD based on the expected previous implementation?** **Yes.** Recent ancestry runs cleanly through `4d6144e` (Phase 5 baseline) -> `ad591fc` (Phase 6.1) -> `a321055` (Phase 6.1.1).
7. **Does any existing Loomhouse migration-related work exist?** **No.** Aside from the untracked [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf), zero Loomhouse branding, palette hexes (`#EBDEC7`, `#C8BAAF`, `#2C1F16`), wordmark/monogram assets, or `Acros`/`Helvetica Neue` font declarations exist in the codebase.

---

## 3. Actual Technology Stack

Verified directly from [package.json](file:///d:/Morfe%20work/bedding%20website/package.json), [vite.config.ts](file:///d:/Morfe%20work/bedding%20website/vite.config.ts), [tsconfig.json](file:///d:/Morfe%20work/bedding%20website/tsconfig.json), and [tailwind.config.js](file:///d:/Morfe%20work/bedding%20website/tailwind.config.js):

| Layer | Package / Tool | Declared Version / Config | Actual Implementation Notes |
|---|---|---|---|
| **UI Runtime** | `react`, `react-dom` | `^18.3.1` | Functional components with hooks (`useState`, `useEffect`, `useMemo`, `useRef`, `useCallback`). No Context API or external state library. |
| **Language** | `typescript` | `^5.4.5` (`strict: true`, `noEmit: true`) | Strict TS compiled cleanly during audit (`npx tsc --noEmit` exit `0`). |
| **Bundler / Dev Server** | `vite`, `@vitejs/plugin-react` | `^5.3.1` / `^4.3.1` | `base: './'`, dev port `3000`. |
| **Styling** | `tailwindcss`, `postcss`, `autoprefixer` | `^3.4.4` / `^10.4.19` / `^10.4.38` | Custom theme tokens in `tailwind.config.js` + `@font-face` rules in `src/index.css`. |
| **Icons** | `lucide-react` | `^1.16.0` | Used throughout UI for UI chrome, cart, chevrons, `ImageOff` placeholders. |
| **Routing / State** | Native Browser History API | `URLSearchParams`, `pushState`, `popstate` | Zero third-party router (`react-router-dom` is not installed). |
| **Testing Runtime** | Node.js + Chrome DevTools Protocol (`cdp`) + `esbuild` | Native Node HTTP/WebSocket + `esbuild` CJS transform | Test scripts reside in `scripts/*.cjs`; not wired into `package.json` `scripts`. |

---

## 4. Existing Project Architecture

### 4.1 Application Structure
- **Entry Point:** [index.html](file:///d:/Morfe%20work/bedding%20website/index.html) -> [src/main.tsx](file:///d:/Morfe%20work/bedding%20website/src/main.tsx) -> [src/App.tsx](file:///d:/Morfe%20work/bedding%20website/src/App.tsx).
- **Routing & View Switching (`src/App.tsx`):** Three top-level views controlled by React state (`activeView: 'home' | 'catalog' | 'builder'`) hydrated from `window.location.search`:
  - `?view=builder` -> `BedStudioView`
  - `?view=catalog` or any filter query param (`category`, `color`, `colour`, `fabric`, `material`, `size`, `sort`) -> `CatalogView`
  - Default -> 10-section homepage composition (`Hero`, `CategoryStrip`, `AtelierManifesto`, `BestsellersRail`, `EditorialVignettes`, `MaterialStory`, `ShopTheLook`, `QualityTrust`, `ReviewsSection`, `JournalSection`, `Newsletter`).
  - Also supports `?product=<id>` and `?cart=true` deep-link modal/drawer hydration on mount, plus `window.location.hash` scrolling and `popstate` synchronization.
  - **Architectural Defect Found:** `handleScrollToSection` (`App.tsx:252`) sets `activeView('home')` without clearing catalog/builder query params or pushing history state, unlike `handleNavigateHome` (`App.tsx:186`).
- **Global State (`src/App.tsx`):** Zero React Context providers or Redux/Zustand stores. All state (`activeView`, `catalogCategory`, `cartItems`, modals `cartOpen`/`searchOpen`/`sizeGuideOpen`/`careGuideOpen`, `selectedProduct`, `selectedProductColor`, `selectedArticle`, `toastMessage`) lives in `App` and flows via props. Cart state is ephemeral in-memory (`useState<CartItem[]>([])` — lost on reload).
- **Shared Layout Components:** [Header.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Header.tsx) (fixed top announcement bar + responsive nav + 5-column desktop mega-menu + mobile slide-over drawer) and [Footer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Footer.tsx) (desktop 4-section grid + mobile accordion links + newsletter form).

### 4.2 Branding & Styling Architecture
- **Logos:** Text-only `MORFE` spans (`font-sans font-bold uppercase tracking-[0.26em]`) in `Header.tsx` (desktop top bar + mobile drawer) and `Footer.tsx`. Favicon in `index.html` is an inline SVG wave glyph (`∿`) in `#49372F`. **Zero SVG/image wordmark or monogram assets exist.**
- **Colour System (`tailwind.config.js` & `src/index.css`):**
  - Core tokens mix light ground (`porcelain: #fbf9f6`, `chalk: #ffffff`), neutral tans (`oat: #D8CBB8`, `oat-light: #EAE4DA`, `oat-stone: #E2D9CC`), pure black (`umber: #000000`, `charcoal: #000000` despite the semantic name `umber`), muted green (`olive-ink: #596451`), red/brown (`terracotta: #bc3636`, `clay-rose: #B77F70`), Slate (`dusk-blue: #71818A`), border grey (`sand-border: #e5e5e5`), and Sheet Society-inspired lime banner (`ss-banner: #E6EFB4`, `ss-banner-text: #4B262B`).
  - **Inconsistent Hardcoded Overrides:** Many components (`ProductCard.tsx`, `CatalogView.tsx`, `ProductDetailModal.tsx`, `AtelierManifesto.tsx`, `QualityTrust.tsx`, `Header.tsx`, `Footer.tsx`) bypass semantic tokens and hardcode `#000000`, `#fbf9f6`, `#e5e5e5`, `#f4f2ec`, `#1b1b1b`, `#E6EFB4`, `#4B262B`. `index.css` also retains an older brown hover colour `#49372F` on the custom scrollbar.
  - **Undefined Tailwind Classes Observed:** `bg-sand-subtle/...`, `rounded-xs`, `shadow-2xs`, and `backdrop-blur-xs` are used across `BedCanvasPreview.tsx`, `BedLayerAccordion.tsx`, `BedPresetStrip.tsx`, `BedStudioSummaryBar.tsx`, `CatalogView.tsx`, and `Header.tsx`, but none are defined in `tailwind.config.js` or Tailwind v3.4.4.
- **Typography (`src/index.css`, `tailwind.config.js`, `public/fonts/`, `index.html`):**
  - `public/fonts/` contains 5 fonts: `basis-grotesque-regular-pro.otf`, `basis-grotesque-medium-pro.otf`, `basis-grotesque-bold-pro.otf`, `awesome-serif-var-vf.ttf`, `basic-bradfordLL-regular.otf`.
  - `index.html` unnecessarily loads Google Fonts `Cormorant Garamond` and `DM Sans` (unused by Tailwind/CSS).
  - Components split between `font-grotesque`/`font-sans` (`Basis Grotesque`) and `font-awesome`/`font-serif` (`AwesomeSerifVAR` / `BradfordLLRegular`).
  - **Neither `Acros` nor `Helvetica Neue` is present anywhere in `public/fonts/` or `C:\Windows\Fonts`.**
- **UI Primitives (Buttons, Cards, Modals, Drawers):**
  - Style drift exists between crisp square/atelier styles (`CartDrawer.tsx`, `SearchModal.tsx`, `MaterialStory.tsx`, `EditorialVignettes.tsx`) and newer pill-rounded black CTA / `#e5e5e5` border styles (`Hero.tsx`, `CatalogView.tsx`, `ProductCard.tsx`, `ProductDetailModal.tsx`, `AtelierManifesto.tsx`).
  - Breakpoints follow standard Tailwind defaults (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`). Note desktop nav switches to mobile drawer below `lg` (`1024px`).

### 4.3 Catalogue & Data Layer
- **Files:** [src/data/mockData.ts](file:///d:/Morfe%20work/bedding%20website/src/data/mockData.ts) (canonical runtime export `PRODUCTS`, `BEDROOM_LOOKS`, `REVIEWS`, `JOURNAL_ARTICLES`, `MATERIAL_SPECS`, `FABRIC_CARE_GUIDES`, `SIZE_GUIDES`), [src/data/products.ts](file:///d:/Morfe%20work/bedding%20website/src/data/products.ts) (`SHEET_SOCIETY_PRODUCTS`), [src/data/imageManifest.json](file:///d:/Morfe%20work/bedding%20website/src/data/imageManifest.json), [src/data/raw_sheetsociety_products.json](file:///d:/Morfe%20work/bedding%20website/src/data/raw_sheetsociety_products.json), and provenance JSONs.
- **Scale & Structure:** **167 products** across **13 active categories** (with 17 materials, 15 colour families, 9 filter sizes), **263 colourways**, **158 local image assets** in `public/assets/sheetsociety-catalog/` + `sheetsociety-features/` + `sheetsociety-usps/`, plus remote Shopify CDN references in `imageManifest.json` (`cdn.shopify.com/...`). All pricing is in **PKR (Rs.)** with `variantPrices` populated for variant sizing and `unavailableSizes` / `colorUnavailableSizes` for stock gating.
- **Client Migration Impact:** Because all 167 items, categories, fabrics, colourways, editorial specs, and images are derived from Sheet Society (`sheetsociety-catalog`, `Eve Linen`, `Darcy Corduroy`, `Eden Cotton`, etc.) with synthetic PKR demo pricing, the client must clarify whether this product catalogue is permanent placeholder data, permanent product inventory, or being replaced by Loomhouse's real SKU catalogue.

### 4.4 Shopping & Filtering Functionality
- **Product Listing, Sorting & Filtering:** [CatalogView.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CatalogView.tsx) + [filterUtils.ts](file:///d:/Morfe%20work/bedding%20website/src/utils/filterUtils.ts). Functional, pure, URL-persistent, disjunctive facet counting, alias-normalized (`color`/`colour`, `fabric`/`material`).
- **Search:** [SearchModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SearchModal.tsx). Client-side live text substring search across `name`, `category`, `material`, `description`, and `colors[].name`; includes isolated 3-tier thumbnail resolution and `ImageOff` fallback. Hardcoded quick-search chips include Sheet Society material names (`Eve Linen`, `Darcy Corduroy`, `Alex Stripe`).
- **Product Details:** [ProductDetailModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductDetailModal.tsx). Modal overlay (not dedicated route/page). Functional 3-tier colourway gallery slider, dynamic size pricing, unavailable size strike-through/disablement, cross-colourway size fallback with user notice banner, and add-to-cart feedback.
- **Cart, Quantity, Shipping & Promo Codes:** [CartDrawer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CartDrawer.tsx) + [format.ts](file:///d:/Morfe%20work/bedding%20website/src/utils/format.ts). Slide-over bag with deterministic line key `${product.id}-${color.name}-${size}`, free shipping meter (`Rs. 15,000` threshold, `Rs. 800` flat fee below), hardcoded promo code `ATELIER10` (10% off), and isolated single thumbnail.
- **Checkout:** **Stubbed only** — `handleCheckout` (`src/App.tsx:181-183`) triggers `window.alert('Thank you for exploring SEREIN Atelier!...')`. Zero order capture, form, API, or payment integration.

### 4.5 Additional Functionality & Orphaned Code
- **Shop the Look (`ShopTheLook.tsx`):** Functional 3-look horizontal slide showcase with interactive coordinate hotspots, desktop tooltips, mobile docked bottom card, and strict 3-tier product thumbnails. *Limitation:* No batch "Add Entire Look to Cart" action; clicking a hotspot opens single-product modal.
- **Bed Studio (`src/components/BedStudio/*`):** Functional Phase 6.1.1 foundation (detailed in Section 11).
- **Editorial & Support Modals:** `Hero`, `CategoryStrip`, `AtelierManifesto`, `BestsellersRail`, `EditorialVignettes`, `MaterialStory`, `QualityTrust`, `ReviewsSection`, `JournalSection`, `Newsletter` (local UI confirmation only, no backend API), `SizeGuideModal`, `FabricCareModal`, `ArticleModal`.
- **Orphaned / Unused File:** [BestsellersGrid.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BestsellersGrid.tsx) is not imported anywhere and uses obsolete category tabs (`'Duvet Covers'`, `'Sheets & Sets'`, `'Quilts & Comforters'`, `'Blankets & Throws'`) that return 0 matches against `PRODUCTS`.
- **Backend / External Integrations:** **None.** 100% static client-side SPA.

---

## 5. Current Feature Inventory

| # | Feature | Location | State / Completeness |
|---|---|---|---|
| 1 | 3-Slide Campaign Hero Carousel (auto-advance, swipe, keyboard) | [Hero.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Hero.tsx) | Functional |
| 2 | Fixed Announcement Bar & Transparent-to-Solid Header | [Header.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Header.tsx) | Functional |
| 3 | 5-Column Desktop Mega-Menu + Hover Bridge + Mobile Drawer | [Header.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Header.tsx) | Functional |
| 4 | Category Discovery Pill Strip & Asymmetrical Category Grid | [CategoryStrip.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CategoryStrip.tsx) | Functional |
| 5 | Engineered Feature Grid ("4 Construction Details") + Banner | [AtelierManifesto.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/AtelierManifesto.tsx) | Functional (static data) |
| 6 | Bestsellers Horizontal Carousel with Category Tabs | [BestsellersRail.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BestsellersRail.tsx) | Functional |
| 7 | Bestsellers 4-Column Grid | [BestsellersGrid.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BestsellersGrid.tsx) | **Unused / Obsolete** |
| 8 | Editorial Vignettes ("The Texture Edit" & "3 Foundation Layers") | [EditorialVignettes.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/EditorialVignettes.tsx) | Functional |
| 9 | Material Science Tabs & Fabric Comparison Matrix | [MaterialStory.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/MaterialStory.tsx) | Functional (note initial tab id `'flax-linen'` mismatches `'eve-linen'`, falls back to index `0`) |
| 10 | Interactive Shop the Look Slider with Hotspots | [ShopTheLook.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ShopTheLook.tsx) | Functional (no bundle-to-bag) |
| 11 | Trust Pillars Grid (Shipping, Dispatch, Guarantee, B Corp) | [QualityTrust.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/QualityTrust.tsx) | Functional (Sheet Society policy/USP copy) |
| 12 | Customer Reviews Grid | [ReviewsSection.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ReviewsSection.tsx) | Functional (3 static mock reviews) |
| 13 | Editorial Journal & Article Reader Modal | [JournalSection.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/JournalSection.tsx), [ArticleModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ArticleModal.tsx) | Functional (static mock articles) |
| 14 | Newsletter Signup (Homepage & Footer) | [Newsletter.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Newsletter.tsx), [Footer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Footer.tsx) | UI-only stub (no persistence/API) |
| 15 | Faceted PLP Grid, Dropdowns, Chips, Mobile Filter Drawer & URL Sync | [CatalogView.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CatalogView.tsx), [filterUtils.ts](file:///d:/Morfe%20work/bedding%20website/src/utils/filterUtils.ts) | Functional & Tested |
| 16 | Live Catalogue Search Modal | [SearchModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SearchModal.tsx) | Functional |
| 17 | Product Detail Modal (Gallery, Colourways, Variant Pricing, Stock) | [ProductDetailModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductDetailModal.tsx) | Functional |
| 18 | Slide-Over Cart Drawer (Free Shipping Meter, `ATELIER10`, Line Isolation) | [CartDrawer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CartDrawer.tsx) | Functional (ephemeral state) |
| 19 | Bed Studio Interactive Configurator (Phase 6.1.1) | [src/components/BedStudio/*](file:///d:/Morfe%20work/bedding%20website/src/components/BedStudio/BedStudioView.tsx) | Functional Preview (Cart CTA disabled) |
| 20 | Size Guide & Fabric Care Modals | [SizeGuideModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SizeGuideModal.tsx), [FabricCareModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/FabricCareModal.tsx) | **Defective** (`SizeGuideModal` hook rule violation + US sizes + SEREIN copy) |
| 21 | Checkout / Customer Account / Informational Pages / SEO | — | **Stubbed (`alert`) or Missing** |

---

## 6. Existing Functionality and Reusability Assessment

1. **Directly Reusable Core Logic (`src/utils/filterUtils.ts`, `src/types/index.ts`, `src/utils/format.ts`):** Pure TypeScript domain logic for disjunctive facet filtering, availability reconciliation, canonical URL parsing/serialization, and currency formatting requires zero structural rewrite; only currency/shipping constants (`FREE_SHIPPING_THRESHOLD_PKR`) and optional brand-aligned colour/fabric taxonomies need client confirmation.
2. **Reusable Interactive Shells Requiring Restyling (`CatalogView.tsx`, `ProductCard.tsx`, `ProductDetailModal.tsx`, `CartDrawer.tsx`, `SearchModal.tsx`, `ShopTheLook.tsx`, `BedStudio/*`):** Their interaction state machines, accessibility attributes, and 3-tier colourway image resolvers are sound and should be preserved while migrating CSS/Tailwind tokens, fonts, and brand copy to Loomhouse.
3. **Require Architectural Reconsideration (`App.tsx` Routing & Modals vs Standalone Pages):**
   - `App.tsx` currently mounts PDP (`ProductDetailModal`), Search (`SearchModal`), Size Guide, Care Guide, and Journal Articles exclusively as modals, and uses `?view=catalog` / `?view=builder` query routing. Clean semantic paths (`/collections/...`, `/products/...`, `/pages/...`) or formal SPA routing should be evaluated for SEO and Sheet Society parity.
   - `Footer.tsx` anchors (`#shipping`, `#returns`, `#warranty`, `#faq`, `#privacy`, `#terms`, `#accessibility`) and `Header.tsx` mega-menu policy blocks (`Sleep Trial: 100 nights`) require real target pages/modals or removal if unconfirmed by Loomhouse.
4. **Discard or Repair Before/During Migration:**
   - Remove [BestsellersGrid.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BestsellersGrid.tsx) (unused, stale taxonomy).
   - Fix hook execution order in [SizeGuideModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SizeGuideModal.tsx) and unify its dimensions with `SIZE_GUIDES` in `mockData.ts` (AU/PK cm metrics matching product data).
   - Fix `MaterialStory.tsx` initial `activeMaterialId` (`'flax-linen'` -> `'eve-linen'`, line 10) and `App.tsx` `handleScrollToSection` URL state cleanup.

---

## 7. Loomhouse Branding Migration Assessment (Mandatory Brand Compliance Gate)

### 7.1 Authoritative Specification from `Loom house branding.pdf`
All 4 pages of [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) were directly inspected:
- **Page 1 (Primary Identity Lockup):** Full centered lockup displaying the custom **Loomhouse** wordmark with flowing woven ligature strokes (`o-o` continuity loop and sweeping descender under `h-o-u-s-e`) above tracked uppercase descriptor `TEXTILES  |  HOME  |  LIVING` in Deep Brown (`#2C1F16`).
- **Page 2 (Logo Design System):** Defines two distinct logo components: (1) **WORDMARK** (`Loomhouse`) and (2) **MONOGRAM** (interwoven twin-loop continuity emblem). Explicitly notes: *"The Loomhouse identity is built around connection and continuity. The flowing letterforms and interwoven details subtly reflect the idea of weaving, while the refined typography keeps the brand feeling elegant, timeless, and contemporary."*
- **Page 3 (Colour Palette & Typography):**
  - **Exact Hex Palette:** Warm Beige `#EBDEC7`, Muted Taupe `#C8BAAF`, Deep Brown `#2C1F16`.
  - **Specified Typefaces:** **Acros** (shown in `ACROS` / `ABC`, high-contrast sculptural display serif with teardrop/woven curves matching the wordmark) and **Helvetica Neue** (shown in `Helvetica Neue` / `AaBbCc`, clean grotesque sans-serif).
  - **Unspecified Assignment:** Page 3 does **not** formally declare which font is reserved exclusively for headings vs body text. Based on visual hierarchy on Pages 1–3, using **Acros** for display/headings and **Helvetica Neue** for body/UI is a design proposal requiring client confirmation — **not** an established rule in the PDF.
- **Page 4 (Visual Identity & Application Board):** Shows physical material moodboard: warm beige surfaces (`#EBDEC7`) in quiet organic daylight shadows, woven natural taupe textiles (`#C8BAAF`), deep chocolate brown brand blocks (`#2C1F16`) reversing the wordmark and monogram in Warm Beige (`#EBDEC7`), woven fabric labels, cotton ribbon trims, debossed/embossed heavy cardstock, and minimal tonal packaging boxes. **Zero bright/saturated hues (no `#E6EFB4` lime, no `#bc3636` red terracotta, no `#596451` green, no stark `#000000` black as brand base) appear on the board.**

### 7.2 Typography & Logo Asset Availability Audit
- **Logo Assets:** No `.svg`, `.ai`, `.eps`, or transparent `.png` Loomhouse wordmark or monogram files exist in `public/` or `src/`. Because Page 2 & mandatory brand rules prohibit approximating or inventing replacements from typed text or generic icons, **original editable vector logo assets are a hard blocker for Phase 1 logo implementation**.
- **Font Availability (`Acros` & `Helvetica Neue`):**
  - Repository `public/fonts/`: Contains only `AwesomeSerifVAR`, `BradfordLLRegular`, and `Basis Grotesque Pro` (`Regular`, `Medium`, `Bold`). Neither `Acros` nor `Helvetica Neue` exists in the repo.
  - Local system (`C:\Windows\Fonts`): Checked via `Get-ChildItem`; neither `Acros` nor `Helvetica Neue` is installed locally.
  - Licensing note: Both **Acros** (commercial display serif) and **Helvetica Neue** (commercial Linotype typeface) are proprietary fonts requiring valid webfont licenses (`.woff2`) supplied or approved by the client before web bundling/deployment.

### 7.3 Brand Compliance Gate Across All Interface Areas

| Website Area | 1. Current Branding | 2. Required Loomhouse Branding Change | 3. Supporting PDF Requirement | 4. Blocked by Missing Assets? | 5. Future Validation Method |
|---|---|---|---|---|---|
| **Header** | Plain bold uppercase text `MORFE`; `#E6EFB4`/`#4B262B` lime ticker (`MORFE Atelier`); `Est. 2026 · Melbourne & Lahore` | Replace `MORFE` text with official **Loomhouse** wordmark (`+ TEXTILES \| HOME \| LIVING` lockup where appropriate); migrate lime ticker/header solid fill `#fbf9f6` + `#000000` ink to `#EBDEC7`, `#C8BAAF`, `#2C1F16` palette & Loomhouse typography; remove `Melbourne & Lahore` / `MORFE` copy | Pages 1–2 (Wordmark + Descriptor), Page 3 (Palette & Type), Page 4 (Beige/Taupe/Deep Brown tone) | **Yes — Blocked** by pending editable **Wordmark SVG** & **Acros / Helvetica Neue** font files | DOM asset verification (`svg`/`img` natural dimensions, zero typed fallback text), computed `color`/`backgroundColor` hex assertions, zero `MORFE`/`SEREIN` strings |
| **Footer** | Dark `#1b1b1b` canvas; `MORFE` bold sans text; `concierge@morfe.com`; `© MORFE`; `#E6EFB4` accent; `Certified B Corp` | Shift background from generic `#1b1b1b` to Deep Brown `#2C1F16` with Warm Beige `#EBDEC7` and Muted Taupe `#C8BAAF` ink/borders (matching Page 4 dark applications); integrate official Loomhouse wordmark & monogram; replace email/copyright/copy | Page 2 (Monogram + Wordmark), Page 3 (`#2C1F16` & `#EBDEC7` & `#C8BAAF`), Page 4 (Dark chocolate blocks w/ `#EBDEC7` marks) | **Yes — Blocked** by pending **Wordmark/Monogram SVGs**, **Fonts**, and official client email/legal/policy copy | CDP visual & computed style check (`rgb(44, 31, 22)` bg, `rgb(235, 222, 199)` ink), link validation, brand string scan |
| **Homepage** | Porcelain (`#fbf9f6`), `#000000` black, `#E6EFB4` lime banner, `#bc3636` terracotta accents, Awesome Serif + Basis Grotesque | Restyle global surface, text contrast, section rhythm, and editorial tone around Warm Beige `#EBDEC7`, Muted Taupe `#C8BAAF`, Deep Brown `#2C1F16` (plus approved neutral/photo-preserving whites if approved); apply Loomhouse story & copy | Page 3 (Palette & Type), Page 4 (Organic quiet beige/taupe textile atmosphere, understated product framing) | **Partial** — Palette/copy changes need **Fonts** & **Brand Copy**; structural layout is unblocked | Full-page screenshot audit across viewports, CSS token audit, contrast ratio checks (WCAG AA between `#2C1F16` & `#EBDEC7`) |
| **Navigation** | Desktop secondary bar (`Bedding`, `Bed Studio [New in #bc3636]`, `Fabrics`, `Story`, `Care & Sizing`, `Journal`); `olive-ink` `#596451` active states | Replace `#596451` active indicators & `#bc3636` `"New"` badge; restyle 5-column mega-menu and hover states in `#EBDEC7`/`#C8BAAF`/`#2C1F16`; update mega-menu editorial card (`Atelier Edit` -> Loomhouse copy) | Page 3 (Strict 3-colour palette, no bright saturated accents), Page 4 (Restrained luxury finish) | **Partial** — Typography depends on **Fonts**; structure is ready | CDP mega-menu hover/click suite verifying updated computed tokens and active link states |
| **Product Cards** | White (`#ffffff`) card, `#e5e5e5` border, `#f4f2ec` image frame, `#000000` text & Bestseller pill, `#596451` New pill, hover Quick View button | Restyle borders (`#C8BAAF`), card surface (`#EBDEC7` tint or neutral approved card surface), ink (`#2C1F16`), badges (`#2C1F16` / `#C8BAAF` instead of `#000000` / `#596451`), and typography (`Helvetica Neue` / `Acros`) | Page 3 (Official palette & typography), Page 4 (Woven labels & understated presentation) | **Partial** — Blocked on **Fonts** + decision on allowed light surface tint vs strict `#EBDEC7` | Visual & DOM audit on `ProductCard.tsx` preserving 3-tier image isolation and swatch hover behavior |
| **Product Detail Pages (Modal)** | Modal `#fbf9f6`, `#000000` text/buttons, `#2E5E3A` green "Added" state, `#A39264` dot, `MORFE Feature Highlight Box` | Rebrand highlight copy; restyle gallery stage, size selector pills, sold-out states, and CTAs in `#2C1F16`, `#C8BAAF`, `#EBDEC7` (removing pure `#000000`, `#2E5E3A`, `#e5e5e5`) using Loomhouse fonts | Page 3 (Strictly `#EBDEC7`, `#C8BAAF`, `#2C1F16`; avoid unrelated saturated colours), Page 4 | **Partial** — Blocked on **Fonts** & product highlight copy confirmation | Execute Phase 2 & 3 component + CDP tests verifying dynamic pricing, gallery reset, and colourway isolation |
| **Buttons** | Mixed rounded-full `#000000` / `#ffffff` pills (`Hero`, `CatalogView`, `ProductDetailModal`), `#4B262B` button (`AtelierManifesto`), square `#000000` buttons (`CartDrawer`, `Newsletter`) | Unify button radius/padding grammar and recolour primary (`#2C1F16` bg with `#EBDEC7` text) and secondary (`#C8BAAF` border/fill with `#2C1F16` text) buttons consistently across all views | Page 3 (Official palette & typography), Page 4 (Consistent understated refinement) | **Partial** — Needs **Fonts** & client approval on unified button radius style (proposal) | UI style consistency audit across all interactive states (`default`, `hover`, `disabled`, `focus-visible`) |
| **Forms** | Search input, Newsletter inputs, Promo input (`placeholder="Privilege code (try ATELIER10)"`), Master Size `<select>` | Standardize form field backgrounds, borders (`#C8BAAF`), focus rings (`#2C1F16`), placeholder styling, and typography (`Helvetica Neue`); update promo/placeholder branding | Page 3 (Palette & Typography), Page 4 | **Partial** — Needs **Fonts** & confirmed promo/newsletter behavior | Focus accessibility (`:focus-visible`) & form validation CDP test checks |
| **Drawers** | `CartDrawer.tsx` (`#fbf9f6` / `#ffffff`, `#596451` progress bar, `#bc3636` sparkle/error, `#B77F70` trash hover), `Header` Mobile Drawer (`MORFE`, `#596451`), Mobile Filter Drawer | Restyle CartDrawer, Mobile Menu Drawer (replacing `MORFE` with official Loomhouse mark/monogram), and Mobile Filter Drawer using `#EBDEC7`, `#C8BAAF`, `#2C1F16`; replace `#596451`/`#bc3636` shipping meter & error accents | Page 2 (Monogram/Wordmark in drawer header), Page 3 (Palette & Typography), Page 4 (Packaging/tactile aesthetic) | **Yes — Blocked** on **Wordmark/Monogram SVGs** & **Fonts** + shipping threshold policy | CDP mobile 375px & desktop drawer tests + CartDrawer unit tests |
| **Modals** | `ProductDetailModal`, `SearchModal`, `SizeGuideModal` (`SEREIN`), `FabricCareModal` (`SEREIN`), `ArticleModal` (`SEREIN`), browser `alert()` checkout (`SEREIN Atelier`) | Scrub all `MORFE` and `SEREIN` strings; restyle modal backdrops, headers, borders (`#C8BAAF`), and typographic hierarchy to Loomhouse tokens; fix `SizeGuideModal` hook bug | Page 3 (Palette & Typography), Page 4 (Timeless editorial tone) | **Partial** — Needs **Fonts** & confirmed Care/Sizing/Story copy | Grep check confirming 0 occurrences of `MORFE`/`SEREIN`; modal open/close CDP & unit tests |
| **Editorial Sections** | `AtelierManifesto` (with `#E6EFB4` lime banner), `EditorialVignettes`, `MaterialStory`, `ShopTheLook`, `QualityTrust` (`Why MORFE`, `Certified B Corp`), `ReviewsSection`, `JournalSection` | Remove `Atelier` / `Why MORFE` / `Certified B Corp` / lime banner `#E6EFB4`; re-theme around Loomhouse's weaving/continuity narrative, `#EBDEC7` beige daylight mood, `#C8BAAF` taupe surfaces, `#2C1F16` typography | Pages 1–4 (Brand story of continuity & weaving; warm beige surfaces & minimal textile presentation) | **Partial** — Needs **Brand Copy**, **Lifestyle Photography**, & **Fonts** | Editorial content & computed style review + visual comparison against Page 4 moodboard |
| **Bed Studio** | `MORFE Atelier · Interactive Bed Builder`; curated presets by `MORFE Atelier stylists`; `#bc3636`/`#596451` accents; hardcoded SVG stroke hexes (`#3D342F`, `#ece7df`); developer text `Coming in Phase 6.2` | Rebrand copy & preset attribution to **Loomhouse**; re-skin chrome, vector bed stage backdrop/headboard (`#EBDEC7`/`#C8BAAF`/`#2C1F16` while keeping **authentic product fabric hexes** on bedding layers untouched), and badges; remove developer `Phase 6.2` copy once decided | Pages 1–4 (Palette & weaving continuity identity for UI chrome, without falsifying actual product fabric hex colours) | **Partial** — Needs **Fonts** & Phase 6.2 / UI copy confirmation | Re-run expanded Phase 6.1 CDP battery ensuring layer toggles, preset preservation, and hex fidelity |
| **Mobile Layouts** | Mobile drawer (`MORFE` + `The Quiet Atelier`), mobile filter drawer (`#fbf9f6`, `#000000`), mobile quick-view FAB, 320px–768px grids | Replace mobile drawer branding with official Loomhouse mark/monogram, unify dark/taupe/beige touch controls and typography, fix contrast/padding consistency | Pages 1–4 | **Yes — Blocked** on **Wordmark/Monogram SVGs** & **Fonts** | 7-viewport CDP overflow (`scrollWidth <= innerWidth`) & 44px touch-target audit |
| **Browser Metadata & Other Visible Brand References** | `index.html` `<title>MORFE \| Refined Bedding...</title>`, `meta description`, SVG wave favicon (`∿` `#49372F`); `package.json` `"serein-atelier-bedding"` | Update `<title>` to **Loomhouse \| TEXTILES \| HOME \| LIVING**, rewrite meta description, replace favicon with official **Loomhouse Monogram** (once vector supplied), add OpenGraph metadata, update `package.json` name | Pages 1–3 (Name, Descriptor, Monogram icon, Official Deep Brown `#2C1F16` / Beige `#EBDEC7`) | **Yes — Blocked** on **Monogram SVG** for favicon & approved meta copy | Inspect `document.title`, `<meta>`, favicon MIME/SVG source, and browser tab rendering |

> **Proposals Requiring Client Approval (Not Derived from the PDF):**
> - Pairing **Acros** specifically for display headings (`h1`–`h3`) and **Helvetica Neue** for body/UI/nav/pricing (since PDF Page 3 presents both without explicit role assignment).
> - Introducing an accessible lighter/off-white utility surface (or tonal opacity tints of `#EBDEC7` / `#C8BAAF`) for high-density text readability, e-commerce form inputs, or product photo isolation where pure `#EBDEC7` might reduce visual separation.
> - Retaining `#ffffff` pure white surfaces inside product cards/modals vs warm beige `#EBDEC7`.
> - Choosing between square editorial button geometry vs pill-shaped buttons (`rounded-full`).

---

## 8. Sheet Society Reference-Based Requirements

**Inspection Scope & Limitation Disclosure:** Live interactive checkout, customer login portals, and regional shipping backend pages of `https://sheetsociety.com/` were **not** interactively traversed in Chrome during this read-only audit; structural patterns were cross-referenced via search results (`search_web` targeting `sheetsociety.com`) alongside existing repo reference artifacts ([raw_sheetsociety_products.json](file:///d:/Morfe%20work/bedding%20website/src/data/raw_sheetsociety_products.json), [CategoryStrip.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CategoryStrip.tsx), [Header.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Header.tsx)). Checkout and customer account flows on `sheetsociety.com` cannot be observed in code form and are documented as missing/external gaps.

### Structural & Functional Benchmarks Adopted (Brand-Neutral UX Only)
- **Mix-and-Match Separates Architecture:** Sheet Society centers shopping around building custom bed layers (fitted sheets, flat sheets, quilt covers, pillowcases/euros, blankets/throws) across distinct weaves rather than rigid sets.
- **Global Discovery & Filtering:** Multi-column category + fabric mega-menu, horizontal category discovery pills, multi-facet PLP filtering (Category, Material/Fabric, Colour swatch, Size, Sort) with dynamic counts.
- **Interactive Styling Tools:** *Bed Builder* (layer configurator with mattress size + fabric/colour swapping + suite assembly) and *Shop the Look / Colour Edits* (curated room photography with direct product purchasing).
- **Helper Tools:** Material comparison / Fabric Finder & Size Guide with metric mattress/pillow measurements.
- **Strict Boundary Against Sheet Society Identity Leakage:** Existing repo elements copied from Sheet Society that **must be removed or approved independently by Loomhouse** include: `#E6EFB4`/`#4B262B` promo ticker styling, `Certified B Corp` claims/icon (`bcorp.png`), `Melbourne` provenance, `100-Night Sleep Trial`, `30-Day Returns`, `3-Year Quality Guarantee`, and Sheet Society's proprietary collection names (`Eve Linen`, `Darcy Corduroy`, `Eden Cotton`, `Jude`, `Frankie`, `Leo`, `Rory`, `Sofia`, `Tommy`, `Cloudknit`) unless Loomhouse confirms retaining those SKU names.

---

## 9. Proposed Loomhouse Sitemap

Evaluated against Sheet Society UX architecture and Loomhouse's brand descriptor (`TEXTILES | HOME | LIVING`):

| # | Proposed Page / View | Current Repo State | Classification | Rationale & Notes |
|---|---|---|---|---|
| 1 | **Homepage** (`/`) | Functional (`App.tsx` `'home'`) | **Recommended core page** | Primary brand flagship expressing Loomhouse's identity, featured categories, textiles, and discovery. |
| 2 | **Shop All** (`/collections/all` or `?view=catalog`) | Functional (`CatalogView` `'all'`) | **Recommended core page** | Essential full-catalogue entry point supporting faceted browsing. |
| 3 | **Category Listing Pages** (`/collections/:category`) | Functional (`CatalogView` filtered) | **Recommended core page** | Core e-commerce merchandising for Bedding, Cushions, Bath, Living, etc. |
| 4 | **Collection Pages** (by Fabric / Edit) | Partial (PLP fabric filter exists; dedicated editorial collection landings do not) | **Optional feature** | Valuable for Sheet Society-style fabric/colour edits (e.g., Linen Collection, Neutral Edit). |
| 5 | **Product Detail Pages** (`/products/:slug`) | Partial (**Modal only** via `ProductDetailModal.tsx`, `?product=` query fallback) | **Recommended core page** | Sheet Society uses dedicated SEO-indexable PDPs; current modal restricts deep-link SEO, analytics, and multi-section specs. |
| 6 | **Search Results** (`/search?q=...`) | Partial (**Modal only** via `SearchModal.tsx`) | **Recommended core page** | Current search works well in a modal for small catalogues; dedicated results page aids accessibility and shareable URLs. |
| 7 | **Cart** (`CartDrawer` + optional `/cart`) | Functional slide-over drawer (`CartDrawer.tsx`) | **Recommended core page** | Drawer works cleanly; dedicated `/cart` fallback or persistent storage (`localStorage`) improves resilience. |
| 8 | **Checkout** (`/checkout`) | **Stubbed (`window.alert`)** | **Operationally dependent** | Impossible to launch commerce without payment gateway, shipping rate rules, taxes, and order backend. |
| 9 | **Customer Account** (`/account`) | **Missing** | **Operationally dependent** | Requires authentication provider, order management backend, and customer database. |
| 10 | **Our Story** (`/pages/our-story`) | Partial (homepage section `#atelier-manifesto` focuses on construction details, not brand story) | **Requires client confirmation** | Essential for authentic Loomhouse `TEXTILES \| HOME \| LIVING` brand storytelling if client provides copy. |
| 11 | **Inspiration / Journal** (`/journal` & `/journal/:slug`) | Partial (homepage `JournalSection` + `ArticleModal` with 3 mock articles) | **Optional feature** | Strong editorial retention tool; needs client-approved articles/imagery. |
| 12 | **Shop the Look** (`/shop-the-look`) | Partial (homepage section `ShopTheLook.tsx`, no bundle add-to-cart) | **Optional feature** | High-value textile merchandising if Loomhouse provides styled room photography. |
| 13 | **Bed Studio / Bed Builder** (`/bed-studio` / `?view=builder`) | Functional Phase 6.1.1 foundation (`BedStudioView.tsx`, Phase 6.2 bundle cart unbuilt) | **Optional feature** | Strong differentiator aligned with Sheet Society; requires client decision on Phase 6.2 suite-to-cart & bundle pricing rules. |
| 14 | **Contact Us** (`/pages/contact`) | Partial (static `concierge@morfe.com` string in Footer only) | **Recommended core page** | Minimum baseline trust requirement for customer inquiries; needs official Loomhouse contact channels. |
| 15 | **FAQs** (`/pages/faq`) | **Dead anchor `#faq` in Footer** | **Recommended core page** | Fixes broken footer navigation; requires client answers on care, sizing, orders, and payments. |
| 16 | **Shipping and Delivery** (`/pages/shipping`) | **Dead anchor `#shipping` in Footer** (+ unconfirmed Rs. 15,000 / Rs. 800 logic) | **Requires client confirmation** | Must reflect actual Loomhouse shipping zones, carriers, fees, and timelines. |
| 17 | **Returns and Exchanges** (`/pages/returns`) | **Dead anchor `#returns` in Footer** (+ conflicting 30-day vs 100-night copy) | **Requires client confirmation** | Must reflect actual Loomhouse return eligibility and warranty policy. |
| 18 | **Privacy Policy** (`/pages/privacy-policy`) | **Dead anchor `#privacy` in Footer** | **Recommended core page** | Legal storefront requirement if collecting emails, accounts, or orders. |
| 19 | **Terms and Conditions** (`/pages/terms`) | **Dead anchor `#terms` in Footer** | **Recommended core page** | Legal storefront requirement governing sales and site usage. |

---

## 10. Feature-by-Feature Migration Matrix

Statuses: `RETAIN`, `RESTYLE`, `MODIFY`, `REASSESS`, `MISSING`, `UNKNOWN`.

| Website Area | Primary Source Files | Current State | Status | Migration Rationale |
|---|---|---|---|---|
| **Homepage** | `App.tsx`, `Hero.tsx`, `AtelierManifesto.tsx`, `BestsellersRail.tsx`, `EditorialVignettes.tsx`, `MaterialStory.tsx`, `QualityTrust.tsx`, `ReviewsSection.tsx`, `Newsletter.tsx` | 10-section vertical flow; `MORFE` + lime/terracotta accents | **RESTYLE / MODIFY** | Retain editorial flow & interaction mechanics; restyle in `#EBDEC7`/`#C8BAAF`/`#2C1F16`, replace Sheet Society USP claims (`QualityTrust`), and fix `MaterialStory` initial tab ID (`'flax-linen'`). |
| **Header** | `Header.tsx` | Fixed announcement ticker + dual-tier nav; `MORFE` text wordmark; `Bed Studio [New]` | **RESTYLE / MODIFY** | Integrate official Loomhouse SVG wordmark + `TEXTILES \| HOME \| LIVING`, remove `Melbourne & Lahore` and `#E6EFB4` ticker styling, add Account trigger only if accounts are scoped. |
| **Mega-menu** | `Header.tsx` (`desktop-mega-menu-panel`, mobile drawer) | 5 columns, 13 categories, 6 fabrics, Darcy Corduroy card, 100-night badge | **RESTYLE / MODIFY** | Preserve hover bridge & Esc/outside-click behavior; update category/fabric taxonomy per client catalogue, remove unapproved 100-night sleep trial callout, restyle to Loomhouse palette. |
| **Footer** | `Footer.tsx` | `#1b1b1b` bg, `MORFE`, `concierge@morfe.com`, `Certified B Corp`, 7 dead `#` links | **RESTYLE / MODIFY** | Restyle to Deep Brown `#2C1F16` + Beige `#EBDEC7` + Taupe `#C8BAAF`, wire real policy/contact pages or remove dead `#` links, scrub MORFE/B-Corp copy. |
| **Product catalogue** | `mockData.ts`, `products.ts`, `imageManifest.json`, `raw_sheetsociety_products.json` | 167 Sheet Society-sourced SKUs, 263 colourways, synthetic PKR prices | **REASSESS** | Data schema is solid and validated, but SKU names, descriptions, images, pricing, and Sheet Society categories require client confirmation (keep vs replace). |
| **Product listing** | `CatalogView.tsx`, `filterUtils.ts` | Disjunctive 4-facet filtering, sorting, URL sync, mobile filter drawer | **RESTYLE** | Core logic is sound and verified (`60` unit + `66` CDP tests); restyle filter pills, chips, and drawer from `#000000`/`#fbf9f6` to Loomhouse tokens and fix undefined `shadow-2xs`. |
| **Product cards** | `ProductCard.tsx` | 4:5 stage, 3-tier image isolation, swatch hover/click, PKR price | **RESTYLE** | Preserve isolation and swatch UX; restyle borders (`#C8BAAF`), badges (`#2C1F16`), typography, and card ground. |
| **Product details** | `ProductDetailModal.tsx` | Full modal with gallery slider, dynamic pricing, stock disablement, size notice | **MODIFY / RESTYLE** | Preserve hook order, 3-tier gallery isolation, and pricing/availability logic; restyle UI, scrub MORFE copy, and evaluate promoting modal to dedicated route `/products/:slug` for SEO. |
| **Search** | `SearchModal.tsx` | Instant client-side substring search modal with 3-tier thumbnails | **RESTYLE** | Functional; restyle tokens, update `Popular Searches` chips from Sheet Society fabric names, optionally add dedicated search results route. |
| **Shop the Look** | `ShopTheLook.tsx`, `BEDROOM_LOOKS` | 3 slide looks with hotspots, tooltips, mobile card | **REASSESS / RESTYLE** | Interactive hotspot UX works well, but lacks bundle-to-cart and uses Sheet Society look imagery; decide whether to build batch cart addition and replace room photography. |
| **Bed Studio** | `src/components/BedStudio/*` | Phase 6.1.1 foundation (3 default layers, SVG canvas, photo deck, disabled Cart CTA) | **REASSESS / MODIFY** | Functional Phase 6.1 foundation; needs Loomhouse re-theming, removal of `"Coming in Phase 6.2"` UI text, fixing undefined CSS tokens (`sand-subtle`, `rounded-xs`), and client decision on Phase 6.2 cart integration & vector-vs-photo preview expectations. |
| **Cart** | `CartDrawer.tsx`, `App.tsx`, `format.ts` | Slide-over drawer, variant keys (`id-color-size`), qty, `ATELIER10`, Rs. 15,000 shipping bar | **MODIFY / RESTYLE** | Retain line-key & pricing correctness; add `localStorage` persistence, make shipping threshold/rates/promo logic configurable per client policy, and restyle to Loomhouse. |
| **Checkout** | `App.tsx` (`handleCheckout`) | `window.alert('Thank you for exploring SEREIN Atelier!...')` stub | **MISSING** | Requires full checkout UI, address/shipping collection, payment gateway integration, and order confirmation backend. |
| **Customer account** | — | No login, registration, profile, wishlist, or order history | **MISSING** | Absent from codebase; required if Loomhouse needs authenticated accounts. |
| **Editorial content** | `JournalSection.tsx`, `ArticleModal.tsx`, `SizeGuideModal.tsx`, `FabricCareModal.tsx` | Static mock essays, US/metric clash in SizeGuide, `SEREIN` mentions, broken hooks in SizeGuide | **MODIFY / RESTYLE** | Fix `SizeGuideModal` React Hook ordering bug, unify metric sizing with `mockData.ts`, remove `SEREIN` strings, replace copy/photos with Loomhouse-approved content. |
| **Responsive layout** | Header, Drawers, Grids across components | Tested up to 7–9 viewports; `< 1024px` mobile drawer | **RETAIN / RESTYLE** | Responsive grids & zero-overflow patterns are proven; re-verify at every breakpoint after font swaps (`Acros` metrics may widen headlines). |
| **SEO** | `index.html`, `App.tsx` | Static `MORFE` title/description, query-based client routing (`?view=`), zero OpenGraph/schema/sitemap | **MISSING / MODIFY** | Needs Loomhouse metadata, dynamic per-view titles/descriptions, semantic clean URLs or SSR/prerender strategy, structured JSON-LD data, `robots.txt`, and `sitemap.xml`. |

---

## 11. Existing Phase 6 / Bed Studio Status

Direct inspection of [BedStudioView.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BedStudio/BedStudioView.tsx), [BedCanvasPreview.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BedStudio/BedCanvasPreview.tsx), [BedLayerAccordion.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BedStudio/BedLayerAccordion.tsx), [BedPresetStrip.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BedStudio/BedPresetStrip.tsx), and [BedStudioSummaryBar.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BedStudio/BedStudioSummaryBar.tsx) establishes:

1. **Integration into App:** Fully wired into `App.tsx` (`activeView === 'builder'`, `?view=builder` deep-link + `popstate`) and accessible from `Header.tsx` (secondary nav button, mega-menu card, and mobile drawer). `BuildYourBedStudio.tsx` is a 2-line re-export wrapper.
2. **Configuration State:** Functional React state tracks `masterSize` (default `'Queen'`), `activePresetId` (default `'warm-terracotta-russet'`), and all 5 layers (`fittedSheet`, `flatSheet`, `quiltCover`, `pillowcases`, `blanket`). Changing any individual layer clears `activePresetId`. Note: no URL query persistence exists for configured Bed Studio selections (refresh resets to default state).
3. **Optional Layer Behavior:** As corrected in Phase 6.1.1 (`a321055`), `flatSheet` and `blanket` start with `enabled: false` (`3 of 5 layers configured`). Toggling optional layers on/off mounts/unmounts their vector SVG layers (`g#canvas-flat-sheet`, `g#canvas-blanket`) and Verified Photo Deck cards while preserving previously chosen product/colour/size when re-enabled. Preset application preserves `enabled` booleans.
4. **Category-Specific Sizes:** Supported. `BedSize` union includes `'Standard Size'`, `'King Size'`, `'European (65x65cm)'`, `'Throw (130x180cm)'`, `'Bed Blanket (240x240cm)'`, `'Single/King Single'`, `'Double/Queen'`, `'King/Super King'`, etc. Changing `masterSize` cascades `fittedSheet`, `flatSheet`, `quiltCover`, maps pillowcases (`King`/`Super King` -> `'King Size'`, others -> `'Standard Size'`), and updates `blanket` only when `product.sizes.includes(newSize)`. When `product.sizes` lacks `masterSize`, `BedLayerAccordion.tsx` shows `[data-testid="incompatible-size-notice"]`.
5. **Availability Enforcement:** Enforced. Uses `isSizeAvailable(product, s, [color.name])` from `filterUtils.ts`, disables unavailable size buttons with `"Sold Out"` labels, and auto-reconciles size on colourway or product switch (`BedLayerAccordion.tsx:41-67`).
6. **Colourway Image Isolation:** Maintained. `BedCanvasPreview.tsx:43-54` (`resolveLayerImage`) strictly uses `color.gallery[0]` -> `color.image` -> `null` (`[data-testid="photography-placeholder"]` with `ImageOff`), **never** touching `product.images`.
7. **Preview Nature (Illustrative vs Photographic Composite):** **Illustrative vector + separate deck.** The main visual is an inline SVG (`viewBox="0 0 500 400"`) drawing headboard, mattress wall, Euro/sleeping pillows, duvet drape, turn-down flat sheet cuff, and folded foot blanket using each layer's `color.hex` (with explicit accuracy disclosure banner `[data-testid="accuracy-disclosure"]`), paired below with a card grid displaying isolated layer photos. Fabric prints/stripes (e.g., Alex Stripe) appear as solid hex approximations in the SVG vector canvas.
8. **Pricing Calculation:** Unit pricing `(layer.product.variantPrices?.[size]) ?? layer.product.price` renders per-layer inside accordions and photo deck cards. Suite-wide total pricing was deliberately removed from `BedStudioSummaryBar.tsx` in Phase 6.1.1 (`a321055`).
9. **Cart Integration:** **None.** `Add Suite to Bag (Coming in Phase 6.2)` button in `BedStudioSummaryBar.tsx` is hard-disabled (`disabled={true}`, `aria-disabled="true"`).
10. **Outstanding Compliance / Implementation Issues in Bed Studio:**
    - **User-Facing Dev Copy:** Renders `"MORFE Atelier · Interactive Bed Builder"`, `"MORFE Atelier stylists"`, `"Suite bundle pricing available in Phase 6.2"`, and `"Add Suite to Bag (Coming in Phase 6.2)"` — inappropriate for client production UI.
    - **Undefined Tailwind Utility Classes:** Uses non-existent `bg-sand-subtle/40|50|60|80`, `rounded-xs`, `shadow-2xs`, and `backdrop-blur-xs` (not generated in Tailwind 3.4.4 without config).
    - **Validator Coverage Gap:** `scripts/validate-catalogue.cjs` universal component scan checks only `fs.readdirSync('src/components')`, skipping `src/components/BedStudio/*`.
    - **Test Drift in Working Tree:** `scripts/test_phase6_bed_studio.cjs` currently has an uncommitted revert on Test 27 targeting `blanket` instead of `pillowcases`, which disagrees with the `51/51` report committed at `a321055`.

---

## 12. Protected Functionality (Must Not Regress During Migration)

### 12.1 Colourway Image Isolation
- **Strict 6-Rule Contract:** (1) `selectedColor.gallery[0]` priority, (2) fallback to `selectedColor.image`, (3) fallback to explicit missing-image placeholder (`ImageOff` + colourway name), (4) never borrow another colour's images, (5) never fall back to `product.images`, (6) reset gallery index (`selectedImageIndex` -> `0`) on colour switch.
- **Exact Implementations:**
  - [ProductDetailModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductDetailModal.tsx) (`useMemo` lines 100–111; colour switch reset lines 184–214; placeholder lines 260–283)
  - [ProductCard.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductCard.tsx) (lines 30–35; hover secondary image from `activeGallery[1] || currentImage` only; placeholder lines 67–75)
  - [CartDrawer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CartDrawer.tsx) (lines 141–154; renders `item.selectedColor?.image` or `ImageOff` placeholder)
  - [SearchModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SearchModal.tsx) (lines 147–168)
  - [ShopTheLook.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ShopTheLook.tsx) (lines 352–373)
  - [BedCanvasPreview.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BedStudio/BedCanvasPreview.tsx) (`resolveLayerImage` lines 43–54; placeholder lines 439–447)
- **Existing Validation:** Verified by [validate-catalogue.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/validate-catalogue.cjs) (926 ownership assignments + component source checks), [test_components.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_components.cjs), [test_gallery_isolation_unit.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_gallery_isolation_unit.cjs), and [test_client_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_client_interactions.cjs).

### 12.2 Variant-Specific Pricing & Availability
- **Pricing:** `currentUnitPrice = (product.variantPrices?.[selectedSize]) ?? product.price`, passed explicitly into `handleAddToCart` (`App.tsx:133-167`) and stored on `CartItem.unitPrice` (`types/index.ts:138`).
- **Availability:** Product-level (`unavailableSizes`) and colourway-level (`colorUnavailableSizes[color.name]`) evaluated consistently via `isSizeAvailable` (`filterUtils.ts:106-166`) and in `ProductDetailModal.tsx:119-130, 194-212`.
- **Sold-Out Handling & Reconciliation:** Disabled button with strike-through in `ProductDetailModal.tsx`, auto-switches to first available size with toast banner when switching to a colour lacking the current size, and preserves `quantity`.
- **Cart Identity & Calculations:** Composite cart key `${product.id}-${color.name}-${size}` ensures two sizes or two colours of the same product remain separate line items while identical variants merge quantities. Subtotal sums `item.unitPrice * item.quantity`. Free shipping threshold `Rs. 15,000` (`FREE_SHIPPING_THRESHOLD_PKR` in `format.ts`) triggers `Rs. 0` vs `Rs. 800` shipping fee in `CartDrawer.tsx`.
- **Unfinished / Inconsistent Details:** Promo code `ATELIER10` is hardcoded; cart is not persisted across browser refreshes; Bed Studio pricing is per-layer only with no suite pricing in Phase 6.1.1; shipping threshold/fee in `CartDrawer.tsx` & `Header.tsx` & `Footer.tsx` needs client commercial confirmation.

### 12.3 Filtering & URL Persistence
- **Facets & Logic (`filterUtils.ts`):** 4 facet groups (Categories, Materials/Fabrics, Colours, Sizes) + Sort (`featured`, `price-low`, `price-high`, `rating`). OR-within-facet, AND-across-facets (`productMatchesFilters`), availability-aware size filtering (`isSizeAvailable`), and true disjunctive facet counts (`computeFacetCounts`).
- **URL State (`parseUrlFilters`, `serializeUrlFilters`, `CatalogView.tsx`):** Supports `?category`, `?fabric`/`?material`, `?color`/`?colour`, `?size`, `?sort`, comma lists, repeated keys, canonical deduplication, unrecognized colour rejection, and preservation of unrelated query parameters (`utm_campaign`, `ref`) and `#hash` fragments across `pushState`, `popstate` (Back/Forward), and reload.

---

## 13. Client Information Gaps

Details verified in `Loom house branding.pdf` are **Warm Beige `#EBDEC7`**, **Muted Taupe `#C8BAAF`**, **Deep Brown `#2C1F16`**, **Loomhouse** wordmark, interwoven **Monogram**, descriptor **`TEXTILES | HOME | LIVING`**, and fonts **Acros** & **Helvetica Neue**. Everything below remains **unconfirmed** and must not be fabricated:

### Branding and Assets
- Original vector files (`.svg`, `.ai`, `.eps`) for the **Loomhouse** wordmark, lockup (`Loomhouse + TEXTILES | HOME | LIVING`), and interwoven **Monogram** (light & dark variants).
- Font assignment decision (e.g., whether Acros = Headings/Display and Helvetica Neue = Body/UI) plus commercial webfont files (`.woff2`) and web licenses for **Acros** and **Helvetica Neue**.
- Original Loomhouse lifestyle hero photography, room lookbook imagery, and studio product photography (replacing `sheetsociety-catalog` / `sheetsociety-features` assets if required).
- Authentic Loomhouse brand story copy ("Our Story"), origin location (replacing `Melbourne & Lahore`), contact email (replacing `concierge@morfe.com`), social handles, and legal/copyright entity name.

### Products
- Confirmation whether the existing 167 Sheet Society-derived products/SKUs, categories (including Wellness, Sleepwear, Bath, Kids & Baby), Sheet Society fabric names (`Eve Linen`, `Darcy Corduroy`, etc.), and mattress sizes (`Single`–`Super King` AU vs US/PK dimensions) represent the actual Loomhouse product line or temporary catalog placeholders.
- Official product descriptions, weave/GSM technical specs, care instructions, and authoritative inventory data source.
- Retail prices (`minPrice`, `maxPrice`, `variantPrices`) and whether promotional codes (`ATELIER10`) or bundle discounts apply.

### Commercial Operations
- Operating currency (currently PKR / `Rs.`, needs confirmation) and GST/tax display rules (tax-inclusive vs calculated at checkout).
- Shipping regions/cities, flat vs weight/zone shipping fees (currently `Rs. 800`), free shipping threshold (currently `Rs. 15,000`), and realistic dispatch/delivery timelines.
- Official return, exchange, sleep-trial, and guarantee policies (must resolve conflict between `QualityTrust`/`Footer` 30-day returns + 3-year warranty vs `CartDrawer`/`Header` 100-night trial and remove `Certified B Corp`).

### Integrations
- Payment gateway(s) (e.g., Stripe, Shopify Checkout, PayFast, Alfalah/JazzCash/Easypaisa, Cash on Delivery).
- Shipping/courier API (e.g., TCS, Leopards, Trax, DHL), inventory sync ERP/WMS, order management backend, transactional email service, and customer auth provider (if `/account` is required).

### Administration
- Whether client expects a Shopify/headless CMS storefront, custom admin dashboard, or static catalogue updates, including product/inventory CRUD, order workflow, customer CRM, and coupon/promo management.

---

## 14. Migration Risks

| Risk Area | Severity | Specific Reason & Trigger |
|---|---|---|
| **Missing Loomhouse Wordmark, Monogram & Commercial Font Files** | **Critical** | Branding PDF mandates exact wordmark, monogram, `Acros`, and `Helvetica Neue` without substitution; zero vector logos or font binaries exist in the repo or system. Hard blocks faithful Phase 1 visual completion. |
| **Leaking MORFE / SEREIN / Copied Sheet Society Brand & Policy Claims** | **Critical** | `SEREIN` (`App.tsx`, `SizeGuideModal`, `FabricCareModal`, `ArticleModal`, `package.json`), `MORFE` (12+ locations), `Certified B Corp`, and unconfirmed trial/warranty/shipping claims risk legal/brand compliance failure. |
| **Breaking Strict 3-Tier Colourway Image Isolation & Variant Cart Keys** | **High** | Re-styling `ProductCard`, `ProductDetailModal`, `CartDrawer`, `SearchModal`, `ShopTheLook`, or `BedCanvasPreview` risks accidentally introducing `product.images[0]` fallbacks or altering `${id}-${color}-${size}` keys. |
| **High-Contrast Accessibility & Readability Under Strict 3-Colour Palette** | **High** | Official palette has only `#EBDEC7`, `#C8BAAF`, `#2C1F16`. Placing `#2C1F16` text on `#C8BAAF` taupe (~3.8:1 ratio) fails WCAG AA 4.5:1 normal text contrast unless carefully restricted to `#2C1F16` on `#EBDEC7` (~10.5:1) or approved neutral tints. |
| **Typography Reflow & Mobile Overflow After Switching to Acros / Helvetica Neue** | **High** | Display serifs (`Acros`) have wide glyphs and distinct ascenders/ligatures; swapping `AwesomeSerifVAR` and `Basis Grotesque` can break narrow cards, pill widths, mega-menu columns, and 320px–375px headers. |
| **Broken URL State / Disjunctive Filtering Regressions** | **High** | Restructuring categories/materials/colours or replacing `?view=catalog` with path routes without updating `parseUrlFilters`/`serializeUrlFilters` and `CatalogView` would silently break filter persistence and 126 filter tests. |
| **SizeGuideModal React Rules of Hooks Crash & Dimension Conflict** | **High** | `SizeGuideModal.tsx:10-12` calls `useState` after `if (!isOpen) return null;`, guaranteeing a React hook mismatch crash if rendered conditionally across open/close toggles. |
| **Unresolved Bed Studio Scope & Undefined Tailwind Tokens** | **Medium** | `sand-subtle`, `rounded-xs`, `shadow-2xs` render as missing styles; user-facing `"Coming in Phase 6.2"` copy requires resolution; `test_phase6_bed_studio.cjs` already has an uncommitted failure-inducing change in the working tree. |
| **Dead Footer Links & Stubbed Newsletter/Checkout Flows** | **Medium** | Clicking any Footer help/legal link scrolls nowhere (`#shipping`, `#faq`, etc.), and Checkout only fires `window.alert()`. |
| **Catalogue Replacement Churn (`mockData.ts` vs `products.ts` vs `imageManifest.json`)** | **Medium** | `validate-catalogue.cjs` enforces 3-way parity across 167 entries. Swapping products or category names without updating all three stores and `filterUtils.ts` constants breaks validation and tests. |
| **Duplicate / Orphaned Component Confusion (`BestsellersGrid.tsx`)** | **Low** | Leaving unused `BestsellersGrid.tsx` in `src/components/` risks styling/updating dead code alongside `BestsellersRail.tsx`. |
| **Unnecessary Dependency Bloat** | **Low** | Adding heavy UI/carousel/CSS-in-JS libraries is unnecessary given the lean existing React + Vite + Tailwind + native History stack (only a router like `react-router-dom` may be warranted if migrating away from query-param views). |

---

## 15. Recommended Phased Implementation Plan

Adjusted specifically for the actual codebase findings (reconciling existing Phase 6.1.1 baseline before rebranding):

- **Phase 0: Existing Repository Audit (Current Phase — Complete)**
  - **Scope:** Read-only repository, Git, architecture, PDF brand compliance, and test evidence audit. No code modified.
  - **Acceptance Criteria:** `PHASE_0_LOOMHOUSE_MIGRATION_AUDIT.md` approved; client asset & policy checklist sent.

- **Phase 1: Loomhouse Design System, Assets & Brand Foundation**
  - **Scope:** Reconcile pre-audit working tree (`scripts/test_phase6_bed_studio.cjs`); ingest approved **Loomhouse** SVG wordmark/monogram and licensed **Acros** + **Helvetica Neue** `.woff2` fonts; update `tailwind.config.js` & `src/index.css` to `#EBDEC7`, `#C8BAAF`, `#2C1F16` (removing unused Tailwind tokens like `ss-banner`, fixing missing tokens `sand-subtle`/`rounded-xs`/`shadow-2xs`, removing unused Google Fonts in `index.html`); update `<title>`, `<meta>`, favicon, and `package.json` name; scrub all `SEREIN`, `MORFE`, and unapproved Sheet Society policy copy.
  - **Expected Files:** `tailwind.config.js`, `src/index.css`, `index.html`, `package.json`, `public/fonts/*`, `public/assets/brand/*`, shared Logo component.
  - **Dependencies:** Client-supplied SVG logos, font files + licenses, and heading/body font role sign-off.
  - **Protected Functionality:** Zero modifications to `filterUtils.ts`, `mockData.ts` inventory/image rules, or `ProductDetailModal` hooks.
  - **Acceptance Criteria & Regression Tests:** 0 `MORFE`/`SEREIN` strings across `src/` & `index.html`; CSS color/font audit passes; `tsc --noEmit`, `vite build`, `validate-catalogue.cjs` pass.

- **Phase 2: Global Navigation, Header, Mega-Menu, Footer & Core Info Pages**
  - **Scope:** Restyle `Header.tsx` (official wordmark + descriptor, Loomhouse palette, mega-menu, mobile drawer) and `Footer.tsx` (Deep Brown `#2C1F16` ground + Beige `#EBDEC7` lockup); delete orphaned `BestsellersGrid.tsx`; fix `SizeGuideModal.tsx` React Hook bug & align dimensions with `SIZE_GUIDES`; implement real info/legal/contact views or routes replacing dead `#` links.
  - **Expected Files:** `Header.tsx`, `Footer.tsx`, `SizeGuideModal.tsx`, `FabricCareModal.tsx`, `ArticleModal.tsx`, new Policy/FAQ/Contact modal or view components, `App.tsx`.
  - **Dependencies:** Phase 1 tokens/logos + client-confirmed contact/shipping/returns/legal copy.
  - **Protected Functionality:** Mega-menu pointer traversal, Escape/outside-click dismissal, >= 44px mobile touch targets, `pushState`/`popstate` navigation.
  - **Regression Tests:** Updated `test_phase4_interactions.cjs` (117+ tests) + new Footer link & `SizeGuideModal` open/close hook tests.

- **Phase 3: Homepage Editorial Experience & Content Alignment**
  - **Scope:** Re-theme `Hero.tsx`, `CategoryStrip.tsx`, `AtelierManifesto.tsx` (remove lime `#E6EFB4` banner), `BestsellersRail.tsx`, `EditorialVignettes.tsx`, `MaterialStory.tsx` (fix initial tab id `'flax-linen'`), `QualityTrust.tsx` (remove `Why MORFE` & `Certified B Corp`), `ReviewsSection.tsx`, `JournalSection.tsx`, `Newsletter.tsx`.
  - **Expected Files:** Homepage section components + `mockData.ts` editorial arrays (`MATERIAL_SPECS`, `REVIEWS`, `JOURNAL_ARTICLES`).
  - **Dependencies:** Phase 1 + client-supplied brand copy, trust pillars, and lifestyle hero photography.
  - **Protected Functionality:** Hero autoplay pause/swipe/keyboard controls; horizontal track slide math; image natural dimensions across 7 viewports.
  - **Regression Tests:** Updated `test_phase4_interactions.cjs` + visual/contrast audit across 320px–1440px viewports.

- **Phase 4: Catalogue Discovery, Filtering & Search**
  - **Scope:** Restyle `CatalogView.tsx`, `ProductCard.tsx`, and `SearchModal.tsx` to Loomhouse palette/typography; reconcile product catalogue data (`mockData.ts`, `products.ts`, `imageManifest.json`, `filterUtils.ts` option arrays) if client supplies Loomhouse SKUs/categories/curated search chips; optionally promote Search to shareable view/route.
  - **Expected Files:** `CatalogView.tsx`, `ProductCard.tsx`, `SearchModal.tsx`, `filterUtils.ts` (constants only if taxonomy changes), catalogue data stores (only if client updates SKUs).
  - **Dependencies:** Phase 1 + final client SKU/taxonomy confirmation.
  - **Protected Functionality:** **All** disjunctive facet math (`computeFacetCounts`), OR/AND matching, `isSizeAvailable`, URL alias deduplication, `#hash` preservation, and 3-tier `ProductCard`/`SearchModal` image isolation.
  - **Regression Tests:** `test_filter_utils_unit.cjs` (60/60), `test_phase5_filters.cjs` (66/66), `validate-catalogue.cjs` (3,302+ checks).

- **Phase 5: Product Detail Experience & SEO Routing**
  - **Scope:** Restyle `ProductDetailModal.tsx` (replacing `#2E5E3A`, `#000000`, `MORFE Feature Highlight Box`), evaluate/implement dedicated SEO PDP route (`/products/:handle`) alongside Quick View modal, add dynamic `<title>`/`<meta>` updates and Product JSON-LD structured data.
  - **Expected Files:** `ProductDetailModal.tsx`, optional dedicated `ProductDetailView.tsx`, `App.tsx`, `index.html`.
  - **Dependencies:** Phase 1 + client decision on modal vs dedicated PDP URLs.
  - **Protected Functionality:** Unconditional React Hook ordering above returns, 3-tier gallery isolation, index `0` reset on swatch change, dynamic `variantPrices`, sold-out disablement & fallback notice, quantity preservation.
  - **Regression Tests:** `test_components.cjs` (28/28), `test_gallery_isolation_unit.cjs`, `test_client_interactions.cjs` (28/28), `test_phase3_interactions.cjs` (35/35).

- **Phase 6: Bed Studio & Shop the Look Completion**
  - **Scope:** Rebrand `src/components/BedStudio/*` and `ShopTheLook.tsx` to Loomhouse; remove `"Coming in Phase 6.2"` UI disclosures; decide and implement Phase 6.2 (`handleAddBundleToCart` for Bed Studio and Shop the Look) + URL state persistence for configured suites if approved by client; extend `validate-catalogue.cjs` to scan `src/components/BedStudio/`.
  - **Expected Files:** `src/components/BedStudio/*`, `ShopTheLook.tsx`, `App.tsx`, `mockData.ts` (`BEDROOM_LOOKS`), `validate-catalogue.cjs`.
  - **Dependencies:** Phase 1 + Phase 5 + client decision on Bed Studio suite-to-cart, bundle discounts, and lifestyle photography.
  - **Protected Functionality:** 3-active / 2-optional defaults, independent category-specific sizing, `isSizeAvailable`, strict 3-tier photo deck isolation (zero `product.images` fallback), accurate SVG hex rendering + disclosure.
  - **Regression Tests:** Reconciled & expanded `test_phase6_bed_studio.cjs` (51+ assertions + bundle cart assertions) + `validate-catalogue.cjs`.

- **Phase 7: Cart, Checkout, Accounts & Launch Readiness QA**
  - **Scope:** Restyle `CartDrawer.tsx`; add `localStorage` cart persistence; configure official Loomhouse currency, shipping fees/threshold, and privilege promo codes; implement real Checkout UI & backend/payment/shipping integrations (or Shopify Headless/Storefront API if chosen); implement Customer Account if required; run full accessibility (WCAG AA), 7-viewport responsiveness, SEO (`sitemap.xml`, `robots.txt`), and production bundle audit.
  - **Expected Files:** `CartDrawer.tsx`, `format.ts`, new `CheckoutView.tsx` / `AccountView.tsx` / service integration modules, `App.tsx`.
  - **Dependencies:** Client commercial terms + gateway/shipping/auth API credentials.
  - **Protected Functionality:** Variant-level cart identity keys (`id-color-size`), `unitPrice` integrity, isolated cart thumbnails.
  - **Regression Tests:** Full automated end-to-end CDP battery across Phases 2–7 + Lighthouse/SEO/a11y checks + clean `tsc --noEmit` & `npm run build`.

---

## 16. Testing Infrastructure and Evidence

### 16.1 Tests Inspected (Code & Recorded Evidence Reviewed)

| Script | Type / Mechanism | Scope Covered | Latest Recorded Evidence in Repo (`HEAD` at time of run) |
|---|---|---|---|
| [scripts/validate-catalogue.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/validate-catalogue.cjs) | Node static + HTTP HEAD script | 167 products across `mockData.ts`/`products.ts`/`imageManifest.json`, 263 colourways, 158 local files, 489 CDN URLs, 926 ownership records, 23 top-level components | Recorded in [PHASE_6_1_1_COMPLIANCE_REPORT.md](file:///d:/Morfe%20work/bedding%20website/PHASE_6_1_1_COMPLIANCE_REPORT.md) (`3,302 checks`, `0 fails`). **No JSON artifact stored.** |
| [scripts/test_components.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_components.cjs) | `esbuild` + `ReactDOMServer` SSR tests | `ProductDetailModal` hook lifecycle, 3-tier isolation, `ProductCard`, `CartDrawer`, `SearchModal`, `ShopTheLook` | `28/28` reported in [PHASE_6_1_1_COMPLIANCE_REPORT.md](file:///d:/Morfe%20work/bedding%20website/PHASE_6_1_1_COMPLIANCE_REPORT.md). |
| [scripts/test_gallery_isolation_unit.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_gallery_isolation_unit.cjs) | Pure Node unit tests | Emulates `ProductDetailModal` 3-tier gallery isolation logic (not importing `.tsx` directly) | No standalone JSON result file. |
| [scripts/test_client_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_client_interactions.cjs) | CDP Chrome browser automation | Modal open/close/reopen, swatch gallery index `0` reset, cart isolation, missing-photo placeholder | [client_interaction_test_results.json](file:///d:/Morfe%20work/bedding%20website/src/data/client_interaction_test_results.json): `28/28 PASS` on commit `ad591fce` (`2026-11-22T21:31:17Z`). |
| [scripts/test_phase3_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase3_interactions.cjs) | CDP Chrome browser automation | Swatch hover continuity -> Quick View, dynamic pricing, sold-out blocking, size fallback, multi-variant cart separation | [phase3_interaction_test_results.json](file:///d:/Morfe%20work/bedding%20website/src/data/phase3_interaction_test_results.json): `35/35 PASS` on commit `ad591fce` (`2026-11-22T21:31:43Z`). |
| [scripts/test_phase4_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase4_interactions.cjs) | CDP Chrome browser automation | Mega-menu hover/traversal, all 13 category destinations, category pill strip, editorial vignettes, mobile drawer touch targets, 9 viewports | [phase4_interaction_test_results.json](file:///d:/Morfe%20work/bedding%20website/src/data/phase4_interaction_test_results.json): `117/117 PASS` on commit `ad591fce` (`2026-11-22T21:33:25Z`). |
| [scripts/test_filter_utils_unit.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_filter_utils_unit.cjs) | `esbuild` CJS execution of production `filterUtils.ts` | `normalizeText`, `parseUrlFilters` (8 colour cases + aliases), `serializeUrlFilters`, `isSizeAvailable`, `productMatchesFilters`, `computeFacetCounts` (540 cross-checks) | `60/60` reported in [PHASE_6_1_1_COMPLIANCE_REPORT.md](file:///d:/Morfe%20work/bedding%20website/PHASE_6_1_1_COMPLIANCE_REPORT.md). |
| [scripts/test_phase5_filters.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase5_filters.cjs) | CDP Chrome browser automation | Disjunctive multi-select filtering, `#details` + UTM preservation, invalid colour URL handling, sorting, popstate Back/Forward, reload, mobile filter drawer | [phase5_filter_test_results.json](file:///d:/Morfe%20work/bedding%20website/src/data/phase5_filter_test_results.json): `66/66 PASS` on commit `ad591fce` (`2026-11-22T21:33:55Z`). |
| [scripts/test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) | CDP Chrome browser automation | Deep-link `?view=builder#studio`, 3/5 layer defaults, SVG hexes, photo deck, optional layer toggles, sizing cascade, presets, scope boundaries, 7 viewports, focus | [phase6_bed_studio_test_results.json](file:///d:/Morfe%20work/bedding%20website/src/data/phase6_bed_studio_test_results.json): `51/51 PASS` on commit `ad591fce` (`2026-11-22T21:29:29Z`). **Outdated relative to uncommitted edit in `test_phase6_bed_studio.cjs`.** |

*(Auxiliary utility scripts also present in `scripts/`: `audit_image_ownership.cjs`, `build_catalogue.cjs`, `update_phase3_catalogue.cjs`, `verify_and_isolate_galleries.cjs` — data generation/audit utilities, not regression gates.)*

### 16.2 Tests Executed During This Phase 0 Audit
- **Executed (Read-Only):**
  - `npx tsc --noEmit` -> **PASS (`TSC_EXIT=0`)**. Verified clean TypeScript strict compilation on current workspace.
  - Read-only repository scans (`git status`, `git branch`, `git show`, `git grep`, file inspections).

### 16.3 Tests Not Executed During This Phase 0 Audit
- **Not Executed:** `npm run build` (writes `dist/`), and all 9 runtime/browser/unit scripts (`validate-catalogue.cjs`, `test_components.cjs`, `test_gallery_isolation_unit.cjs`, `test_client_interactions.cjs`, `test_phase3_interactions.cjs`, `test_phase4_interactions.cjs`, `test_filter_utils_unit.cjs`, `test_phase5_filters.cjs`, `test_phase6_bed_studio.cjs`), because executing the CDP suites mutates tracked `src/data/*_test_results.json` files and launches temporary browser directories, violating Phase 0's strict no-modification rule.

### 16.4 Known Test & Coverage Gaps
1. **Uncommitted Working-Tree Regression in `scripts/test_phase6_bed_studio.cjs`:** Because Test 27 was modified in the working tree back to checking `blanket` (which supports `King`), re-running `test_phase6_bed_studio.cjs` as-is will fail Test 27 against current `BedStudioView.tsx`.
2. **`validate-catalogue.cjs` Skips `src/components/BedStudio/`:** Universal fallback check (`fs.readdirSync('src/components')`, line 394) is non-recursive, leaving `BedStudio/*` unverified by the Phase 2 anti-regression scanner.
3. **Zero Automated Execution of `SizeGuideModal`, `FabricCareModal`, `ArticleModal`, or `Footer` Links:** This explains why the React Hook violation in `SizeGuideModal.tsx` and 7 dead `#` footer anchors survived Phases 2–6 undetected.
4. **No Automated Visual / Brand-Token / Contrast Assertion Tests:** Nothing currently checks computed brand palette compliance (`#EBDEC7`, `#C8BAAF`, `#2C1F16`), font loading (`Acros`, `Helvetica Neue`), or absence of `MORFE`/`SEREIN` strings.
5. **No `npm test` Script:** Test commands are manual scripts in `scripts/` rather than orchestrated CI scripts in `package.json`, and historical JSON evidence files record `testedCommitSha: ad591fce` (before commit `a321055`).

---

## 17. Final Recommendations

1. **Resolve Immediate Workspace & Asset Prerequisites Before Coding:**
   - Decide whether to discard or restore the unintended working-tree modification on `scripts/test_phase6_bed_studio.cjs` before branching Phase 1.
   - Obtain from the client: (a) editable SVG/vector files for Loomhouse wordmark, descriptor lockup, and interwoven monogram; (b) licensed `.woff2` webfont files for **Acros** and **Helvetica Neue** + formal confirmation of heading/body roles; (c) commercial policy answers (catalogue retention vs replacement, currency, shipping fees/threshold, return/warranty terms, checkout/account scope).
2. **Enforce Strict Tailwind Token Governance:** Define Loomhouse's tokens (`#EBDEC7`, `#C8BAAF`, `#2C1F16`, plus any client-approved readable light neutrals) cleanly in `tailwind.config.js` and migrate raw hex overrides (`#000000`, `#e5e5e5`, `#E6EFB4`, `#4B262B`, `#49372F`) and broken utility classes (`sand-subtle`, `rounded-xs`, `shadow-2xs`) onto audited tokens.
3. **Remediate Technical Debt Found During Audit:** Fix `SizeGuideModal.tsx` React Hook ordering immediately in Phase 2, delete unused `BestsellersGrid.tsx`, resolve `MaterialStory.tsx` initial tab ID, fix dead footer anchors, and extend `validate-catalogue.cjs` recursively into `src/components/BedStudio/`.
4. **Protect Proven E-Commerce Mechanics:** Treat `filterUtils.ts`, 3-tier colourway image resolution across all 6 UI surfaces, variant pricing/availability reconciliation, and composite cart line-item keys as immutable regression-guarded contracts throughout the Loomhouse transformation.

---

## 18. Phase 0 Audit Verdict

**READY FOR PHASE 1 PLANNING**

*(All repository source code, Git provenance, architectural dependencies, test infrastructure, protected mechanisms, and `Loom house branding.pdf` specifications have been completely inspected and mapped. Note that while **Phase 1 architectural planning** is unblocked and ready for approval, **Phase 1 visual implementation** remains externally gated on client delivery of the original editable Loomhouse wordmark/monogram vector files, licensed Acros and Helvetica Neue webfont files with heading/body role confirmation, and reconciliation of the uncommitted working-tree change in `scripts/test_phase6_bed_studio.cjs`.)*
