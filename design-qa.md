# Design QA: research library redesign

## Evidence

- Source visual truth: `reference/qa/selected-option-2.png`
- Browser-rendered desktop implementation: `reference/qa/implementation-desktop.png`
- Browser-rendered mobile implementation: `reference/qa/implementation-mobile.png`
- Final side-by-side comparison: `reference/qa/comparison-desktop.png`
- Desktop viewport and state: `1440 × 1024`, Chinese, homepage, empty search query.
- Mobile viewport and state: `390 × 844`, Chinese, homepage, empty search query.
- Source pixels: `1487 × 1058`; normalized to `1440 × 1024`.
- Final implementation pixels: `1440 × 1024`; CSS viewport `1440 × 1024`; density `1`.
- Mobile implementation pixels: `390 × 844`; CSS viewport `390 × 844`; density `1`.

The source and final desktop capture were normalized to the same viewport and placed in one `2880 × 1024` comparison image before judgment.

## Full-view comparison

The final implementation preserves the selected design's fixed white header, 292px left rail, 976px editorial content column, 50px search field, four open collection rows, fine separators, restrained green active state, and compact recent-reading list. Above-the-fold alignment, density, and section rhythm now track the mock closely.

The implementation intentionally uses the project's real article counts, real reading titles, and generated project-specific thumbnail assets instead of the mock's fabricated sample data. The OpenAI logo and source assets were not copied.

Focused crops were not required: both artifacts are available at the same full desktop viewport, and the combined comparison keeps the header, search control, collection typography, thumbnail crops, metadata, separators, and recent-reading rows legible at inspection scale.

## Required fidelity surfaces

- Fonts and typography: Inter + Noto Sans SC provide the intended neutral mixed-language treatment. Title, collection labels, descriptions, and metadata match the source hierarchy without clipping or unintended wrapping.
- Spacing and layout rhythm: rail, content width, search placement, collection row height, and recent-reading start position match the selected mock after iteration.
- Colors and visual tokens: white base, warm gray surfaces, low-contrast dividers, black text, and restrained dark green states are consistent with the source.
- Image quality and asset fidelity: all four collection thumbnails are project-local raster assets generated for the chosen art direction, correctly cropped and sharp at desktop and mobile sizes. No CSS art, inline SVG substitute, hotlinked asset, or placeholder remains.
- Copy and content: all visible project-specific copy is coherent and based on existing repository content. Counts and statuses reflect the real project rather than mock data.
- Responsiveness: the mobile layout has no horizontal body overflow, keeps header actions usable, exposes the section rail as a horizontal scroll area, and converts collection rows to compact image/text items.
- Accessibility and behavior: semantic navigation, labeled search, live result status, visible focus styles, skip link, language pressed state, reduced-motion handling, and practical mobile tap targets are present.

## Comparison history

### Pass 1

- [P1] Above-the-fold hierarchy drifted from the selected library design.
  - Evidence: the implementation added an eyebrow, explanatory paragraph, and visible collection heading, pushing the first collection well below the source position.
  - Fix: removed the extra homepage intro copy, retained a semantic visually-hidden collection heading, and reduced the title/search spacing.
  - Post-fix evidence: `reference/qa/comparison-desktop.png` shows the title, search, and first collection aligned to the source structure.

### Pass 2

- [P2] Desktop region proportions and vertical density were too wide and loose.
  - Evidence: the rail was 264px instead of the source's roughly 292px; the main column was 1080px instead of roughly 976px; collection rows and the gap before recent readings were too tall.
  - Fix: set the rail to 292px, main width to 976px, search height to 50px, collection rows to 110px, and the recent-section gap to 28px.
  - Post-fix evidence: final browser metrics place the main column at `x=378`, width `976`, the first row at `y=268`, and recent readings at `y=740`, matching the normalized source.

### Pass 3

- No actionable P0, P1, or P2 differences remain.
- P3 follow-up: the mock includes a small search icon. The implementation keeps the field text-only to avoid introducing a one-off icon dependency; the control remains clear and fully functional.

## Browser checks

- Search: verified a matching query (`Anthropic`), zero-result query, result count announcement, section hiding, and clearing.
- Language: verified Chinese → English → Chinese, including document language, pressed state, translated labels, and translated search placeholder.
- Navigation: verified generated section URLs and opened a long-form article route.
- Long-form page: verified title, section headings, responsive content width, and absence of horizontal overflow.
- Console: no warnings or errors on the final desktop or mobile homepage captures; no warnings or errors on the inspected long-form page.

## Findings

No actionable P0/P1/P2 findings remain.

## Follow-up polish

- [P3] Add a library-backed search icon only if the project later adopts a shared icon set.

final result: passed
