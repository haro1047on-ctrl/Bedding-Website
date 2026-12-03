# LOOMHOUSE — PHASE 1B BRAND ASSET AUDIT

**Project:** Transform existing MORFE Bedding Website into **Loomhouse — TEXTILES | HOME | LIVING**  
**Branch:** `feature/loomhouse-phase-1-brand-foundation` (`HEAD` `79e74c0b9515d5a003d0609f52f7a68927fc604a`)  
**MORFE Baseline Intact:** `feature/phase-6-bed-builder` (`a32105523e3be01dd87a35b3cc81c20fad543776`) / Tag `baseline/morfe-phase-6.1.1`  
**Authoritative Reference:** [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) (`6,917,338` bytes, 4 pages)  
**Audit Date:** 2026-12-03  
**Mode:** Strictly Read-Only Audit (Zero Application/Code Modifications)  

---

## 1. Execution Gate Verification

Prior to conducting this audit, the required Phase 1A prerequisites were verified live:
- [LOOMHOUSE_PHASE_1A_RECONCILIATION_REPORT.md](file:///d:/Morfe%20work/bedding%20website/LOOMHOUSE_PHASE_1A_RECONCILIATION_REPORT.md) exists (`91` lines, verified intact).
- Original MORFE branch `feature/phase-6-bed-builder` points unchanged to `a32105523e3be01dd87a35b3cc81c20fad543776`, locked by annotated tag `baseline/morfe-phase-6.1.1`.
- Loomhouse branch `feature/loomhouse-phase-1-brand-foundation` is active, synced atop `a321055` (`git merge-base` = `a32105523e3be01dd87a35b3cc81c20fad543776`), with a clean working tree (`## feature/loomhouse-phase-1-brand-foundation`).

---

## 2. Authoritative Extraction from `Loom house branding.pdf`

Direct visual and OCR inspection of all 4 pages of [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) establishes the following **verified facts**:

### 2.1 Official Brand Name, Descriptor & Story (Pages 1–2)
- **Official Brand Name:** `Loomhouse` (stylized mixed-case title lockup, not all-caps `LOOMHOUSE` in the wordmark graphic).
- **Official Brand Descriptor:** `TEXTILES  |  HOME  |  LIVING` (widely tracked clean sans-serif capitals separated by vertical pipe delimiters `|`).
- **Official Identity Narrative (Page 2 verbatim):**
  > *"The Loomhouse identity is built around connection and continuity. The flowing letterforms and interwoven details subtly reflect the idea of weaving, while the refined typography keeps the brand feeling elegant, timeless, and contemporary."*

### 2.2 Wordmark Design Characteristics (Pages 1, 2, 4)
- **Visual Construction:** Custom refined high-contrast display serif wordmark (`Loomhouse`) featuring connected ligatures:
  - Baseline flat foot connecting `L` into `o`.
  - Continuous interwoven figure-eight loop joining the double `o-o` glyph pair.
  - Tall ascender on `h` sweeping into an underline curve beneath `h-o-u`, threading visually back into the `o` bowl of `house` before finishing cleanly across `s` and `e`.
- **Two Demonstrated Lockup Variants (Pages 1, 2, 4):**
  1. **Primary Horizontal Lockup (Pages 1, 2, 4):** `Loomhouse` wordmark centered over single-line `TEXTILES  |  HOME  |  LIVING`. Shown in Deep Brown on white/Warm Beige and reversed in Warm Beige on Deep Brown.
  2. **Vertical Hangtag Lockup (Page 4 top-right):** `Loomhouse` wordmark over three-line centered stacked descriptor (`TEXTILES` / `HOME` / `LIVING`).
- **Standalone Wordmark (Page 2 left):** `Loomhouse` without descriptor (`TEXTILES | HOME | LIVING`).

### 2.3 Monogram Design Characteristics (Pages 2, 4)
- **Visual Construction:** Minimal geometric twin-loop / interwoven oval continuity symbol extracted/inspired by the `oo` infinity-like ligature of the wordmark, balanced with high-contrast thick-to-thin calligraphic stroke modulation.
- **Compliance Constraint:** It is a tailored calligraphic woven motif, **not** a standard geometric `∞` mathematical symbol or generic font glyph.
- **Demonstrated Applications:** Centered standalone mark (Page 2 right, Deep Brown on white; Page 4 middle-left, Warm Beige on Deep Brown).

### 2.4 Colour Specifications (Pages 3 & 4)
Three four-pointed diamond swatches displayed on Page 3 (`COLOR PALETTE & TYPOGRAPHY`):

| Swatch Label in PDF | Official Hex | Visual Colour Name | Page 4 Application Examples |
|---|---|---|---|
| `ebdec7` | **`#EBDEC7`** | Warm Beige | Primary light surface (lit backdrop, woven cotton tags, gift box face, embossed paper grain, reversed light logo ink on dark brown blocks). |
| `c8baaf` | **`#C8BAAF`** | Muted Taupe | Woven natural textile weave, twill ribbon background, soft debossed cardstock tone, secondary muted surface. |
| `2c1f16` | **`#2C1F16`** | Deep Brown | Primary dark wordmark/monogram ink on light grounds, solid dark luxury packaging/presentation blocks, brass/bronze-dark accent depth. |

### 2.5 Typography Specifications (Page 3)
- **Specified Typefaces (Page 3):**
  1. **`Acros`** — Shown via sample `ACROS` and `ABC` in a distinctive high-contrast flared serif with curved terminals/teardrop serifs closely echoing the `Loomhouse` wordmark aesthetic.
  2. **`Helvetica Neue`** — Shown via sample `Helvetica Neue` and `AaBbCc` in a clean, regular-weight neo-grotesque sans-serif.
- **Unassigned Ambiguity:** Page 3 does **not** formally specify heading vs. body assignments, numeric font weights (`300`/`400`/`500`/`700`), type scale ratios, or line-height/tracking rules.

### 2.6 Brand Mood, Material References & Photographic Direction (Page 4)
- Natural linen, organic twill/herringbone weave ribs, cotton woven labels stitched cleanly into textile seams, tactile debossed cotton-rag stationery, matte neutral presentation boxes, draped oatmeal/beige pillows, muted warm daylight casting dappled botanical leaf shadows (`Warm Beige` + `Muted Taupe` + `Deep Brown` harmony).
- **Zero** saturated colours (`#E6EFB4`, `#bc3636`, `#596451`), **zero** stark sterile pure-black (`#000000`) brand blocks, and **zero** loud UI badges appear anywhere in the visual identity.

### 2.7 Ambiguous / Unspecified Brand Elements (Cannot Be Fabricated)
1. **Heading vs. Body Font Assignment:** Not explicitly documented in PDF (visual hierarchy implies `Acros` display / `Helvetica Neue` body, which remains an **assumption/proposal** until client-approved).
2. **Minimum Logo Clear-Space & Minimum Digital Pixel Size:** No quantitative clear-space grid or minimum pixel height spec in PDF (`Loomhouse` thin hairlines require minimum width sizing rules on mobile viewports and tiny card headers).
3. **Neutral Utility Ground & Semantic UI States:** The PDF gives only 3 brand hexes (`#EBDEC7`, `#C8BAAF`, `#2C1F16`). Pure `#FFFFFF` canvas appears behind Pages 1–3, but there is no documented rule for e-commerce form fields, subtle card elevation over `#EBDEC7`, or functional UI alerts (out-of-stock, validation error, confirmation states).
4. **Photographic Direction Ownership:** Product photography and styled rooms currently belong to `sheetsociety-catalog`; Loomhouse studio/lifestyle photography is not included in the PDF.

---

## 3. Repository Asset Inventory Verification

Recursive inspection of `public/`, `src/`, `index.html`, and root files (`Get-ChildItem -Recurse -File public` found `162 .jpg`, `4 .png`, `1 .ttf`, `4 .otf`; `0` `.svg`/`.ai`/`.eps`/`.pdf`/license files under `public/`):

### 3.1 Four-Category Brand Asset Classification

#### 1. Assets Officially Supplied in Repository
| Asset | Path | Format & Size | Readiness |
|---|---|---|---|
| **Branding Specification PDF** | [Loom house branding.pdf](file:///d:/Morfe%20work/bedding%20website/Loom%20house%20branding.pdf) | PDF (`6,917,338` bytes, 4 pages) | **Reference Only** — Tracked cleanly on `feature/loomhouse-phase-1-brand-foundation`; unsuitable as direct editable SVG/font bundle. |

#### 2. Visual References Shown Inside the PDF (Not Extracted / Not Production Files)
- Primary **Loomhouse Wordmark** (`Loomhouse` + `TEXTILES | HOME | LIVING`) — visual bitmap/vector embedded in Pages 1, 2, 4.
- Standalone **Loomhouse Wordmark** — visual reference in Page 2.
- Interwoven **Loomhouse Monogram** — visual reference in Pages 2, 4.
- **Acros** and **Helvetica Neue** specimen previews — Page 3.
- Physical brand photography moodboard (woven labels, hangtag, ribbon, embossed paper, gift boxes, pillow styling) — Page 4.

#### 3. Assets Missing from Repository (Hard Blockers for Phase 1C Implementation)
| Missing Asset | Checked Locations | Current State in Repo | Impact |
|---|---|---|---|
| **Original Wordmark Vector** (`.svg` preferred, or `.ai`/`.eps`) | `public/`, `src/`, root | **Missing** (`Header.tsx` & `Footer.tsx` render plain text `<span>MORFE</span>`) | Cannot render authentic Loomhouse logo cleanly in header, drawer, or footer without recreating (prohibited). |
| **Original Monogram Vector** (`.svg` preferred, or `.ai`/`.eps`) | `public/`, `src/`, `index.html` | **Missing** (`index.html` uses inline SVG wave glyph `∿` in `#49372F`) | Cannot render authentic favicon, compact mobile mark, or editorial seal. |
| **Acros Font Files** (`.woff2`/`.otf`/`.ttf`) | `public/fonts/`, `C:\Windows\Fonts`, `src/index.css` | **Missing** (`public/fonts/` holds `awesome-serif-var-vf.ttf`, `basic-bradfordLL-regular.otf`) | Cannot declare `@font-face` for `Acros` or verify glyph widths/line wrapping. |
| **Helvetica Neue Font Files** (`.woff2`/`.otf`/`.ttf`) | `public/fonts/`, `C:\Windows\Fonts`, `src/index.css` | **Missing** (`public/fonts/` holds `basis-grotesque-*-pro.otf`) | Cannot bundle licensed `Helvetica Neue` webfont (note: client-side OS fonts alone will render inconsistent system Arial/Roboto on Windows/Android devices). |
| **Font Licensing Documentation** | `public/`, root `.txt`/`.md`/`.pdf` | **Missing** (`0` license files found in `public/` or root) | Unverified legal/commercial distribution rights for `Acros` & `Helvetica Neue` webfonts. |

#### 4. Existing Brand-Related Legacy Assets in Repository (Require Client Confirmation / Replacement)
| Legacy Asset / Code | Exact Location | Details | Disposition Needed |
|---|---|---|---|
| **Legacy Webfonts (`5` files)** | `public/fonts/` | `awesome-serif-var-vf.ttf`, `basic-bradfordLL-regular.otf`, `basis-grotesque-regular-pro.otf`, `basis-grotesque-medium-pro.otf`, `basis-grotesque-bold-pro.otf` | Replace once Acros & Helvetica Neue licenses arrive. |
| **Unused Google Fonts** | [index.html](file:///d:/Morfe%20work/bedding%20website/index.html#L10-L13) | External `<link>` loading `Cormorant Garamond` and `DM Sans` | Confirm removal in Phase 1C (unused by Tailwind/CSS). |
| **USP Graphic Badges (`4` PNGs)** | `public/assets/sheetsociety-usps/` | `bcorp.png`, `fast-dispatch.png`, `free-shipping.png`, `guarantee.png` | **Requires Client Confirmation:** `bcorp.png` (`Certified B Corp`) & Sheet Society policy badges cannot remain for Loomhouse without verification. |
| **Feature Construction Photos (`4` JPGs)** | `public/assets/sheetsociety-features/` | `deep-pillow-fold.jpg`, `fitted-sheet-depth.jpg`, `folded-top-edge.jpg`, `invisible-zipper.jpg` | **Requires Client Confirmation:** Retake/replace if Sheet Society images cannot stay in production. |
| **Catalogue Photography (`158` local JPGs)** | `public/assets/sheetsociety-catalog/` | Verified studio & colourway images synced with `imageManifest.json` | Protected foundation for listing baseline; long-term client SKU/photo ownership confirmation required. |
| **Legacy Favicon & Brand Text** | [index.html](file:///d:/Morfe%20work/bedding%20website/index.html#L5-L8), `Header.tsx`, `Footer.tsx`, `App.tsx`, `package.json`, `mockData.ts` | `MORFE`, `SEREIN Atelier`, `concierge@morfe.com`, `Est. 2026 · Melbourne & Lahore` | Scrub/replace under approved Loomhouse copy rules. |

---

## 4. Verification Verdict: Facts vs. Missing Assets vs. Assumptions vs. Recommendations

- **Verified Facts:** Branding PDF is present, tracked, readable, and defines `Loomhouse`, `TEXTILES | HOME | LIVING`, `#EBDEC7`, `#C8BAAF`, `#2C1F16`, `Acros`, and `Helvetica Neue`. Repository contains **zero** official Loomhouse SVG logos, **zero** `Acros` or `Helvetica Neue` font files, and **zero** font licenses.
- **Assumptions Identified (Not Yet Official):** Pairing `Acros` for headings and `Helvetica Neue` for body/UI text; assuming `#FFFFFF` or warm off-white remains permissible behind catalogue photos/inputs alongside `#EBDEC7`.
- **Recommendations:**
  1. Do **not** recreate or hand-trace `Loomhouse` wordmark/monogram vectors from the PDF; request clean original `.svg` masters (`dark #2C1F16` and `light #EBDEC7`).
  2. Request licensed `.woff2` webfont bundles for `Acros` and `Helvetica Neue` (or explicit written sign-off on an interim/fallback stack if client delays font delivery).
  3. Confirm replacement policy for Sheet Society USP PNGs (`bcorp.png`, etc.) and MORFE/SEREIN editorial strings before Phase 1C implementation begins.
