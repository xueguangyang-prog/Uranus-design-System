# Spacing and Layout Foundation

**Status:** V1.0 — initial specification  
**Scope:** Structural layout rules and reusable spacing tokens. This document defines foundations only; it does not implement product pages or prescribe page-specific content.

## 1. Spacing scale

PADS uses a 4px base unit. Use the named scale for spacing, sizing increments, and layout rhythm. Prefer tokens over arbitrary values.

| Token | Value | Typical use |
|---|---:|---|
| space-0 | 0px | Reset |
| space-1 | 4px | Tight icon/text gap |
| space-2 | 8px | Compact control internals |
| space-3 | 12px | Dense metadata groups |
| space-4 | 16px | Standard component gap |
| space-5 | 20px | Compact card padding |
| space-6 | 24px | Standard card padding |
| space-8 | 32px | Section element spacing |
| space-10 | 40px | Large component separation |
| space-12 | 48px | Compact section spacing |
| space-16 | 64px | Standard section spacing |
| space-20 | 80px | Large section spacing |
| space-24 | 96px | Major editorial separation |

Do not use spacing scale values as a substitute for deliberate component dimensions. Use a documented component token when a repeated pattern needs a fixed size.

## 2. Content containers

- **Wide desktop content:** maximum width 1440px.
- **Standard desktop content:** maximum width 1280px.
- **Reading / technical copy:** maximum width 760px for sustained readability.
- Center fixed-width containers and use fluid side padding.
- On very wide displays, preserve a deliberate content boundary rather than stretching text and controls edge-to-edge.
- Full-bleed photography may extend beyond the content container when the composition requires it; text overlays remain aligned to the content grid.

Recommended horizontal page padding:

| Viewport | Side padding |
|---|---:|
| Mobile, below 600px | 20px |
| Tablet, 600–1023px | 32px |
| Desktop, 1024–1439px | 48px |
| Wide desktop, 1440px and above | 64px |

## 3. Grid

Use a 12-column grid on desktop and tablet, with consistent gutters. Mobile uses a 4-column grid.

| Breakpoint | Columns | Gutter |
|---|---:|---:|
| Mobile, below 600px | 4 | 16px |
| Tablet, 600–1023px | 8 | 24px |
| Desktop, 1024px and above | 12 | 24px |

Grid columns are fluid within the content container. Align headings, body copy, controls, cards, and image edges to the same grid unless an intentional full-bleed treatment is documented.

## 4. Responsive breakpoints

PADS foundation breakpoints:

- **Mobile:** 0–599px
- **Tablet:** 600–1023px
- **Desktop:** 1024–1439px
- **Wide desktop:** 1440px and above

Treat breakpoints as layout transitions, not device labels. Components must remain usable between breakpoints and at browser zoom levels.

## 5. Structural regions

These are layout specifications, not page implementations.

### Header

- Desktop reference height: 72px.
- Mobile reference height: 64px.
- Align brand, primary navigation, and utility actions to the content grid.
- Keep navigation spacing consistent; do not compress labels until they become difficult to scan.
- Use a documented compact or collapsed navigation state when the available width is insufficient.

### Sidebar

- Expanded reference width: 280px.
- Collapsed reference width: 72px.
- Sidebar state must not cause content overlap; the main content region should reflow or resize.
- Navigation entries are text-led. Use clear active, hover, focus, and disabled states without relying on color alone.
- On narrow screens, treat the sidebar as an overlay or drawer with an explicit dismissal mechanism.

### Footer

- Use the same container and grid alignment as the main content.
- Group links by information architecture, with 24–32px between groups.
- On mobile, stack groups vertically and preserve readable touch targets.

## 6. Card and component spacing

- Standard card padding: 24px desktop; 20px mobile.
- Dense data card padding: 16px.
- Standard card-to-card gap: 24px desktop; 16px mobile.
- Card content should follow a consistent vertical rhythm: title, supporting description, data or media, then action.
- Keep technical specifications visually grouped and use the typography tokens for numeric and engineering data.
- Do not add padding to media edges when the intended card treatment is edge-to-edge imagery; align adjacent text content independently.

## 7. Implementation rules

1. Use the CSS variables in `tokens/spacing-layout.css`.
2. Prefer semantic layout tokens such as `--pads-container-wide` and `--pads-grid-gutter` over repeating raw values.
3. Avoid fixed heights for content containers unless the component has a defined intrinsic ratio or interaction requirement.
4. Verify layouts at all four breakpoints, including long English labels and technical fitment strings.
5. Preserve keyboard focus visibility and minimum 44px touch target height for primary touch controls.
6. Any intentional deviation must be documented at the component level.

## 8. Review checklist

- [ ] Content aligns to the shared grid.
- [ ] Spacing uses the 4px-based scale or documented semantic tokens.
- [ ] No horizontal overflow at supported breakpoints.
- [ ] Header, sidebar, and footer behavior is defined without overlapping content.
- [ ] Cards retain consistent internal rhythm.
- [ ] Touch targets and focus states remain usable.
- [ ] Long model names, wheel specifications, and fitment data remain readable.

---
This is an initial foundation proposal. Validate against real content and component prototypes before treating values as production-final.
