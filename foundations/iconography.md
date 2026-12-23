# Iconography Foundation

**Status:** V1.0 — initial specification  
**Reference approach:** Adapt public PDS icon-quality principles—clear metaphors, geometric simplicity, consistent optical balance, grid alignment, and accessible usage—into original PADS icon assets. Do not copy Porsche icon artwork, names as a proprietary set, or brand marks.

## 1. Icon principles

PADS icons must be:
- **Recognizable:** use familiar, internationally understood metaphors.
- **Functional:** improve scanning, orientation, or action recognition.
- **Minimal:** remove decorative details that do not improve meaning.
- **Consistent:** share a common grid, stroke logic, optical weight, and alignment.
- **Accessible:** do not use an icon as the only label for an unfamiliar or critical action.
- **Automotive-aware:** technical symbols must reflect real wheel and vehicle concepts accurately.

Use icons as supporting visual cues. Pair action icons with text labels when meaning is not universally obvious, especially for fitment, specifications, and configuration tasks.

## 2. Geometry and construction

PADS source icon artboard: **48 × 48 units**.

| Property | PADS standard |
|---|---|
| Source grid | 48 × 48 |
| Default stroke | 2 units |
| Safe area | Approximately 4 units |
| Stroke cap | Round |
| Stroke join | Round |
| Fill | Single-color, used selectively |
| Small details | Fill areas below 4 × 4 units where needed for clarity |
| Alignment | Snap key geometry to the grid |

Design rules:
- Use basic geometric forms and familiar metaphors.
- Keep corresponding icons optically aligned; paired actions such as add/remove must share geometry and positioning.
- Balance width and height so icons in a group have consistent perceived weight.
- Avoid hairline details that disappear at small display sizes.
- Prefer a single-color silhouette or outline; do not use gradients, shadows, or multi-color illustration in functional icons.
- Convert final SVG strokes into clean vector shapes for release when required by the asset pipeline.

## 3. Icon size tokens

| Token | Render size | Use |
|---|---:|---|
| icon-xs | 12px | Dense metadata only |
| icon-sm | 16px | Compact inline indicators |
| icon-md | 20px | Standard controls and navigation |
| icon-lg | 24px | Primary UI icon size |
| icon-xl | 32px | Feature callouts |
| icon-2xl | 48px | Large standalone visual symbols |

Use 20–24px for most interface icons. Avoid using 12px icons for primary actions. Icons must remain optically centered within their control, not merely mathematically centered by their SVG viewBox.

## 4. Stroke and optical weight

- Use a consistent 2-unit source stroke on the 48-unit artboard.
- Keep stroke weight consistent within an icon family.
- Use filled forms for compact details that would otherwise become visually weak.
- Avoid mixing thin outline icons and heavy filled icons in the same navigation group unless the distinction is intentional and documented.
- For small-size rendering, inspect at actual 16px, 20px, and 24px display sizes; do not approve artwork based only on a 48px preview.

## 5. Color

Icons inherit semantic text/icon color by default.

- Primary: high-contrast foreground for key actions and navigation.
- Secondary: lower-emphasis foreground for supporting information.
- Muted: metadata and inactive affordances.
- Inverse: foreground on dark or photographic surfaces.
- Status: success, warning, error, and information only when the icon communicates that status.

Use existing PADS semantic color tokens. Do not hard-code icon colors. Never rely on color alone to communicate a status.

## 6. Icon families and initial inventory

### Core interface
- arrow-left, arrow-right, chevron-down, chevron-up
- close, menu, more-horizontal
- search, filter, sort
- check, plus, minus, edit
- external-link, download, share
- info, warning, error, success

### Automotive and wheel configuration
- vehicle-front, vehicle-side
- wheel, tire
- ruler / measurement
- bolt-pattern / lug-layout
- center-bore
- offset / wheel-position
- brake-clearance
- weight
- material
- fitment-check

Technical icons must not imply a fitment guarantee. Use accompanying text and validated specification data for all fitment-critical information.

### Commerce and support
- cart, account, location
- shipping, package
- support, phone, email
- compare, favorite

The inventory is a starting taxonomy. Create custom automotive icons only where a standard symbol cannot communicate the concept accurately.

## 7. Interaction and accessibility

- Icon-only buttons require an accessible name and a visible tooltip or equivalent label where appropriate.
- Decorative icons must be hidden from assistive technology.
- Do not use icons without labels for unfamiliar actions or critical technical concepts.
- Maintain at least the same contrast requirements as adjacent text.
- Interactive icon controls must provide default, hover, focus-visible, pressed, and disabled states.
- The clickable target must meet the component's touch-target standard; do not make the hit area equal to the visible glyph size.

## 8. SVG asset rules

- Use SVG for interface icons.
- Use a consistent 48 × 48 viewBox for source artwork unless a documented exception is needed.
- Keep SVG markup semantic and optimized.
- Remove editor metadata, hidden layers, unused paths, and unnecessary groups.
- Use descriptive kebab-case filenames, e.g. `wheel.svg`, `fitment-check.svg`.
- Do not embed raster images in functional icons.
- Confirm the asset's license and provenance before adding third-party artwork.
- Keep social/service brand marks separate from the functional icon family and use only approved assets.

## 9. Review checklist

- [ ] Metaphor is clear and appropriate.
- [ ] Geometry follows the 48 × 48 source grid.
- [ ] Stroke weight and optical balance match the family.
- [ ] Safe area is preserved.
- [ ] Icon remains legible at intended render sizes.
- [ ] Color uses semantic tokens.
- [ ] Accessible name or decorative treatment is defined.
- [ ] SVG is optimized and provenance is documented.
- [ ] Automotive technical meaning has been checked for accuracy.

---
PADS iconography is an independent asset system informed by publicly documented design-quality principles. No Porsche logos, proprietary icon artwork, or brand marks are included.
