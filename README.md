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
| Spacing and layout | Planned |
| Shape, elevation and motion | Planned |
| Iconography | Planned |
| Core components | Planned |
| Automotive components | Planned |

## Repository structure

```text
brand/
  brand-identity.md
foundations/
  colors.md
tokens/
  colors.css
```

## Governance

1. Use design tokens instead of hard-coded visual values in product UI.
2. Components must consume semantic tokens, not invent their own palette.
3. Preserve accessible contrast and visible focus states.
4. Validate automotive fitment data independently from its visual presentation.
5. Update documentation and tokens together when a foundation changes.

## Scope

This repository contains the design system only. Product pages and application-specific page implementation belong in the consuming product repository.

## Versioning

The current foundation is an initial **V1.0 proposal**. Values may be refined after contrast checks, component prototyping, and review across real product photography.
