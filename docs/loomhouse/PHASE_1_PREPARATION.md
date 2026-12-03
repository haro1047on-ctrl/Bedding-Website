# LOOMHOUSE — PHASE 1 PRE-IMPLEMENTATION PREPARATION

**Target Brand:** Loomhouse — `TEXTILES | HOME | LIVING`  
**Source Codebase:** `haro1047on-ctrl/Bedding-Website` (previously `MORFE — The Quiet Atelier` / `SEREIN Atelier`)  
**Current Branch:** `feature/phase-6-bed-builder`  
**Current HEAD Commit:** `a32105523e3be01dd87a35b3cc81c20fad543776`  
**Preparation Date:** 2026-12-01  
**Mode:** Verification & Pre-Implementation Preparation Only (Zero Source Modifications)  

---

## 1. Executive Summary

This document establishes the technical, visual, and repository baseline required before implementing **Phase 1 (Loomhouse Brand & Design System Foundation)** of the migration from **MORFE** to **Loomhouse**.

Verification across Git status, filesystem assets, Tailwind/CSS configuration, React components, and read-only test suites shows that while the application architecture and TypeScript/data layers are healthy and well-tested, **Phase 1 implementation CANNOT safely begin yet**.

### Primary Findings
1. **Hard Brand Asset Blockers Exist:** None of the four required Loomhouse core brand assets—editable primary **Wordmark** (`SVG`), editable secondary **Monogram** (`SVG`), **Acros** font binaries, and **Helvetica Neue** font binaries—are present in the repository or installed locally. The only supplied brand document ([Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf)) is a static visual PDF unsuitable as production webfont or editable SVG source.
2. **Working Tree Requires Owner Reconciliation:** Git is **not clean**. An uncommitted modification exists in [scripts/test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) (reverting Test 27 from `pillowcases` back to `blanket`), alongside two untracked files ([Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) and [PHASE_0_LOOMHOUSE_MIGRATION_AUDIT.md](file:///d:/Morfe%20work/bedding%20website/PHASE_0_LOOMHOUSE_MIGRATION_AUDIT.md)). No Loomhouse Phase 1 branch should be cut until the working tree is intentionally reconciled.
3. **Accessibility & Typography Decisions Need Sign-Off:** Computing exact WCAG 2.1 luminance contrast ratios reveals that `#2C1F16` on `#EBDEC7` (**12.02:1**) and `#2C1F16` on `#C8BAAF` (**8.44:1**) achieve AAA contrast, whereas `#EBDEC7` on `#C8BAAF` (**1.42:1**) and `#C8BAAF` text on `#FFFFFF` (**1.89:1**) fail contrast requirements. Official approval is also needed for heading/body role assignment (`Acros` vs `Helvetica Neue`) and any neutral off-white card/form surface or semantic feedback tokens.
4. **Verified Read-Only Code & Data Baseline:** Direct execution of non-mutating verification checks confirms `npx tsc --noEmit` (`exit 0`), `scripts/validate-catalogue.cjs` (`3,302 checks passed`), `scripts/test_components.cjs` (`28/28 passed`), `scripts/test_filter_utils_unit.cjs` (`60/60 passed`), and `scripts/test_gallery_isolation_unit.cjs` (`27/27 passed`) all pass on the current workspace.

---

## 2. Git and Repository Readiness

Inspected via `git status`, `git branch -vv`, `git log -n 5 --oneline`, and `git diff scripts/test_phase6_bed_studio.cjs`:

- **Current Branch:** `feature/phase-6-bed-builder`
- **Tracking Remote:** `origin/feature/phase-6-bed-builder` (up to date)
- **Latest Commit (`HEAD`):** `a32105523e3be01dd87a35b3cc81c20fad543776` — `fix(phase6.1): correct scope boundaries, default layers, and verify 51-assertion test suite`
- **Preceding Ancestry:**
  - `ad591fc` — `feat: implement Bed Studio foundational interactive configurator and vector canvas preview`
  - `4d6144e` — `docs(phase-5): reconcile final verification evidence`
  - `aec2928` — `test(phase4): add six missing mega-menu navigation tests and finalize 117-test suite coverage`
- **Staged Changes:** None (`no changes added to commit`).
- **Modified Unstaged Files (1):**
  - [scripts/test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) — Diff shows whitespace adjustments in `cleanup()` (`catch (e) { }`) and Test 27 reverted from checking `div[data-layer-accordion="pillowcases"]` back to `div[data-layer-accordion="blanket"]` for `data-testid="incompatible-size-notice"`. *(Evidence from `BedStudioView.tsx` & `mockData.ts` indicates `rory-washed-cotton-bed-cover-mahogany` supports `King`, so Test 27 in its modified form will fail when `masterSize` is switched to `King`.)*
- **Untracked Files (2):**
  - [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) (`1,609,338` bytes) — Authoritative 4-page brand PDF.
  - [PHASE_0_LOOMHOUSE_MIGRATION_AUDIT.md](file:///d:/Morfe%20work/bedding%20website/PHASE_0_LOOMHOUSE_MIGRATION_AUDIT.md) — Phase 0 audit deliverable.
  - *(Note: Once written, `docs/loomhouse/PHASE_1_PREPARATION.md` will also be untracked until committed.)*

### Safety Verdict for Creating a Phase 1 Branch
- **Current Working-Tree State:** **NOT CLEAN — Action Required Before Branching.**
- Because `scripts/test_phase6_bed_studio.cjs` has an unverified unstaged modification and documentation/brand reference files are untracked, branching and committing right away would either carry an unintended regression into Phase 1 or pollute commits.
- **Recommended Safe Procedure (Upon User Confirmation):**
  1. Confirm with the repository owner whether to revert `scripts/test_phase6_bed_studio.cjs` back to committed `a321055` (`pillowcases` assertion) or preserve it separately.
  2. Decide whether [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf), [PHASE_0_LOOMHOUSE_MIGRATION_AUDIT.md](file:///d:/Morfe%20work/bedding%20website/PHASE_0_LOOMHOUSE_MIGRATION_AUDIT.md), and `docs/loomhouse/PHASE_1_PREPARATION.md` should be committed as a prep documentation commit or stored in `docs/loomhouse/`.
  3. **Recommended Baseline Commit:** `a32105523e3be01dd87a35b3cc81c20fad543776` (the latest verified Phase 6.1.1 compliance baseline, or a clean docs-only commit directly atop `a321055`).
  4. **Recommended Phase 1 Branch Name:** `feature/loomhouse-phase-1-brand-foundation` (branched after clean baseline confirmation).

---

## 3. Brand Asset Inventory

Searched workspace recursively (`Get-ChildItem -Recurse -Include *.svg,*.woff,*.woff2,*.ttf,*.otf,*.pdf,*.ai,*.eps`) and local system font directory (`C:\Windows\Fonts`):

| Required Asset | Exists? | Exact Path / Location Found | Format & Web Suitability | Implementation Readiness |
|---|---|---|---|---|
| **Primary Loomhouse Wordmark** (`Loomhouse` + `TEXTILES \| HOME \| LIVING`) | **No** | None (`public/assets/` holds only `sheetsociety-catalog/`, `sheetsociety-features/`, `sheetsociety-usps/`) | Embedded visually inside [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) (Pages 1, 2, 4). PDF screenshots are not editable vector web assets. | **BLOCKED** — Must supply clean `.svg` (dark `#2C1F16` and light `#EBDEC7` variants). Must **not** be typed as HTML text or approximated. |
| **Secondary Loomhouse Monogram** (interwoven continuity loop) | **No** | None (`index.html` favicon uses inline SVG `∿` in `#49372F`) | Embedded visually inside [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) (Pages 2, 4). | **BLOCKED** — Must supply clean `.svg` for UI marks & favicon. Must **not** substitute an infinity icon (`∞`). |
| **Acros Font Files** | **No** | None in `public/fonts/`, `dist/fonts/`, or `C:\Windows\Fonts` | Existing fonts in `public/fonts/` are `awesome-serif-var-vf.ttf` (`72,660` B) and `basic-bradfordLL-regular.otf` (`168,356` B). | **BLOCKED** — Requires licensed `.woff2` (preferred) or `.ttf`/`.otf` webfont files + license confirmation. |
| **Helvetica Neue Font Files** | **No** | None in `public/fonts/`, `dist/fonts/`, or `C:\Windows\Fonts` | Existing sans fonts in `public/fonts/` are `basis-grotesque-regular-pro.otf` (`111,992` B), `basis-grotesque-medium-pro.otf` (`112,452` B), and `basis-grotesque-bold-pro.otf` (`111,256` B). | **BLOCKED** — Requires licensed `.woff2` (Regular/Medium/Bold weights as needed) or explicit client fallback policy approval. |
| **Official Brand Documentation** | **Yes** | [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) (`1,609,338` B) | 4-page PDF specification covering Lockup, Wordmark/Monogram narrative, 3 hex colours, 2 typeface names, and physical application board. | **Ready as visual reference only** — Incomplete regarding heading/body font rules, web spacing/elevation, and extended UI states. |

---

## 4. Typography and Colour Specification

Every item below explicitly separates **OFFICIAL (PDF-Confirmed)** values from **PROPOSED (Requires Client Approval)** specifications.

### 4.1 Official vs. Proposed Colour Palette

| Semantic Role | Colour Name & Hex | Status | Evidence / Rationale |
|---|---|---|---|
| **Primary Warm Surface** | Warm Beige `#EBDEC7` | **OFFICIAL (PDF Page 3 & 4)** | Shown on Page 3 swatch `ebdec7` and used as light stone/paper/fabric backdrop on Page 4. |
| **Secondary Neutral / Textile Tone** | Muted Taupe `#C8BAAF` | **OFFICIAL (PDF Page 3 & 4)** | Shown on Page 3 swatch `c8baaf` and visible across woven linen/packaging surfaces on Page 4. |
| **Primary Dark Surface & Ink** | Deep Brown `#2C1F16` | **OFFICIAL (PDF Page 3 & 4)** | Shown on Page 3 swatch `2c1f16`; used for primary dark wordmark, monogram, and dark cards on Pages 1–4. |
| **Soft Light Card / Input Ground** *(e.g. product photo mats, inputs, contrast against `#EBDEC7`)* | Off-White / Warm Ivory (e.g. `#F7F1E7` or `#FFFFFF`) | **PROPOSED — Requires Approval** | Page 1–3 background canvas is white (`#FFFFFF`); subtle lighter surface or pure white prevents washed-out e-commerce forms and isolates product cards over `#EBDEC7`. Cannot be adopted silently. |
| **Primary Text on Light Grounds** | Deep Brown `#2C1F16` | **OFFICIAL / DIRECT DERIVATION** | Directly matches Page 1–3 logo & text colour; gives **12.02:1** contrast on `#EBDEC7` and **15.97:1** on `#FFFFFF`. |
| **Secondary Text on Light Grounds** | Muted Deep Brown (e.g. `#2C1F16` at `75%` opacity, `rgba(44,31,22,0.75)`) | **PROPOSED — Requires Approval** | `#C8BAAF` fails contrast as text on `#EBDEC7` (**1.42:1**) and `#FFFFFF` (**1.89:1**). Opacity-stepped `#2C1F16` keeps strict monochrome-brown harmony while meeting WCAG AA (`> 4.5:1`). |
| **Primary Text on Dark Grounds (`#2C1F16`)** | Warm Beige `#EBDEC7` | **OFFICIAL (PDF Page 4)** | Directly demonstrated on Page 4 dark-brown monogram/wordmark cards (**12.02:1** contrast). |
| **Secondary Text on Dark Grounds (`#2C1F16`)** | Muted Taupe `#C8BAAF` | **OFFICIAL-DERIVED / PROPOSED** | Directly meets AAA (**8.44:1**) on `#2C1F16` for muted footer metadata and captions. |
| **Borders & Dividers** | Muted Taupe `#C8BAAF` (or `rgba(44, 31, 22, 0.16)`) | **PROPOSED — Requires Approval** | Replaces current `#e5e5e5` and `sand-border` cleanly inside official tonal family. |
| **Semantic Status Accents** *(Out-of-stock, validation error, success)* | Tinted Deep Brown badges / subtle Taupe borders (avoiding current `#bc3636`, `#2E5E3A`, `#596451`) | **PROPOSED — Requires Approval** | PDF prohibits unrelated saturated brand colours (`#E6EFB4`, bright red, bright green). Client must confirm whether muted Deep Brown/Taupe states cover UI errors or if subtle functional semantics are allowed. |

### 4.2 Mathematical WCAG 2.1 Contrast Verification Matrix

Computed directly against sRGB luminance formula:

| Foreground / Background Pair | Contrast Ratio | WCAG 2.1 AA Normal (`>= 4.5:1`) | WCAG 2.1 AA Large (`>= 3.0:1`) | Usage Guidance |
|---|---|---|---|---|
| `#2C1F16` on `#EBDEC7` | **12.02 : 1** | **PASS (AAA)** | **PASS (AAA)** | Primary UI pairing (light beige background, deep brown text). |
| `#EBDEC7` on `#2C1F16` | **12.02 : 1** | **PASS (AAA)** | **PASS (AAA)** | Primary dark section pairing (footer, dark buttons, dark banners). |
| `#2C1F16` on `#C8BAAF` | **8.44 : 1** | **PASS (AAA)** | **PASS (AAA)** | Safe for badges, pills, or taupe buttons with deep brown text. |
| `#C8BAAF` on `#2C1F16` | **8.44 : 1** | **PASS (AAA)** | **PASS (AAA)** | Safe for secondary footer copy, divider icons, subtle text on dark surfaces. |
| `#2C1F16` on `#FFFFFF` *(if approved)* | **15.97 : 1** | **PASS (AAA)** | **PASS (AAA)** | Maximum clarity for dense modal copy/inputs if neutral white surfaces are approved. |
| `#EBDEC7` on `#C8BAAF` | **1.42 : 1** | **FAIL** | **FAIL** | **PROHIBITED** for text or icons; never render Warm Beige text over Muted Taupe fills. |
| `#C8BAAF` on `#FFFFFF` *(if used)* | **1.89 : 1** | **FAIL** | **FAIL** | **PROHIBITED** for text/icons; permissible **only** as decorative non-text hairline border. |

### 4.3 Typography Specification & Hierarchy

- **Official Specified Fonts (PDF Page 3):** `Acros` and `Helvetica Neue`.
- **Official Assignment Status:** **Unspecified.** The PDF renders `ACROS` / `ABC` and `Helvetica Neue` / `AaBbCc` without written assignment rules.
- **Proposed Assignment (Requires Explicit Approval):**
  - `font-display` / `font-serif` (Headings `h1`, `h2`, `h3`, editorial titles): **`'Acros', Georgia, serif`**
  - `font-sans` (Body paragraphs, navigation, pricing, metadata, buttons, form controls): **`'Helvetica Neue', Helvetica, Arial, sans-serif`**
- **Responsive Typography Considerations:**
  - `Acros` is a high-contrast flared serif with wide uppercase/lowercase bowls and swash-like strokes matching the Loomhouse wordmark (`Page 3`). Compared to `AwesomeSerifVAR`, `Acros` will alter line-wrapping on hero headlines (`Hero.tsx:323`), catalog `h1` (`CatalogView.tsx:280`), and 2-line product card titles (`ProductCard.tsx:139`).
  - Existing tracking values like `tracking-[0.26em]` and `tracking-[0.22em]` (currently paired with uppercase `Basis Grotesque`) should be re-calibrated once actual `Acros` / `Helvetica Neue` metrics are loaded, especially across `320px`, `375px`, and `390px` viewports.

### 4.4 Proposed Button & Interactive State Grammar (Requires Approval)

Existing components conflict (`rounded-full` pills in `Hero.tsx` / `CatalogView.tsx` / `ProductDetailModal.tsx` vs sharp `rounded-none`/`rounded-sm` buttons in `CartDrawer.tsx` / `Newsletter.tsx` / `BedStudio`).

- **Proposed Direction (Consistent with Page 4 Minimal Packaging & Hangtags):** Crisp minimal radius (`rounded-sm` / `2px` or `0px` — requires client preference vs `rounded-full` pill):
  - **Primary CTA:** Fill `#2C1F16`, text `#EBDEC7`, hover `#3D2D22` (subtle tonal shift of `#2C1F16`), `:focus-visible` outline `2px solid #2C1F16` (`offset 2px`).
  - **Secondary CTA:** Transparent or `#EBDEC7` fill, border `1px solid #2C1F16` (or `#C8BAAF`), text `#2C1F16`, hover fill `#C8BAAF`/30%.
  - **Dark Surface CTA (e.g. Footer):** Fill `#EBDEC7`, text `#2C1F16`, hover `#C8BAAF`.
  - **Disabled State:** `#C8BAAF` fill/border at `45%` opacity, `#2C1F16` text at `45%` opacity (`cursor-not-allowed`, `aria-disabled="true"`).

---

## 5. Existing Application Impact Analysis

Every file in `src/` and root configuration impacted by Phase 1 brand, token, font, and metadata changes:

### 5.1 Core Design System, Entry & Metadata Files
1. **[tailwind.config.js](file:///d:/Morfe%20work/bedding%20website/tailwind.config.js):**
   - Replace MORFE/Sheet-Society tokens (`porcelain: '#fbf9f6'`, `chalk: '#ffffff'`, `oat`, `oat-light`, `oat-stone`, `umber: '#000000'`, `olive-ink: '#596451'`, `olive-light`, `terracotta: '#bc3636'`, `terracotta-muted`, `clay-rose`, `dusk-blue`, `charcoal: '#000000'`, `soft-graphite: '#404040'`, `sand-border: '#e5e5e5'`, `ss-banner: '#E6EFB4'`, `ss-banner-text: '#4B262B'`) with semantic Loomhouse tokens anchored to `#EBDEC7`, `#C8BAAF`, and `#2C1F16`.
   - Fix **4 currently undefined Tailwind utilities** spotted across the repo (`sand-subtle`, `rounded-xs`, `shadow-2xs`, `backdrop-blur-xs`) so styles stop silently dropping.
   - Replace `fontFamily` tokens (`GrotesqueRegular`, `GrotesqueMedium`, `GrotesqueBold`, `AwesomeSerifVAR`, `BradfordLLRegular`) with `Acros` and `Helvetica Neue` mappings.
2. **[src/index.css](file:///d:/Morfe%20work/bedding%20website/src/index.css):**
   - Replace 5 existing `@font-face` rules (`/fonts/basis-grotesque-*`, `awesome-serif-var-vf.ttf`, `basic-bradfordLL-regular.otf`) with Loomhouse `@font-face` rules.
   - Update `:root` custom properties (`--color-*`), `html` ground/foreground (`#fbf9f6` / `#000000` -> Loomhouse), custom scrollbar colours (`#F4F0E8`, `#D8CBB8`, `#49372F` -> `#EBDEC7`/`#C8BAAF`/`#2C1F16`), and `:focus-visible` outline (`#596451` -> `#2C1F16`).
3. **[index.html](file:///d:/Morfe%20work/bedding%20website/index.html):**
   - Update `<title>` (`MORFE | Refined Bedding & Considered Living`), `<meta name="description">`, and `<body>` utility classes.
   - Replace SVG favicon (`∿` in `#49372F`) with Loomhouse Monogram asset once supplied.
   - Remove unused Google Fonts `<link>` tags for `Cormorant Garamond` and `DM Sans` (lines 11–13).
4. **[package.json](file:///d:/Morfe%20work/bedding%20website/package.json):**
   - Legacy `"name": "serein-atelier-bedding"` should be updated cleanly to a Loomhouse identifier (coordinate `package-lock.json` impact if modified).

### 5.2 Shared Components & Legacy Brand Reference Map

| File | Current Brand / Token Dependencies | Phase 1 Impact & Regression Risks |
|---|---|---|
| **[src/App.tsx](file:///d:/Morfe%20work/bedding%20website/src/App.tsx)** | Checkout alert mentions `SEREIN Atelier` (`line 182`); toast dot `bg-olive-ink`; shell `bg-porcelain text-soft-graphite`. | Scrub `SEREIN Atelier` copy; keep `activeView`, `popstate`, `handleAddToCart`, and URL query routing untouched. |
| **[Header.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Header.tsx)** | Typed `MORFE` wordmark (desktop + mobile drawer); lime ticker (`#E6EFB4`/`#4B262B`, `MORFE Atelier`); `Est. 2026 · Melbourne & Lahore`; `The Quiet Atelier`; `#bc3636` `"New"` badge; `100 nights` sleep trial promo; uses `rounded-xs`. | **Regression Risk:** [test_phase4_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase4_interactions.cjs) checks `"MORFE"` wordmark (Test 04) and navigation triggers; [test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) checks `text-olive-ink` active class on `header-bed-studio-link` (Test 03). Must preserve `data-testid` attributes and update tests intentionally in lockstep. |
| **[Footer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Footer.tsx)** | Hardcoded `#1b1b1b`, `#E6EFB4`, `MORFE` text wordmark, `concierge@morfe.com`, `© MORFE`, `Certified B Corp`, `Complimentary shipping`, `30-Day Returns`, `3-Year Guarantee`, 7 dead `#` anchor links. | Restyle dark footer to `#2C1F16` + `#EBDEC7` + `#C8BAAF`; replace logo & brand strings; defer policy page links until client supplies policy copy. |
| **[Hero.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Hero.tsx)** | Hero `alt` text references `MORFE`; `#E6EFB4` eyebrow dot; `font-awesome` / `font-grotesque`; hardcoded `#000000` CTA button; Sheet Society-copied bedding photography. | Keep slide carousel timer, swipe, keyboard `ArrowLeft`/`ArrowRight`, and contrast overlays intact while swapping fonts/tokens and brand alt strings. |
| **[ProductCard.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductCard.tsx)** | Hardcoded `#e5e5e5` border, `#f4f2ec` image bg, `bg-black` Bestseller badge, `bg-[#596451]` New badge, `text-black`. | **Protected Logic:** Do NOT alter 3-tier image resolution, swatch hover (`onMouseEnter`/`onPointerEnter`), or `data-testid="product-card"`. |
| **[CatalogView.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CatalogView.tsx)** | Hardcoded `#fbf9f6`, `#000000`, `#e5e5e5`, `#333333`; undefined `shadow-2xs`; `MORFE` code comments. | **Protected Logic:** Zero changes to `filterUtils.ts` calls, `data-testid` hooks, `pushState`/`popstate` synchronization, or disjunctive counts. |
| **[ProductDetailModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ProductDetailModal.tsx)** | Hardcoded `#fbf9f6`, `#000000`, `#e5e5e5`, `#f4f2ec`, `#A39264`, `#2E5E3A`; `MORFE Feature Highlight Box` comment. | **Protected Logic:** Keep `useMemo` & `currentUnavailableSizes` unconditionally above `if (!isOpen \|\| !product) return null;`, keep gallery index reset and 3-tier isolation intact. |
| **[CartDrawer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/CartDrawer.tsx)** | Semantic tokens (`porcelain`, `chalk`, `umber`, `olive-ink`, `terracotta`, `clay-rose`); `ATELIER10` promo; `Atelier` copy; `100-Night Guarantee`. | **Protected Logic:** Preserve `${id}-${color}-${size}` line identity, `unitPrice` math, and `item.selectedColor?.image` thumbnail isolation. |
| **[AtelierManifesto.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/AtelierManifesto.tsx)** & **[QualityTrust.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/QualityTrust.tsx)** | Lime `#E6EFB4`/`#4B262B` bottom banner; hardcoded `#000000`/`#e5e5e5`; `Why MORFE`; `Certified B Corp` (`bcorp.png`). | Requires major visual & copy re-alignment (`Certified B Corp` cannot remain on Loomhouse without verification). |
| **[SizeGuideModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SizeGuideModal.tsx)**, **[FabricCareModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/FabricCareModal.tsx)**, **[ArticleModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/ArticleModal.tsx)** | Legacy `SEREIN` mentions (`SizeGuideModal:137`, `FabricCareModal:98`, `ArticleModal:82`). | Scrub `SEREIN` copy in Phase 1; fix `SizeGuideModal` React Hook violation (`useState` after conditional return) either as an immediate bugfix or Phase 2 cleanup. |
| **[BedStudio/*](file:///d:/Morfe%20work/bedding%20website/src/components/BedStudio/BedStudioView.tsx)** | `MORFE Atelier` copy; `"Coming in Phase 6.2"` UI text; hardcoded SVG hexes (`#3D342F`, `#ece7df`, `#d3cbbe`); `sand-subtle`, `rounded-xs`, `shadow-2xs`, `backdrop-blur-xs`. | **Protected Logic:** Do NOT change product fabric hex fills in SVG canvas (`fittedSheet.color.hex`, `quiltCover.color.hex`, etc.) or `BedStudio` 3-layer defaults & photo deck isolation. |
| **Other Editorial Sections** | `CategoryStrip.tsx`, `EditorialVignettes.tsx`, `MaterialStory.tsx`, `ShopTheLook.tsx`, `ReviewsSection.tsx`, `JournalSection.tsx`, `Newsletter.tsx`, `SearchModal.tsx`, `BestsellersRail.tsx`, orphaned `BestsellersGrid.tsx`. | Restyle via Tailwind token migration + copy updates (`Atelier`, `#000000`, `olive-ink`, `terracotta`). |

---

## 6. Blockers and Pending Decisions

### 6.1 Actual Phase 1 Implementation Blockers (Must Resolve Before Coding Phase 1)
1. **Missing Vector Logo Files:** Official Loomhouse **Wordmark** and **Monogram** SVGs (dark `#2C1F16` and light `#EBDEC7`) have not been provided. Recreating or approximating them from typed fonts or icons violates brand compliance.
2. **Missing Licensed Font Files & Unconfirmed Role Assignment:** **Acros** and **Helvetica Neue** font binaries and web licenses are missing locally and from `public/fonts/`. Role assignment (`Acros` for display headings vs `Helvetica Neue` for body/UI) and fallback rules require explicit client confirmation.
3. **Working-Tree Cleanliness (`scripts/test_phase6_bed_studio.cjs`):** Uncommitted local diff reverting Test 27 must be resolved with owner confirmation before cutting `feature/loomhouse-phase-1-brand-foundation`.
4. **Extended UI Colour Rules Approval:** Because `#EBDEC7` on `#C8BAAF` (`1.42:1`) and `#C8BAAF` on `#FFFFFF` (`1.89:1`) fail contrast, client sign-off is needed on:
   - Whether `#FFFFFF` / subtle light tint of `#EBDEC7` may be used for form inputs/product cards.
   - How subtle semantic alerts (out-of-stock, form errors) should render without breaking the 3-colour rule (`#EBDEC7`, `#C8BAAF`, `#2C1F16`).
   - Unified button radius preference (`rounded-sm` vs `rounded-full`).

### 6.2 Client Commercial & Content Decisions (Can Defer Past Phase 1 Core Tokens, Required Before Launch)
- **Official Brand Copy & Contact:** Loomhouse brand origin text (replacing `Est. 2026 · Melbourne & Lahore` & `The Quiet Atelier`), official support email (replacing `concierge@morfe.com`), and legal copyright/company name.
- **Commercial Operations & Policy Claims:** Currency (`PKR / Rs.`), tax inclusivity, shipping fees/threshold (`Rs. 800` / `Rs. 15,000`), promo code (`ATELIER10`), and return/warranty claims (`Certified B Corp`, `100-Night Sleep Trial`, `30-Day Returns`, `3-Year Guarantee` must be confirmed or removed).
- **Catalogue & Asset Ownership:** Whether the 167 Sheet Society-derived SKUs, Sheet Society collection names (`Eve Linen`, `Darcy Corduroy`, `Eden Cotton`, etc.), and `/assets/sheetsociety-*` images remain temporary placeholders or require full Loomhouse SKU/photography replacement.
- **Integrations & Scope:** Checkout gateway, courier APIs, customer account auth, Bed Studio Phase 6.2 suite-to-bag functionality, and dedicated SEO URL routing.

### 6.3 Technical Debt Deferred Safely to Subsequent Phases
- Fix React Rules of Hooks crash in [SizeGuideModal.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/SizeGuideModal.tsx) (`line 10–12`) and reconcile US Twin/Full vs metric `Single`–`Super King` specs (`SIZE_GUIDES`).
- Delete orphaned [BestsellersGrid.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/BestsellersGrid.tsx).
- Fix initial `activeMaterialId` mismatch in [MaterialStory.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/MaterialStory.tsx) (`'flax-linen'` -> `'eve-linen'`).
- Replace 7 dead anchor links in [Footer.tsx](file:///d:/Morfe%20work/bedding%20website/src/components/Footer.tsx) with real policy/contact pages or remove them.
- Extend `scripts/validate-catalogue.cjs` universal fallback check recursively into `src/components/BedStudio/`.
- Fix `App.tsx` `handleScrollToSection` URL state synchronization when returning from `?view=catalog` or `?view=builder`.

---

## 7. Testing Baseline

### 7.1 Available Checks & Verification Commands in Repository

| Check / Script | Command | Purpose & Coverage | Writes Project Files? | Current Audit Status |
|---|---|---|---|---|
| **TypeScript Static Check** | `npx tsc --noEmit` | Strict TS compilation across `src/` (`noEmit: true`) | **No** | **EXECUTED LIVE (PASS, Exit 0)** |
| **Catalogue & Component Validator** | `node scripts/validate-catalogue.cjs` | Validates 167 products across `mockData.ts`/`products.ts`/`imageManifest.json`, 263 colourways, 158 local images, 489 CDN URLs (with 5 live HTTP 200 checks), 926 ownership rules, and 23 top-level component fallback checks | **No** | **EXECUTED LIVE (PASS, 3,302 checks, 0 fails, 0 warnings)** |
| **Component SSR Execution Suite** | `node scripts/test_components.cjs` | Renders real React components via `esbuild` + `ReactDOMServer` (`ProductDetailModal` hook stability & 3-tier isolation, `ProductCard`, `CartDrawer`, `SearchModal`, `ShopTheLook`) | **No** | **EXECUTED LIVE (PASS, 28/28 tests)** |
| **Filter Utils Production Unit Suite** | `node scripts/test_filter_utils_unit.cjs` | Executes `src/utils/filterUtils.ts` directly via `esbuild` (`normalizeText`, `parseUrlFilters`, `serializeUrlFilters`, `isSizeAvailable`, `productMatchesFilters`, `computeFacetCounts` across 540 comparisons) | **No** | **EXECUTED LIVE (PASS, 60/60 unit tests)** |
| **Gallery Isolation Logic Unit Suite** | `node scripts/test_gallery_isolation_unit.cjs` | Validates 3-tier colourway gallery isolation & index reset logic | **No** | **EXECUTED LIVE (PASS, 27/27 tests)** |
| **Production Vite Bundle** | `npm run build` | Compiles TS + bundles production `dist/` | **Yes (`dist/`)** | **NOT EXECUTED** (avoiding build artifact mutation during read-only prep) |
| **Phase 2 Client CDP Suite** | `node scripts/test_client_interactions.cjs` | Headless Chrome modal/cart/placeholder flows | **Yes (`src/data/client_interaction_test_results.json`)** | **NOT EXECUTED** (state-mutating; historical evidence at `ad591fce`) |
| **Phase 3 Variant Pricing CDP Suite** | `node scripts/test_phase3_interactions.cjs` | Headless Chrome swatch hover continuity, dynamic pricing, stock gating | **Yes (`src/data/phase3_interaction_test_results.json`)** | **NOT EXECUTED** (state-mutating; historical evidence at `ad591fce`) |
| **Phase 4 Mega-Menu & Responsive CDP** | `node scripts/test_phase4_interactions.cjs` | Headless Chrome mega-menu, 13 categories, pills, vignettes, 9 viewports | **Yes (`src/data/phase4_interaction_test_results.json`)** | **NOT EXECUTED** (state-mutating; historical evidence at `ad591fce`, checks `"MORFE"` logo text in Test 04) |
| **Phase 5 PLP Filtering CDP Suite** | `node scripts/test_phase5_filters.cjs` | Headless Chrome filtering, URL query/#hash sync, `popstate`, reload | **Yes (`src/data/phase5_filter_test_results.json`)** | **NOT EXECUTED** (state-mutating; historical evidence at `ad591fce`) |
| **Phase 6 Bed Studio CDP Suite** | `node scripts/test_phase6_bed_studio.cjs` | Headless Chrome Bed Studio flows, 7 viewports, focus | **Yes (`src/data/phase6_bed_studio_test_results.json`)** | **NOT EXECUTED** (state-mutating; **has uncommitted local regression on Test 27**) |

### 7.2 Summary of Live Fresh Verification vs. Unverified Areas
- **Freshly Verified Right Now:** TypeScript compilation (`tsc --noEmit`), Catalogue Integrity (`3,302` checks), React Component Execution (`28` tests), Production Filter Utils (`60` unit tests), and Gallery Isolation (`27` unit tests) = **3,417 checks + Typecheck passing cleanly without modifying any files**.
- **Unverified on Current Workspace State:** `npm run build` and all 5 Chrome CDP browser suites were intentionally **not** executed so tracked files and `dist/` remain untouched. Furthermore, no existing test covers `SizeGuideModal`, `FabricCareModal`, `ArticleModal`, dead `#` Footer links, or Loomhouse visual compliance.

---

## 8. Recommended Implementation Sequence (For Phase 1 Execution Once Unblocked)

Once client assets, design sign-offs, and Git cleanliness are satisfied, execute Phase 1 in this strict order:

1. **Step 1 — Reconcile Git Baseline & Cut Branch:** Resolve uncommitted `scripts/test_phase6_bed_studio.cjs` edit, decide placement for branding PDF/prep docs, verify `git status` is clean at baseline commit `a321055` (or prep doc commit), and create branch `feature/loomhouse-phase-1-brand-foundation`.
2. **Step 2 — Ingest Verified Assets:** Add supplied Loomhouse SVG wordmark + monogram assets under `public/assets/brand/` (or typed inline React logo components) and add licensed **Acros** and **Helvetica Neue** `.woff2` files under `public/fonts/`.
3. **Step 3 — Establish Loomhouse Design Tokens:** Update `tailwind.config.js` and `src/index.css` with exact `#EBDEC7`, `#C8BAAF`, `#2C1F16` tokens, approved surface/semantic tokens, font declarations, and missing utility tokens (`sand-subtle` cleanup / removal, `rounded-xs`, `shadow-2xs` replacement). Remove unused `Cormorant Garamond`/`DM Sans` Google Fonts links in `index.html`.
4. **Step 4 — Update Browser Metadata & Package Identity:** Update `index.html` (`<title>Loomhouse | TEXTILES | HOME | LIVING</title>`, clean meta description, official Monogram SVG favicon) and update `package.json` `"name"`.
5. **Step 5 — Implement Shared Loomhouse Logo Component & Header/Footer Brand Swap:** Integrate the official SVG Wordmark/Monogram in `Header.tsx` (desktop bar + mobile drawer) and `Footer.tsx`, migrating surface/text/border classes cleanly while preserving existing layout geometry and `data-testid` attributes.
6. **Step 6 — Scrub Legacy MORFE / SEREIN Strings & Apply Base Tokens Storefront-Wide:** Audit and replace all remaining `MORFE`, `SEREIN`, `#E6EFB4`, `#4B262B`, `#bc3636`, `#596451`, `#000000`, and `#e5e5e5` overrides across components (`Hero`, `ProductCard`, `CatalogView`, `ProductDetailModal`, `CartDrawer`, `SearchModal`, `BedStudio/*`, modals, editorial sections) using Phase 1's approved token map—keeping all business logic, 3-tier image isolation, and URL filtering untouched.
7. **Step 7 — Update Brand-Specific Assertions & Re-Run Full Verification Battery:** Update [test_phase4_interactions.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase4_interactions.cjs) (Test 04 expecting `MORFE` wordmark) and [test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) (Test 03 active class token if class changes from `text-olive-ink`), then run `npx tsc --noEmit`, `npm run build`, `validate-catalogue.cjs`, unit suites, and all 5 CDP browser batteries + visual screenshot review across 320px–1440px viewports.

---

## 9. Explicit Approval Checklist

Phase 1 implementation must wait until each item below is confirmed:

- [ ] **Git Baseline Confirmed:** Owner decides whether to discard or retain the uncommitted diff in [scripts/test_phase6_bed_studio.cjs](file:///d:/Morfe%20work/bedding%20website/scripts/test_phase6_bed_studio.cjs) and approves branching `feature/loomhouse-phase-1-brand-foundation` from clean baseline.
- [ ] **Official Wordmark SVGs Supplied:** Editable Loomhouse Wordmark (`Loomhouse` + `TEXTILES | HOME | LIVING` lockup) provided in Deep Brown (`#2C1F16`) and Warm Beige (`#EBDEC7`).
- [ ] **Official Monogram SVGs Supplied:** Editable interwoven Loomhouse Monogram vector provided for dark (`#2C1F16`), light (`#EBDEC7`), and browser favicon use.
- [ ] **Acros Webfont Files & License Provided:** Valid `.woff2`/font files supplied and cleared for web bundling.
- [ ] **Helvetica Neue Webfont Files & License Provided:** Valid `.woff2`/font files supplied (or explicit fallback specification approved).
- [ ] **Typography Role Assignment Approved:** Confirm proposed rule (`Acros` for display/headings; `Helvetica Neue` for body/nav/UI/pricing) or specify alternative.
- [ ] **Extended UI Surfaces & Semantic Feedback Rules Approved:** Confirm whether neutral `#FFFFFF`/light ivory utility surfaces, opacity-stepped `#2C1F16` secondary text, subtle border styling, unified button radius (`rounded-sm` vs `rounded-full`), and muted status error treatments are approved alongside `#EBDEC7`, `#C8BAAF`, and `#2C1F16`.
- [ ] **Placeholder Policy / Copy Boundaries Confirmed for Phase 1:** Confirm whether legacy unverified claims (`Certified B Corp`, `Melbourne & Lahore`, `concierge@morfe.com`, `100-Night Trial`, `30-Day Returns`) should be stripped/replaced immediately with neutral placeholder copy in Phase 1 or deferred to a specific copy pass.

---

**PHASE 1 PREPARATION STATUS: BLOCKED ON CLIENT ASSETS & GIT RECONCILIATION — DO NOT START IMPLEMENTATION UNTIL CHECKLIST ITEMS 1–7 ARE RESOLVED.**
