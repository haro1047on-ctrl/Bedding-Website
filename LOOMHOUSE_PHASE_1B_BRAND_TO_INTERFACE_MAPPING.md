# LOOMHOUSE — PHASE 1B BRAND-TO-INTERFACE MAPPING

**Target Identity:** Loomhouse — `TEXTILES | HOME | LIVING` ([Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf))  
**Existing Structural Reference:** `feature/loomhouse-phase-1-brand-foundation` (`CatalogView.tsx`, `ProductCard.tsx`, `SearchModal.tsx`, `ProductDetailModal.tsx`, `Header.tsx`, `Footer.tsx`, `tailwind.config.js`, `src/index.css`)  
**Audit Date:** 2026-12-03  
**Mode:** Read-Only Architecture & Visual Mapping Proposal (Zero Source Modifications)  

> **Governance Rule:** Every specification drawn directly from [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) is tagged **`[PDF OFFICIAL]`**. Design interpretations, secondary opacities, light utility grounds, and component styling proposals are explicitly tagged **`[PROPOSAL — REQUIRES APPROVAL]`**.

---

## 1. Colour Palette Mapping (`#EBDEC7`, `#C8BAAF`, `#2C1F16`)

### 1.1 Official Tokens vs. Legacy Tokens Replaced
| Current Token / Inline Hex (MORFE) | Target Loomhouse Mapping | Authority | UI Role |
|---|---|---|---|
| `porcelain` (`#fbf9f6`), `oat-light` (`#EAE4DA`), `oat` (`#D8CBB8`), `#f4f2ec` | **`#EBDEC7` (Warm Beige)** (`loom-beige`) | **`[PDF OFFICIAL]`** | Primary warm editorial page ground, hero/section resting canvas, category/mega-menu background, dark-button ink (`#EBDEC7` on `#2C1F16`), dark footer wordmark. |
| `oat-stone` (`#E2D9CC`), `sand-border` (`#e5e5e5`), undefined `sand-subtle` | **`#C8BAAF` (Muted Taupe)** (`loom-taupe`) | **`[PDF OFFICIAL]`** | Hairline card/drawer/input dividers (`#C8BAAF` or translucent `#C8BAAF`), secondary structural strips, muted badge fills (always paired with `#2C1F16` text), image frame backing. |
| `umber` (`#000000`), `charcoal` (`#000000`), `umber-dark` (`#1e1e1e`), `#1b1b1b`, `#49372F` | **`#2C1F16` (Deep Brown)** (`loom-brown`) | **`[PDF OFFICIAL]`** | Primary text ink on `#EBDEC7`/`#C8BAAF`/`#FFFFFF`, primary CTA buttons, active filter pill/dropdown selected states, dark footer background (`#2C1F16`), wordmark/monogram dark strokes. |
| `chalk` (`#ffffff`) on cards/inputs/modals | Clean Warm Off-White / Neutral `#FFFFFF` or subtle `#F6F0E6` card ground | **`[PROPOSAL — REQUIRES APPROVAL]`** | Isolating 158 studio product JPGs (which have varied ivory/cream photography backdrops) and maintaining clean legibility inside modals & `<input>` controls over `#EBDEC7`. |
| `soft-graphite` (`#404040`) | `#2C1F16` at `75%–80%` opacity (`rgba(44, 31, 22, 0.78)`) | **`[PROPOSAL — REQUIRES APPROVAL]`** | Secondary descriptive metadata (`product.subtitle`, counts, helper labels) with strong contrast (`> 6.5:1` on `#EBDEC7`), keeping strictly within the Deep Brown tonal range. |
| `ss-banner` (`#E6EFB4`), `ss-banner-text` (`#4B262B`), `olive-ink` (`#596451`), `terracotta` (`#bc3636`), `#2E5E3A` | **Remove all unrelated bright/saturated accents.** Replace announcement bar with `#2C1F16` bg + `#EBDEC7` text (or `#C8BAAF`/50% + `#2C1F16` text); replace active/badge accents with `#2C1F16` & `#C8BAAF` | **`[PDF OFFICIAL]`** (prohibition of unrelated colours) / **`[PROPOSAL]`** (exact bar pairing) | Aligns header ticker, badges (`New`, `Bestseller`), active nav indicators, focus rings, and `"Added to Bag"` states cleanly with Page 4's understated earth palette. |

---

## 2. Typography Requirements & Unresolved Font Dependencies

- **Official Typefaces (`[PDF OFFICIAL]`):** **`Acros`** and **`Helvetica Neue`**.
- **Unresolved Dependencies (`[BLOCKED — MISSING ASSETS]`):**
  - Neither `Acros` nor `Helvetica Neue` font files exist in `public/fonts/` or locally, and no license documents exist.
  - Existing `@font-face` rules (`AwesomeSerifVAR`, `BradfordLLRegular`, `Basis Grotesque Pro`) and unused Google Fonts `<link>` tags (`Cormorant Garamond`, `DM Sans` in `index.html`) must remain flagged for removal once licensed Loomhouse `.woff2` bundles are supplied.
- **Proposed Type Role Assignment (`[PROPOSAL — REQUIRES APPROVAL]`):**
  - **Display / Editorial Headings** (`CatalogView.tsx` `<h1>` category title, `ProductDetailModal` `<h2>`, modal headers, hero/editorial headlines): **`Acros`** (`font-display` / `font-serif`), font-weight normal (`400`), preserving calligraphic editorial poise without artificial bolding.
  - **UI / Navigation / Product Cards / Filtering / Pricing** (`Header`, `CategoryStrip`, `CatalogView` controls & chips, `ProductCard` title/material/price, `CartDrawer`, `SearchModal`, `Footer` columns): **`Helvetica Neue`** (`font-sans`), tracked cleanly (`tracking-[0.18em]` for uppercase micro-labels/descriptor `TEXTILES | HOME | LIVING`; `tracking-normal` for readable product specs & prices).
- **Responsive Type Considerations:** `Acros` exhibits wide curved letterforms matching the Loomhouse wordmark (`Page 3`). Category titles (`"Blankets & Bed Covers"`, `"Protectors & Toppers"`) in `CatalogView.tsx:280` (`text-4xl sm:text-5xl lg:text-6xl`) must be re-tested across `320px`, `375px`, and `768px` viewports once real `Acros` metrics load to prevent word clipping or header overflow.

---

## 3. Wordmark & Monogram Placement Requirements

*Constraint: Placeholder text styling must not masquerade as the finished Loomhouse logo in production; SVG assets must replace text placeholders once delivered.*

1. **Desktop Header (`Header.tsx:227–241`) `[PROPOSAL]`:**
   - Replace plain text `<span>MORFE</span>` inside `button[data-testid="header-logo-button"]` with the **Primary Wordmark Lockup SVG** (`Loomhouse` + `TEXTILES | HOME | LIVING`).
   - Transparent-over-Hero state: Light `#EBDEC7` / `#FFFFFF` SVG variant (with subtle contrast protection over hero photography); scrolled / CatalogView / BedStudio solid header state: Deep Brown `#2C1F16` SVG variant on `#EBDEC7` ground.
2. **Mobile Navigation Drawer (`Header.tsx:650–663`) `[PROPOSAL]`:**
   - Replace `MORFE` / `The Quiet Atelier` header with **Standalone Wordmark SVG** (or Lockup SVG scaled cleanly within `max-w-sm` drawer header) in `#2C1F16` on `#EBDEC7`.
3. **Footer (`Footer.tsx:56–65`) `[PDF OFFICIAL ALIGNMENT]`:**
   - Deep Brown `#2C1F16` footer ground (matching Page 4 dark luxury panels) featuring **Warm Beige `#EBDEC7` Primary Lockup SVG** on the top-left brand column, with optional subtle **Monogram SVG** divider/watermark in `#C8BAAF`/`#EBDEC7`.
4. **Favicon & Tab Identity (`index.html:5–8`) `[PROPOSAL]`:**
   - Replace `∿` `#49372F` inline SVG favicon with the official **Interwoven Monogram SVG** (`#2C1F16` / adaptive `#EBDEC7` dark-mode SVG favicon), and update `<title>` to `Loomhouse | TEXTILES | HOME | LIVING`.
5. **Announcement Ticker (`Header.tsx:165–189`) `[PROPOSAL]`:**
   - Remove lime `#E6EFB4`/`#4B262B` banner and `MORFE Atelier` / `Melbourne & Lahore` strings; optionally render `Loomhouse` descriptor `TEXTILES | HOME | LIVING` or clean Deep Brown `#2C1F16` bar with `#EBDEC7` copy once client confirms shipping banner text.

---

## 4. Product Listing & Card Styling Mapping

### 4.1 Catalogue Background & Surface Treatment (`CatalogView.tsx`) `[PROPOSAL — REQUIRES APPROVAL]`
- **Page Ground (`CatalogView.tsx:258`):** Warm Beige `#EBDEC7` (or ultra-soft `#EBDEC7` tint / `#F7F1E7` light linen neutral if client prefers higher contrast separation behind `#EBDEC7` cards — requires approval).
- **Breadcrumb & Title Divider (`lines 263–291`):** Replace `#000000` / `#e5e5e5` with `#2C1F16` ink (`#2C1F16`/60% for inactive breadcrumb segments) and `1px` Muted Taupe `#C8BAAF` border lines.
- **Category Horizontal Pill Strip (`lines 294–329`):**
  - **Active Pill:** `bg-[#2C1F16] text-[#EBDEC7] border-[#2C1F16]` (**12.02:1** contrast).
  - **Inactive Pill:** Soft light surface (`#EBDEC7` or `#FFFFFF` if approved) with `border-[#C8BAAF] text-[#2C1F16] hover:border-[#2C1F16]`.
  - **Count Label `(count)`:** Must keep `>= 4.5:1` contrast (use `#2C1F16`/65% on light, `#C8BAAF` on dark `#2C1F16`, **never** `#C8BAAF` text on white/beige).

### 4.2 Product Card Composition (`ProductCard.tsx`) `[PROPOSAL — REQUIRES APPROVAL]`
Preserve exact DOM layout (`4:5` stage, badges, hover quick-view, material + rating, title, colour/weave line, `<= 5` swatches + `+N`, pricing row) while transforming styling:
- **Card Container (`line 42`):** Border `border-[#C8BAAF]` instead of `border-[#e5e5e5]`; subtle card background (`#F8F2E8` or `#FFFFFF` over `#EBDEC7` ground, OR `#EBDEC7` cards over lighter surface — requires approval so product cards clearly separate from page background).
- **Image Frame (`line 54`):** Warm neutral backdrop (`bg-[#EBDEC7]/40` or `bg-[#C8BAAF]/20`) behind 4:5 photography; `"Photography Unavailable"` placeholder (`lines 67–75`) styled with `#2C1F16`/40% `ImageOff` icon and `#2C1F16` label.
- **Status Badges (`lines 79–90`):**
  - `Bestseller`: `bg-[#2C1F16] text-[#EBDEC7]` (replaces `bg-black text-white`).
  - `New`: `bg-[#C8BAAF] text-[#2C1F16]` (**8.44:1** AAA contrast; replaces `bg-[#596451] text-white`).
- **Quick View Triggers (`lines 93–117`):** `#EBDEC7`/95% or `#FFFFFF`/95% pill/bar with `#2C1F16` text & `#C8BAAF` border, inverting cleanly on hover to `bg-[#2C1F16] text-[#EBDEC7]`.
- **Swatches Row (`lines 152–181`):** Keep true fabric hex fills (`color.hex`) untouched (`preserve` rule!); replace `ring-black` selected ring with `ring-[#2C1F16]`.
- **Pricing & Rating (`lines 125–199`):** Replace `text-black` / `fill-black` stars with `#2C1F16`. *(Caution: Never use `#C8BAAF` for `salePrice` strike-through or `PKR` label on light grounds — fails WCAG at 1.89:1; use `#2C1F16` at `55%–60%` opacity.)*

### 4.3 Filter Dropdown Toolbar, Active Chips & Mobile Filter Drawer (`CatalogView.tsx`) `[PROPOSAL — REQUIRES APPROVAL]`
- **Desktop Dropdown Triggers (`lines 335–590`):** Selected state `bg-[#2C1F16] text-[#EBDEC7] border-[#2C1F16]`; unselected `border-[#C8BAAF] text-[#2C1F16] hover:border-[#2C1F16]`. Dropdown menu panel gets `border-[#C8BAAF]` and checkbox ticks in `bg-[#2C1F16] border-[#2C1F16] text-[#EBDEC7]`. Replace `text-terracotta` `"Reset"` link with `text-[#2C1F16]` underlined link.
- **Active Filter Chips Row (`lines 637–699`):** Clean up undefined `shadow-2xs` class; use `border-[#C8BAAF] text-[#2C1F16] hover:border-[#2C1F16] hover:bg-[#C8BAAF]/20`.
- **Mobile Filter Drawer (`lines 737–951`):** Drawer surface `bg-[#EBDEC7]` (with clean contrast white/ivory option pills or `#C8BAAF`/30% containers), section headers `#2C1F16`, selected filter buttons `bg-[#2C1F16] text-[#EBDEC7]`, sticky bottom CTA `"View (N)"` in `bg-[#2C1F16] text-[#EBDEC7]`.

### 4.4 Search Modal & Product Detail Modal (`SearchModal.tsx`, `ProductDetailModal.tsx`) `[PROPOSAL — REQUIRES APPROVAL]`
- **Backdrop (`SearchModal.tsx:61`, `ProductDetailModal.tsx:233`):** `bg-[#2C1F16]/55 backdrop-blur-sm` (replaces pure `#000000` black overlay).
- **Modal Surfaces:** `#EBDEC7` ground (or clean approved warm off-white for crisp image gallery separation), `1px` `#C8BAAF` borders, `#2C1F16` headings (`Acros`), `#2C1F16` size selection tiles & primary `"Add to Bag"` button, `#C8BAAF` inactive borders.
- **Scrubbed States in `ProductDetailModal.tsx`:** Replace `#2E5E3A` bright green `"Added to Bag"` with subtle inverted `#C8BAAF` (`text-[#2C1F16]`) or Deep Brown `#2C1F16` confirmed check state; replace `#A39264` dot (`line 475`) with `#2C1F16`; replace `MORFE` comment (`line 375`).

---

## 5. Buttons, Borders & Interactive States Standardization (`[PROPOSAL — REQUIRES APPROVAL]`)

1. **Unified Border Radius:** Existing PLP uses `rounded-full` pills everywhere while `BedStudio` & `CartDrawer` use crisp `rounded-sm`/`rounded-none`. Recommend selecting ONE unified system before Phase 1C (e.g., `rounded-sm` crisp architectural buttons matching Page 4 woven labels & packaging, keeping `rounded-full` strictly for colour swatches and pill filters).
2. **Borders & Dividers:** Standardize all borders on `1px solid #C8BAAF` (`border-loom-taupe`), tightening to `#2C1F16` on `:hover` and `:focus-visible`. Remove all undefined `rounded-xs`, `shadow-2xs`, `backdrop-blur-xs`, and `bg-sand-subtle`.
3. **Interactive Focus Ring (`src/index.css:78–81`):** Replace `:focus-visible { outline: 2px solid #596451; }` with `:focus-visible { outline: 2px solid #2C1F16; outline-offset: 2px; }` (guarantees visible focus across `#EBDEC7`, `#C8BAAF`, and `#FFFFFF`).

---

## 6. Mobile Layout & Accessibility / Contrast Safeguards

### 6.1 Mobile Viewport Concerns (`320px`, `375px`, `390px`, `480px`, `768px`)
- **2-Column Product Grid (`grid-cols-2`):** At `320px` and `375px`, each card is ~`140px–165px` wide. If `Helvetica Neue` tracking or `Acros` serif titles wrap onto 3 lines, card heights may diverge. Keep `min-h-[2rem]` / `line-clamp-2` on card titles and keep padding (`p-3 sm:p-4`) unchanged.
- **Horizontal Category Pills & Swatch Overflow:** Preserve `overflow-x-auto` (`no-scrollbar` / `scrollbar-none`) and touch hit targets (`>= 44px` inside mobile nav/filter drawers).
- **Mobile Wordmark Scale:** Ensure the future **Loomhouse** SVG wordmark + `TEXTILES | HOME | LIVING` sub-descriptor stays crisp and legible (`>= 120px` wide) centered between the `44px` hamburger button and search/bag icons at `320px–375px`.

### 6.2 Strict Accessibility & Contrast Guardrails (Computed sRGB Luminance)
- **Safe High-Contrast Pairs (WCAG AAA):**
  - `#2C1F16` text/icons on `#EBDEC7` = **12.02 : 1**
  - `#EBDEC7` text/icons on `#2C1F16` = **12.02 : 1**
  - `#2C1F16` text/icons on `#C8BAAF` = **8.44 : 1**
  - `#C8BAAF` text/icons on `#2C1F16` = **8.44 : 1**
  - `#2C1F16` text/icons on `#FFFFFF` = **15.97 : 1**
- **Prohibited Low-Contrast Pairs (MUST AVOID):**
  - `#EBDEC7` text/icons on `#C8BAAF` = **1.42 : 1** (WCAG FAIL)
  - `#C8BAAF` text/icons on `#EBDEC7` = **1.42 : 1** (WCAG FAIL)
  - `#C8BAAF` text/icons on `#FFFFFF` = **1.89 : 1** (WCAG FAIL)
  - *Rule:* `#C8BAAF` on light grounds may ONLY serve as non-text structural borders, dividers, or background fills supporting `#2C1F16` foreground text.

---

## 7. Summary of Items Marked as Verified vs. Requiring Approval

- **PDF-Confirmed Specs (`[PDF OFFICIAL]`):** Name (`Loomhouse`), Descriptor (`TEXTILES | HOME | LIVING`), 3 Hexes (`#EBDEC7`, `#C8BAAF`, `#2C1F16`), 2 Fonts (`Acros`, `Helvetica Neue`), Wordmark + Monogram forms, prohibition of saturated off-brand colours.
- **Unblocked Technical Safeguards:** Preserving all 167 SKUs, 263 colourways, 3-tier isolation, `filterUtils.ts` disjunctive math, `variantPrices`, availability rules, and `CartItem` line keys.
- **Proposals Requiring Explicit Client Approval Before Phase 1C Implementation:**
  1. Supplying editable Wordmark & Monogram `.svg` files + licensed `.woff2` `Acros` and `Helvetica Neue` webfonts.
  2. Typography role split (`Acros` display headings / `Helvetica Neue` body & UI).
  3. Permission to use a subtle neutral light surface (`#FFFFFF` or light `#EBDEC7` tint) on product cards, form inputs, and modals over the `#EBDEC7` page canvas.
  4. Unified button radius (`rounded-sm` vs `rounded-full`) and muted error/success states replacing `#bc3636` & `#2E5E3A`.
  5. Policy copy scrub for unverified claims (`Certified B Corp`, `Melbourne & Lahore`, `concierge@morfe.com`, `ATELIER10`, `100-Night` vs `30-Day` guarantees).
