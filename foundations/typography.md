# PADS Typography

**Version:** 1.0 proposal  
**Primary typeface:** Inter  
**Technical typeface:** IBM Plex Mono

## 1. Typography objectives

Typography must balance premium automotive character with engineering-grade legibility.

- Use a restrained sans-serif hierarchy for brand and editorial content.
- Use a monospaced face only where fixed-width technical data improves scanning.
- Prioritize readable body copy over stylistic compression.
- Keep labels, units, and values visually distinct.
- Do not use typography as decoration at the expense of clarity.

## 2. Typeface roles

| Role | Typeface | Use |
|---|---|---|
| Brand and display | Inter | Hero statements, brand headlines |
| Headings | Inter | H1–H6 and section titles |
| Body | Inter | Paragraphs, descriptions, navigation |
| UI | Inter | Buttons, inputs, menus, helper text |
| Technical data | IBM Plex Mono | PCD, ET, dimensions, SKUs, measurements |
| Numeric data | IBM Plex Mono | Tabular specifications and aligned values |

Recommended font stacks:

- Inter: `"Inter", "Helvetica Neue", Arial, sans-serif`
- IBM Plex Mono: `"IBM Plex Mono", "SFMono-Regular", Consolas, monospace`

Load variable font files where licensing and deployment allow. Otherwise load only the weights actually used. Ensure font files are self-hosted or served from a trusted font provider with appropriate licensing.

## 3. Type scale

| Token | Size | Line height | Weight | Typical use |
|---|---:|---:|---:|---|
| Display XL | 64px | 1.05 | 600 | Large campaign headline |
| Display L | 56px | 1.08 | 600 | Hero headline |
| H1 | 40px | 1.15 | 600 | Page title |
| H2 | 32px | 1.2 | 600 | Major section |
| H3 | 24px | 1.25 | 600 | Subsection |
| H4 | 20px | 1.3 | 600 | Component heading |
| H5 | 18px | 1.35 | 600 | Compact heading |
| Body L | 18px | 1.6 | 400 | Introductory copy |
| Body M | 16px | 1.55 | 400 | Default body |
| Body S | 14px | 1.5 | 400 | Secondary body |
| Caption | 12px | 1.4 | 500 | Metadata and captions |
| Overline | 11px | 1.3 | 600 | Short category label |

The type scale is a desktop reference. Use responsive display and heading sizes on narrow viewports; do not shrink body text below 14px for ordinary content.

## 4. Weight rules

| Weight | Value | Use |
|---|---:|---|
| Regular | 400 | Body copy |
| Medium | 500 | UI labels, emphasized body |
| Semibold | 600 | Headings, buttons, key values |
| Bold | 700 | Rare high-emphasis moments |

Avoid using 300/light for functional text. Avoid using 700 for every heading; the system should feel confident, not heavy.

## 5. Letter spacing

| Token | Value | Use |
|---|---:|---|
| Tight | -0.035em | Large display headlines |
| Heading | -0.02em | H1–H3 |
| Normal | 0 | Body and UI |
| Wide | 0.04em | Short uppercase labels |
| Wider | 0.08em | Small editorial overlines only |

Do not apply wide tracking to paragraphs, long labels, or technical values.

## 6. Responsive guidance

| Element | Desktop | Mobile |
|---|---:|---:|
| Display XL | 64px | 40px |
| Display L | 56px | 36px |
| H1 | 40px | 32px |
| H2 | 32px | 26px |
| H3 | 24px | 22px |
| H4 | 20px | 18px |
| Body L | 18px | 17px |
| Body M | 16px | 16px |
| Body S | 14px | 14px |
| Caption | 12px | 12px |

Use fluid sizing only for display and major headings. Keep body sizes stable to preserve reading comfort.

## 7. Automotive and engineering data

- Use IBM Plex Mono for compact, structured values such as `5×112`, `ET35`, `9.5J`, and `66.6 mm`.
- Use tabular numerals for values that need vertical alignment.
- Keep the label in Inter and the value in IBM Plex Mono.
- Preserve units and notation; do not silently convert or omit units.
- Use consistent spacing between number and unit where the notation permits it.
- Do not use monospaced text for long paragraphs or general navigation.

Example pattern:

| Label (Inter) | Value (IBM Plex Mono) |
|---|---|
| Diameter | 19 in |
| Width | 9.5J |
| Offset | ET35 |
| PCD | 5×112 |
| Center bore | 66.6 mm |

These values are illustrative only, not a fitment recommendation.

## 8. Content and accessibility

- Use sentence case for headings and controls.
- Reserve uppercase for short category labels and compact technical markers.
- Maintain WCAG contrast requirements through semantic color tokens.
- Do not rely on font weight alone to convey status.
- Keep line lengths around 45–85 characters for long-form text.
- Use a body line height of at least 1.5 for paragraphs.
- Do not truncate critical fitment values, units, warnings, or compatibility messages.
- Support system fallback fonts and multilingual glyph coverage.

## 9. Implementation rules

- Use semantic text styles rather than arbitrary font-size declarations.
- Use the CSS variables in `tokens/typography.css`.
- Use `font-variant-numeric: tabular-nums` for aligned numeric data.
- Components must not load their own competing font families.
- If a new type style is needed, document its role before adding a token.

## 10. Status

This is the initial typography proposal. Validate font rendering, line wrapping, and hierarchy on real desktop and mobile layouts before marking it production-final.
