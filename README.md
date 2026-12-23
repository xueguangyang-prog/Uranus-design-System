# Uranus Design System

**PADS — Precision Automotive Design System**

A design system for a premium forged-wheel customization experience, combining aerospace-grade engineering clarity, high-performance automotive character, and forged-wheel craftsmanship.

## Design direction

- **Visual character:** industrial technology balanced with premium automotive luxury.
- **Core palette:** deep navy, carbon black, and machined metallic silver.
- **Industry references:** aerospace engineering, performance automotive, and forged-wheel manufacturing.
- **Product principles:** precision, legibility, material honesty, fitment confidence, and consistency.
- **Default product language:** English.

## Foundation status

| Foundation | Status |
|---|---|
| Brand identity | V1.0 — initial specification |
| Color system | V1.0 — initial palette and semantic roles |
| Typography | V1.0 — initial type scale and roles |
| Spacing and layout | V1.0 — initial spacing scale, grid, containers, and structural regions |
| Shape, elevation and motion | V1.0 — radius hierarchy, elevation levels, interaction motion |
| Iconography | V1.0 — icon geometry, sizing, semantic colors, and asset rules |
| Core components | In progress — Buttons V1.0 initial specification and tokens |
| Automotive components | Planned |

## Repository structure

```text
brand/
  brand-identity.md
foundations/
  colors.md
  typography.md
  spacing-layout.md
tokens/
  colors.css
  typography.css
  spacing-layout.css
```

## Governance

1. Use design tokens instead of hard-coded visual values in product UI.
2. Components must consume semantic tokens, not invent their own palette or spacing scale.
3. Preserve accessible contrast, visible focus states, and usable touch targets.
4. Validate automotive fitment data independently from its visual presentation.
5. Update documentation and tokens together when a foundation changes.
6. Treat documented values as proposals until validated against real content and component prototypes.

## Scope

This repository contains the design system only. Product pages and application-specific page implementation belong in the consuming product repository. Do not add product pages to this repository as part of foundation work.

## Versioning

The current foundation is an initial **V1.0 proposal**. Values may be refined after contrast checks, responsive layout validation, component prototyping, and review across real product photography.
