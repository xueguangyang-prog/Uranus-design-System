# PADS Color System

**Version:** 1.0 proposal  
**Core identity:** Deep Navy + Carbon Black + Metallic Silver

## 1. Color strategy

The palette is designed to balance engineering credibility with premium automotive product presentation.

- Deep navy anchors the brand and primary structural surfaces.
- Carbon black creates depth and high-performance character.
- Metallic silver references machined aluminum and forged-wheel finishes.
- Technical blue is reserved for links, focus, and selected interactive emphasis.
- Neutral surfaces preserve legibility and allow product photography to lead.

Metallic silver is a flat digital color token. It must not be treated as a literal metallic material or used as low-contrast body text.

## 2. Brand palette

| Token | Hex | Role |
|---|---|---|
| Navy 950 | #061326 | Deepest navy surface |
| Navy 900 | #07182F | Primary brand navy |
| Navy 800 | #0D2745 | Dark elevated navy |
| Navy 700 | #12395F | Strong navy |
| Navy 600 | #174A78 | Technical blue |
| Navy 500 | #286A9F | Interactive blue |
| Silver 700 | #7D8996 | Dark metallic neutral |
| Silver 500 | #AEB7C2 | Primary metallic silver |
| Silver 300 | #D0D6DD | Light metal |
| Silver 100 | #E9EDF1 | Pale metal surface |
| Carbon 950 | #0B0D10 | Deep carbon |
| Carbon 900 | #111318 | Primary carbon black |
| Graphite 800 | #20262E | Dark graphite |
| Graphite 700 | #343B44 | Secondary graphite |

## 3. Neutral palette

| Token | Hex | Intended use |
|---|---|---|
| Neutral 0 | #FFFFFF | White surface |
| Neutral 50 | #F7F8FA | Page background |
| Neutral 100 | #F0F2F5 | Secondary surface |
| Neutral 200 | #E1E5EA | Dividers and borders |
| Neutral 300 | #C8CFD7 | Strong borders |
| Neutral 500 | #7B8794 | Muted text and icons |
| Neutral 700 | #424B56 | Secondary text |
| Neutral 900 | #171C22 | Primary text |

## 4. Semantic color roles

| Role | Light theme | Dark theme |
|---|---|---|
| Page background | Neutral 0 | Carbon 950 |
| Surface | Neutral 50 | Carbon 900 |
| Elevated surface | Neutral 0 | Graphite 800 |
| Primary text | Neutral 900 | Neutral 0 |
| Secondary text | Neutral 700 | Silver 300 |
| Muted text | Neutral 500 | Silver 500 |
| Border | Neutral 200 | Graphite 700 |
| Strong border | Neutral 300 | Silver 700 |
| Primary action | Navy 900 | Navy 500 |
| Primary action text | Neutral 0 | Neutral 0 |
| Link | Navy 600 | #78B7EA |
| Focus ring | #286A9F | #78B7EA |

## 5. Functional colors

| Role | Token | Hex |
|---|---|---|
| Success | Success 700 | #176B4A |
| Success surface | Success 50 | #EAF5EF |
| Warning | Warning 700 | #94620D |
| Warning surface | Warning 50 | #FFF5DF |
| Error | Error 700 | #B4232F |
| Error surface | Error 50 | #FDECEE |
| Information | Info 700 | #205D91 |
| Information surface | Info 50 | #EAF3FB |

Functional colors must always be paired with text or an icon; never communicate status by color alone.

## 6. Usage proportions

As a starting point for a typical marketing or product interface:
- 55% dark structural surfaces and neutral backgrounds combined, adjusted by page context.
- 30% white and light neutral content surfaces.
- 10% product/material imagery and metallic accents.
- Up to 5% technical blue and semantic emphasis.

This is an art-direction guideline, not a strict per-component quota. Product photography may dominate individual sections.

## 7. Accessibility rules

- Normal text must meet WCAG 2.2 AA contrast of at least 4.5:1.
- Large text must meet at least 3:1.
- Essential control boundaries and visual state indicators must remain distinguishable.
- Do not use Silver 500, Neutral 500, or other muted colors for small text on backgrounds unless the actual contrast has been verified.
- Always test each semantic foreground/background pairing in both themes.
- Focus indicators must be visible on both light and dark surfaces.

## 8. Implementation rules

- Components should consume semantic tokens such as `--color-text-primary` and `--color-surface-primary`.
- Avoid using raw palette tokens directly in product components unless the component is a brand-specific visual treatment.
- Do not use metallic gradients as a substitute for accessible text contrast.
- New colors require a documented role and review; do not add one-off hex values to individual components.

## 9. Status

This is the initial palette proposal. Before declaring it production-final, verify contrast for every foreground/background pair and review it against real wheel photography, vehicle photography, and selected component states.
