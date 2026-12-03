# LOOMHOUSE — PHASE 1B COMBINED BRAND ASSET, PRODUCT LISTING & INTERFACE MAPPING REPORT

**Project:** Transform existing MORFE Bedding Website into **Loomhouse — TEXTILES | HOME | LIVING**  
**Repository:** `haro1047on-ctrl/Bedding-Website` (`D:\Morfe work\bedding website`)  
**Active Branch:** `feature/loomhouse-phase-1-brand-foundation` (`HEAD` `79e74c0b9515d5a003d0609f52f7a68927fc604a`)  
**Preserved MORFE Baseline:** `feature/phase-6-bed-builder` (`a32105523e3be01dd87a35b3cc81c20fad543776`) / Tag `baseline/morfe-phase-6.1.1`  
**Authoritative Brand Reference:** [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) (`6,917,338` bytes, 4 pages)  
**Audit Date:** 2026-12-03  
**Mode:** Strictly Read-Only Audit & Combined Specification (Zero Application Source Code Modified)  

---

## Table of Contents
1. [Executive Summary & Execution Gate Verification](#1-executive-summary--execution-gate-verification)
2. [Part A — Loomhouse Brand Asset Audit](#2-part-a--loomhouse-brand-asset-audit)
3. [Part B — Existing MORFE Product Listing Baseline](#3-part-b--existing-morfe-product-listing-baseline)
4. [Part C — Protected Functionality Register & Preservation Contract](#4-part-c--protected-functionality-register--preservation-contract)
5. [Part D — Brand-to-Interface Mapping Proposal](#5-part-d--brand-to-interface-mapping-proposal)
6. [Part E — Blockers, Unresolved Decisions & Readiness Verdict](#6-part-e--blockers-unresolved-decisions--readiness-verdict)

---

## 1. Executive Summary & Execution Gate Verification

This combined report unifies the three Phase 1B deliverables ([LOOMHOUSE_PHASE_1B_BRAND_ASSET_AUDIT.md](file:///d:/Morfe%20work/bedding%20website/LOOMHOUSE_PHASE_1B_BRAND_ASSET_AUDIT.md), [LOOMHOUSE_PHASE_1B_PRODUCT_LISTING_BASELINE.md](file:///d:/Morfe%20work/bedding%20website/LOOMHOUSE_PHASE_1B_PRODUCT_LISTING_BASELINE.md), and [LOOMHOUSE_PHASE_1B_BRAND_TO_INTERFACE_MAPPING.md](file:///d:/Morfe%20work/bedding%20website/LOOMHOUSE_PHASE_1B_BRAND_TO_INTERFACE_MAPPING.md)) into a single reference document.

### 1.1 Phase 1A Execution Gate Status
Verified live before beginning Phase 1B inspection:
- **[LOOMHOUSE_PHASE_1A_RECONCILIATION_REPORT.md](file:///d:/Morfe%20work/bedding%20website/LOOMHOUSE_PHASE_1A_RECONCILIATION_REPORT.md):** Present and verified (`91` lines).
- **MORFE Baseline Intact:** Branch `feature/phase-6-bed-builder` and annotated tag `baseline/morfe-phase-6.1.1` both resolve strictly to `a32105523e3be01dd87a35b3cc81c20fad543776`. The previous uncommitted Test 27 modification in `scripts/test_phase6_bed_studio.cjs` was archived safely in gitignored `scratch/` and restored to committed `LF` blob `490ed95a6153e30029b1bffdadc98d86ea350702`.
- **Loomhouse Branch Active:** `feature/loomhouse-phase-1-brand-foundation` (`HEAD` `79e74c0b9515d5a003d0609f52f7a68927fc604a`, `git merge-base` = `a32105523e3be01dd87a35b3cc81c20fad543776`).
- **Baseline Static Check (`feature/loomhouse-phase-1-brand-foundation`):** `npx tsc --noEmit` executed live during Phase 1B (`TSC=0`).

---

## 2. Part A — Loomhouse Brand Asset Audit

### 2.1 Specifications Extracted from `Loom house branding.pdf` (4 Pages Inspected Directly)

#### Identity & Copy (Pages 1–2)
- **Official Brand Name:** `Loomhouse` (stylized mixed-case title lockup, not all-caps `LOOMHOUSE`).
- **Official Descriptor:** `TEXTILES  |  HOME  |  LIVING` (tracked clean uppercase sans-serif separated by vertical pipes).
- **Identity Rationale (Page 2 verbatim):**
  > *"The Loomhouse identity is built around connection and continuity. The flowing letterforms and interwoven details subtly reflect the idea of weaving, while the refined typography keeps the brand feeling elegant, timeless, and contemporary."*

#### Wordmark & Monogram Characteristics (Pages 1, 2, 4)
- **Primary Wordmark (`Loomhouse`):** Custom high-contrast display serif with bespoke flowing ligatures: flat horizontal foot joining `L` to `o`, continuous double-loop connecting `o-o`, tall `h` ascender sweeping into an underline curve beneath `h-o-u` that threads through the `o` bowl of `house`, finishing cleanly across `s` and `e`.
- **Lockups Demonstrated:**
  1. Primary Horizontal Lockup (`Loomhouse` above single-line `TEXTILES | HOME | LIVING`) in Deep Brown (`#2C1F16`) on white/Warm Beige and reversed in Warm Beige (`#EBDEC7`) on Deep Brown.
  2. Vertical Hangtag Lockup (Page 4 top-right): `Loomhouse` above stacked three-line `TEXTILES` / `HOME` / `LIVING`.
  3. Standalone Wordmark (`Loomhouse` without descriptor, Page 2).
- **Secondary Monogram:** Minimal interwoven twin-loop calligraphic emblem echoing the wordmark's `oo` connection. **Must NOT be substituted with a generic geometric infinity glyph (`∞`).**

#### Official Colour Palette (Pages 3 & 4)
| Swatch Label in PDF | Official Hex | Identity Name | Visual Role Shown on Page 4 |
|---|---|---|---|
| `ebdec7` | **`#EBDEC7`** | Warm Beige | Primary light ground (lit backdrop, woven cotton tags, gift box face, embossed paper, reversed light logo ink on dark brown blocks). |
| `c8baaf` | **`#C8BAAF`** | Muted Taupe | Natural textured textile weave, woven twill ribbon background, soft debossed stationery/packaging. |
| `2c1f16` | **`#2C1F16`** | Deep Brown | Primary dark wordmark/monogram ink on light surfaces, dark luxury contrast blocks, deep tactile backdrop. |

#### Official Typography & Brand Mood (Pages 3 & 4)
- **Specified Fonts (Page 3):** **`Acros`** (shown via `ACROS` / `ABC`, high-contrast flared display serif matching the wordmark curves) and **`Helvetica Neue`** (shown via `Helvetica Neue` / `AaBbCc`, clean neo-grotesque sans-serif).
- **Ambiguity:** Page 3 does **not** formally declare heading vs. body role assignments, weight matrices, minimum clear-space dimensions, or light utility surface rules beyond `#EBDEC7`/`#C8BAAF`/`#2C1F16`.
- **Photographic & Material Mood (Page 4):** Warm beige daylight casting botanical shadows, linen/twill weaves, stitched fabric labels, embossed natural stationery, matte tonal gift boxes. Zero saturated bright hues or stark `#000000` black surfaces.

### 2.2 Repository Brand Asset Verification (`public/`, `src/`, `C:\Windows\Fonts`)

Recursive filesystem checks confirmed `public/` contains `162 .jpg` (`158` in `sheetsociety-catalog` + `4` in `sheetsociety-features`), `4 .png` (`sheetsociety-usps`), `1 .ttf`, `4 .otf`, and **`0` SVG/AI/EPS/PDF/font-license files**:

| Category | Asset / Item | Location / State | Readiness |
|---|---|---|---|
| **1. Officially Supplied** | [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) (`6,917,338` B) | Tracked at repo root | Reference PDF only — not an editable SVG or webfont bundle. |
| **2. PDF Visual References (Not Files)** | Wordmark, Hangtag Lockup, Monogram, Acros/Helvetica specimens, Page 4 board | Inside PDF Pages 1–4 | Visual ground truth only; recreating/tracing logos is prohibited. |
| **3. Missing (Hard Blockers)** | Original Wordmark vector (`.svg`/`.ai`/`.eps`) | Absent (`Header.tsx` & `Footer.tsx` render `<span>MORFE</span>`) | **BLOCKED** — Must supply dark (`#2C1F16`) & light (`#EBDEC7`) `.svg` files. |
| **3. Missing (Hard Blockers)** | Original Monogram vector (`.svg`/`.ai`/`.eps`) | Absent (`index.html` uses wave `∿` `#49372F` favicon) | **BLOCKED** — Must supply `.svg` files for marks & favicon. |
| **3. Missing (Hard Blockers)** | **Acros** font binaries & license docs | Absent from `public/fonts/` & `C:\Windows\Fonts` | **BLOCKED** — Requires licensed `.woff2`/font files. |
| **3. Missing (Hard Blockers)** | **Helvetica Neue** font binaries & license docs | Absent from `public/fonts/` & `C:\Windows\Fonts` | **BLOCKED** — Requires licensed `.woff2`/font files or approved fallback policy. |
| **4. Legacy Assets (Need Decision)** | 5 Sheet Society fonts in `public/fonts/` + unused Google Fonts (`index.html`) | `basis-grotesque-*`, `awesome-serif-var-vf.ttf`, `basic-bradfordLL-regular.otf`; `Cormorant Garamond` / `DM Sans` | Replace cleanly once Loomhouse fonts arrive. |
| **4. Legacy Assets (Need Decision)** | 4 USP PNGs (`public/assets/sheetsociety-usps/`) & 4 Feature JPGs (`sheetsociety-features/`) | Includes `bcorp.png` (`Certified B Corp`) | Remove `bcorp.png` & unverified Sheet Society policy graphics; confirm replacement photos. |
| **4. Legacy Assets (Protected Baseline)** | `158` catalog `.jpg` assets in `public/assets/sheetsociety-catalog/` | Verified against `imageManifest.json` (`926` entries) | Protected for PLP baseline until client confirms final Loomhouse SKU photography. |
| **4. Legacy Brand Strings** | `MORFE` (`10` code files + `167` SKU subtitles in `mockData.ts`) & `SEREIN` (`6` files) | `Header`, `Footer`, `Hero`, `QualityTrust`, `App`, `SizeGuideModal`, `FabricCareModal`, `ArticleModal`, `BedStudio`, `package.json` | Scrub and replace under approved Phase 1C copy rules. |

---

## 3. Part B — Existing MORFE Product Listing Baseline

Verified directly across [CatalogView.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CatalogView.tsx), [ProductCard.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductCard.tsx), [filterUtils.ts](file:///d:/Morfe%20work/bedding%20website/src/utils/filterUtils.ts), [SearchModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SearchModal.tsx), [ProductDetailModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductDetailModal.tsx), [CartDrawer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CartDrawer.tsx), [App.tsx](file:///d:/Morfe%20work/bedding%20website/src/App.tsx), [format.ts](file:///d:/Morfe%20work/bedding%20website/src/utils/format.ts), [mockData.ts](file:///d:/Morfe%20work/bedding%20website/src/data/mockData.ts), [products.ts](file:///d:/Morfe%20work/bedding%20website/src/data/products.ts), and [imageManifest.json](file:///d:/Morfe%20work/bedding%20website/src/data/imageManifest.json):

1. **Grid & Responsive Behaviour (`CatalogView.tsx:258, 704–734`):** Max `1440px` container (`grid-cols-2` mobile / `md:grid-cols-3` tablet / `lg:grid-cols-4` desktop), dynamic breadcrumb & editorial category banner (`getCategoryDescription()`), live `[data-testid="product-count-badge"]`, and empty-state reset view (`[data-testid="empty-reset-filters"]`).
2. **Product Card Composition (`ProductCard.tsx:39–204`):** `div[data-testid="product-card"]` containing an `aspect-[4/5]` image stage, top-left badges (`Bestseller`, `New`), mobile floating Quick View icon button (`sm:hidden`) + desktop hover Quick View bar (`hidden sm:flex`), material + star rating header, clickable 2-line title `<h3>`, `${activeColor.name} · ${product.threadCountOrWeight}`, inline swatches row (`<= 5` swatches + `+N`), and PKR pricing row.
3. **Image Presentation & Hover Behaviour (`ProductCard.tsx:17–65, 152–181`):** `activeColor = hoverColor || selectedColor` resets cleanly per `product.id`. Hovering swatches updates card preview; pointer transit inside the card keeps `hoverColor` intact when clicking `"Quick View"`. Card stage hover (`isHovered && !hoverColor`) previews `activeGallery[1] || currentImage` at `scale-[1.02]`.
4. **Colourway Image Isolation (6 UI Components):** Strictly resolves `selectedColor.gallery[0]` -> `selectedColor.image` -> `"Photography Unavailable"` (`ImageOff`) placeholder naming `selectedColor.name`. Zero fallback to `product.images` or sibling colourways. `ProductDetailModal.tsx:184–214` resets `selectedImageIndex` to `0` on colour change while preserving `quantity`.
5. **Product Names & Pricing (`format.ts:4–6`, `ProductCard.tsx:37, 186–198`):** `formatPKR()` renders `Rs. X` (`en-PK`). Cards display `From Rs. <minPrice>` when `minPrice !== maxPrice`, or `product.price` + optional strike-through `salePrice`.
6. **Variant Pricing (`ProductDetailModal.tsx:136, 496, 524–530`, `App.tsx:133–167`):** Evaluates `(product.variantPrices && product.variantPrices[selectedSize]) || product.price`, renders size-specific PKR price on each size button, and passes explicit `unitPrice` into composite-keyed cart items (`` `${product.id}-${color.name}-${size}` ``).
7. **Availability & Sold-Out States (`filterUtils.ts:106–166`, `ProductDetailModal.tsx:119–130, 194–212, 501–583`):** `isSizeAvailable(product, size, selectedColors)` checks `product.unavailableSizes` and per-colour `product.colorUnavailableSizes[c.name]`. Unavailable size buttons disable with strike-through `"Sold Out"` label; colour switches auto-fallback to the first available size with toast banner or disable `"Add to Bag"` (`<Size> Sold Out in <Color>`).
8. **Filtering & Sorting (`filterUtils.ts:11–80, 171–234`):** 4 facet groups (`13` categories, `17` materials, `15` colours, `9` sizes) enforcing **OR within a facet** + **AND across facets** + availability-aware `isSizeAvailable()` matching, plus deterministic non-mutating sorting (`featured`, `price-low`, `price-high`, `rating`).
9. **Faceted Filter Counts (`filterUtils.ts:240–294`):** `computeFacetCounts()` implements true disjunctive faceting (filtering by all *other* active facet groups before counting each option), rendered live across category pills, desktop dropdowns, and mobile filter drawer.
10. **URL-Persistent Filters (`filterUtils.ts:325–488`, `CatalogView.tsx:36–130`, `App.tsx:100–123`):** `parseUrlFilters()` supports `category`, `fabric`/`material`, `color`/`colour`, `size`, `sort`, comma-separated values, repeated query params, and rejects unknown options cleanly. `serializeUrlFilters()` outputs canonical keys (`color`, `fabric`, etc.), preserves unrelated parameters (`utm_campaign`, `ref`) and `#hash` fragments across `pushState`, browser Back/Forward (`popstate`), and full reloads.
11. **Search (`SearchModal.tsx`):** Modal input auto-focus, Escape dismissal, 6 quick-search chips (`Eve Linen`, `Darcy Corduroy`, etc.), live substring match across `name`/`category`/`material`/`description`/`colors[].name`, 3-tier isolated thumbnails, and direct open to `ProductDetailModal`.
12. **Quick-View & Product Detail (`ProductDetailModal.tsx`, `App.tsx:82–86, 247–250`):** Opens pre-selected on hovered/active colourway (`initialColor`) and first available size; supports `?product=<id>` deep linking; includes swipe/arrow multi-image slider (suppressed when `<= 1` image exists), `Why You'll Love It` box, and accordions (`Fabric`, `Includes`, `Care`).
13. **Mobile Filtering & Navigation (`CatalogView.tsx:608–616, 737–951`, `Header.tsx:637–851`):** `button[data-testid="mobile-filter-open"]` opens slide-over `[data-testid="mobile-filter-drawer"]` with Category, Fabric, 2-col Colour swatches, 2-col Sizes, Reset, and `"View (N)"` button; `Header.tsx` provides `< lg` hamburger drawer with `>= 44px` touch hit targets.
14. **Data Synchronization:** 100% 3-store parity across `mockData.ts` (`167` `PRODUCTS`, `263` colourways), `products.ts` (`167` `SHEET_SOCIETY_PRODUCTS`), and `imageManifest.json` (`167` handles, `926` verified image assignments, `158` local JPGs + remote CDN URLs).

---

## 4. Part C — Protected Functionality Register & Preservation Contract

### 4.1 Non-Negotiable Preservation Rules
Loomhouse Phase 1 visual transformation **must not**: replace the catalogue, delete products/colourways, alter product IDs/inventory rules, replace `filterUtils.ts` disjunctive filtering or URL query/#hash persistence, redesign `ProductCard` layout contracts without approval, break `variantPrices`/availability, bypass 3-tier colourway image isolation, inject synthetic catalogue data/images, or leak `MORFE`/`SEREIN` strings.

### 4.2 Protected Functionality & Guarding Test Matrix
*(Note: Non-mutating checks `tsc --noEmit`, `validate-catalogue.cjs`, `test_components.cjs`, `test_filter_utils_unit.cjs`, and `test_gallery_isolation_unit.cjs` passed during Phase 1/1B preparation; CDP suites were not executed during read-only Phase 1B.)*

| ID | Protected Area | Exact Source Files & Functions | Guarding Verification Script(s) |
|---|---|---|---|
| **P1** | Catalogue & Asset Parity (`167` SKUs, `263` colourways, `926` manifest assignments) | `src/data/mockData.ts`, `src/data/products.ts`, `src/data/imageManifest.json` | [validate-catalogue.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/validate-catalogue.cjs) (`3,302` checks) |
| **P2** | Strict 3-Tier Colourway Image Isolation & Index `0` Reset | `ProductDetailModal.tsx` (`displayImages`, `handleSelectColor`), `ProductCard.tsx`, `CartDrawer.tsx`, `SearchModal.tsx`, `ShopTheLook.tsx`, `BedCanvasPreview.tsx` (`resolveLayerImage`) | `validate-catalogue.cjs`, [test_components.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_components.cjs) (`28`), [test_gallery_isolation_unit.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_gallery_isolation_unit.cjs) (`27`), [test_client_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_client_interactions.cjs) (`28` CDP) |
| **P3** | `ProductDetailModal` Hook Stability (`useMemo` above early return) | `ProductDetailModal.tsx:29–133` | `validate-catalogue.cjs`, `test_components.cjs`, `test_client_interactions.cjs` |
| **P4** | Swatch Hover Continuity -> Quick View & Dynamic Variant Pricing | `ProductCard.tsx`, `ProductDetailModal.tsx` (`currentUnitPrice`), `format.ts` (`formatPKR`) | [test_phase3_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase3_interactions.cjs) (`35` CDP) |
| **P5** | Colourway Availability, Sold-Out Gating & Cross-Colour Fallback | `filterUtils.ts` (`isSizeAvailable`), `ProductDetailModal.tsx`, `BedLayerAccordion.tsx` | `test_phase3_interactions.cjs`, [test_filter_utils_unit.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_filter_utils_unit.cjs) |
| **P6** | Disjunctive Faceted Filtering, Sorting & URL/`#hash` Persistence | `filterUtils.ts` (`parseUrlFilters`, `serializeUrlFilters`, `productMatchesFilters`, `sortProducts`, `computeFacetCounts`), `CatalogView.tsx`, `App.tsx` | `test_filter_utils_unit.cjs` (`60`), [test_phase5_filters.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase5_filters.cjs) (`66` CDP) |
| **P7** | Mega-Menu Traversal, 13 Categories, Pill Strip & Mobile `>= 44px` Targets | `Header.tsx`, `CategoryStrip.tsx`, `EditorialVignettes.tsx`, `CatalogView.tsx` | [test_phase4_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase4_interactions.cjs) (`117` CDP — Test 04 requires coordinated `"MORFE"` logo update in Phase 1C) |
| **P8** | Composite Cart Line Keys (`productId-color-size`) & Shipping/Subtotal Math | `App.tsx:143`, `CartDrawer.tsx` | `test_client_interactions.cjs`, `test_phase3_interactions.cjs`, `test_components.cjs` |
| **P9** | Bed Studio Phase 6.1.1 Defaults, Sizing Cascade & Disabled Phase 6.2 CTA | `src/components/BedStudio/*` | [test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) (`51` CDP — Test 03 requires coordinated active token check in Phase 1C; note `validate-catalogue.cjs` skips `BedStudio/` subdir) |

---

## 5. Part D — Brand-to-Interface Mapping Proposal

> Specs from [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) are marked **`[PDF OFFICIAL]`**; implementation proposals awaiting sign-off are marked **`[PROPOSAL — REQUIRES APPROVAL]`**.

### 5.1 Colours & Surface Roles
| Legacy MORFE/Sheet Society Tokens | Loomhouse Target Role | Authority | Interface Usage |
|---|---|---|---|
| `porcelain` (`#fbf9f6`), `oat` (`#D8CBB8`), `oat-light` (`#EAE4DA`), `#f4f2ec` | **`#EBDEC7` (Warm Beige)** | **`[PDF OFFICIAL]`** | Page canvas ground, resting editorial sections, mega-menu canvas, dark button text, footer light wordmark. |
| `oat-stone` (`#E2D9CC`), `sand-border` (`#e5e5e5`), undefined `sand-subtle` | **`#C8BAAF` (Muted Taupe)** | **`[PDF OFFICIAL]`** | `1px` borders/dividers, secondary structural pills/badges (with `#2C1F16` text only), soft swatch backing mats. |
| `umber` (`#000000`), `charcoal` (`#000000`), `#1b1b1b`, `#49372F` | **`#2C1F16` (Deep Brown)** | **`[PDF OFFICIAL]`** | Primary ink/headings/prices, primary CTAs, active category/filter pills, dark footer background, wordmark/monogram ink. |
| `chalk` (`#ffffff`) on cards/inputs/modals | Neutral White (`#FFFFFF`) or Light Linen Tint (`#F7F1E7`) | **`[PROPOSAL]`** | Crisp contrast behind 158 product JPGs, form `<input>` fields, and modal readability over `#EBDEC7`. |
| `soft-graphite` (`#404040`) | Stepped `#2C1F16` (`75%–80%` opacity) | **`[PROPOSAL]`** | Secondary descriptions, facet counts, subtitles (`>= 6.5:1` on `#EBDEC7`). |
| `#E6EFB4` / `#4B262B`, `#bc3636`, `#596451`, `#2E5E3A` | **Removed.** Use `#2C1F16` / `#EBDEC7` / `#C8BAAF` muted states | **`[PDF OFFICIAL]`** / **`[PROPOSAL]`** | Announcement bar, `"New"` badges, `"Added to Bag"`, focus outline (`#2C1F16`), validation notes. |

### 5.2 Accessibility & Contrast Verification (Computed sRGB Luminance)
- **Approved High-Contrast Pairs (WCAG AAA):**
  - `#2C1F16` on `#EBDEC7` = **12.02 : 1** | `#EBDEC7` on `#2C1F16` = **12.02 : 1**
  - `#2C1F16` on `#C8BAAF` = **8.44 : 1** | `#C8BAAF` on `#2C1F16` = **8.44 : 1**
  - `#2C1F16` on `#FFFFFF` = **15.97 : 1**
- **Prohibited Pairs (MUST AVOID):**
  - `#EBDEC7` text/icons on `#C8BAAF` (**1.42 : 1** FAIL)
  - `#C8BAAF` text/icons on `#FFFFFF` (**1.89 : 1** FAIL) — use `#C8BAAF` on light grounds strictly for borders, hairlines, and surfaces holding `#2C1F16` foreground ink.

### 5.3 Typography, Logo Placement & Component Mapping (`[PROPOSAL — REQUIRES APPROVAL]`)
- **Typography Role Assignment (`[BLOCKED ON FONT FILES]`):** Proposed **`Acros`** for editorial/category headings (`<h1>`, `<h2>`, modal titles) paired with **`Helvetica Neue`** for body, nav, swatches, pricing, and filter UI. Re-audit mobile `320px–390px` headline wrapping once `Acros` glyph widths are loaded.
- **Logo & Monogram Placement:**
  - `Header.tsx` (`data-testid="header-logo-button"`): Primary Wordmark + `TEXTILES | HOME | LIVING` SVG (`#EBDEC7`/`#FFFFFF` over hero, `#2C1F16` on solid `#EBDEC7`).
  - `Header.tsx` Mobile Drawer: Compact Wordmark SVG (`#2C1F16`).
  - `Footer.tsx`: `#2C1F16` footer surface with `#EBDEC7` Primary Lockup SVG + optional `#C8BAAF`/`#EBDEC7` Monogram mark.
  - `index.html`: Interwoven Monogram SVG favicon + `<title>Loomhouse | TEXTILES | HOME | LIVING</title>`.
- **PLP, Product Cards, Filters & Modals (`CatalogView`, `ProductCard`, `SearchModal`, `ProductDetailModal`):**
  - Preserve exact layout grids, `data-testid` selectors, and hover/isolation logic; migrate borders to `#C8BAAF`, inks/badges/selected pills to `#2C1F16`, backgrounds to `#EBDEC7` (plus approved light card/input ground), and `:focus-visible` ring to `2px solid #2C1F16`.
  - Unify inconsistent `rounded-full` vs `rounded-sm` button styling and eliminate undefined classes (`sand-subtle`, `rounded-xs`, `shadow-2xs`, `backdrop-blur-xs`).

---

## 6. Part E — Blockers, Unresolved Decisions & Readiness Verdict

### Hard Blockers Before Phase 1C Code Changes
1. **Missing Official SVG Assets:** Editable **Primary Wordmark** (`Loomhouse` + `TEXTILES | HOME | LIVING`) and **Secondary Monogram** vectors (`.svg`) in Dark (`#2C1F16`) and Light (`#EBDEC7`).
2. **Missing Font Files & Licenses:** Licensed `.woff2` (or `.otf`/`.ttf`) binaries for **`Acros`** and **`Helvetica Neue`** (or explicit interim fallback policy).
3. **Typography Assignment Sign-Off:** Client approval of `Acros` (headings) vs `Helvetica Neue` (body/UI).
4. **UI Surface & Accessibility Approvals:** Client approval on optional neutral light card/input ground (`#FFFFFF` / `#F7F1E7`) over `#EBDEC7`, unified button radius (`rounded-sm` vs `rounded-full`), muted `#2C1F16`/`#C8BAAF` error/success states, and legacy claim disposition (`Certified B Corp`, `bcorp.png`, `Melbourne & Lahore`, `concierge@morfe.com`, `ATELIER10`, `MORFE`/`SEREIN` strings).

**Audit Verdict:** Phase 1B inspection complete with **zero application code modified**. **Hold Phase 1C implementation** until hard brand asset blockers and UI sign-offs above are provided.
