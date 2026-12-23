# Uranus Design System

**PADS — Precision Automotive Design System**

A design system for a premium forged-wheel customization experience, combining aerospace-grade engineering clarity, high-performance automotive character, and forged-wheel craftsmanship.

## Design direction

- **Visual character:** industrial technology balanced with premium automotive luxury.
- **Core palette:** deep navy, carbon black, and machined metallic silver.
- **Industry references:** aerospace engineering, performance automotive, and forged-wheel manufacturing.
- **Product principles:** precision, legibility, material honesty, fitment confidence, and consistency.
- **Default product language:** English.

## Architecture decision

**IBM Carbon is the general-purpose component foundation. PADS is the brand and automotive experience layer.**

- Carbon provides mature, accessible general-purpose controls and interaction behavior.
- PADS owns brand identity, semantic tokens, visual direction, approved component adapters, and automotive-specific components.
- Product pages remain outside this repository.
- Target Carbon generation: v11, using `@carbon/react` for React consumers. Do not start new work on deprecated Carbon v10 packages.

See [Carbon integration architecture](foundations/carbon-integration.md) and [PADS-to-Carbon token bridge](tokens/carbon-bridge.css).

## Foundation status

| Foundation | Status |
|---|---|
| Brand identity | V1.0 — initial specification |
| PADS color system | V1.0 — semantic palette and light/dark roles |
| Typography | V1.0 — Inter and IBM Plex Mono roles |
| Spacing and layout | V1.0 — spacing, grid, containers, structural regions |
| Shape, elevation and motion | V1.0 — radius hierarchy, elevation, interaction motion |
| Iconography | V1.0 — geometry, sizing, semantic colors, asset rules |
| Carbon integration | Architecture adopted — Carbon v11 React preview scaffold and token bridge added; build/deployment validation pending |
| General-purpose controls | Carbon-backed — component specimens and adapters pending |
| Automotive components | Planned — PADS-owned |

## Repository structure

```text
brand/
  brand-identity.md
foundations/
  colors.md
  typography.md
  spacing-layout.md
  shape-elevation-motion.md
  iconography.md
  carbon-integration.md
components/
  buttons.md
src/
  App.jsx
  main.jsx
  carbon.scss
  pads-theme.css
index.html
package.json
vite.config.js
tokens/
  colors.css
  typography.css
  spacing-layout.css
  shape-elevation-motion.css
  iconography.css
  buttons.css
  carbon-bridge.css
```

## Governance

1. Use PADS semantic tokens instead of hard-coded visual values in product UI.
2. Carbon is the default for general-purpose controls; do not rebuild an existing Carbon primitive without a documented gap.
3. PADS adapters may set brand defaults and stable domain APIs, but should preserve Carbon accessibility and interaction behavior.
4. PADS owns automotive-specific components and fitment presentation; verify fitment data independently from its visual presentation.
5. Keep brand tokens independent of Carbon internals so the brand system remains portable.
6. Document and validate contrast, focus states, touch targets, responsive behavior, and reduced motion.
7. Update documentation and tokens together when a foundation changes.

## Scope

This repository contains the design system only. Product pages and application-specific page implementation belong in the consuming product repository. Do not add product pages to this repository as part of foundation work.

## Versioning

The current PADS foundation is an initial **V1.0 proposal**. The Carbon integration architecture and React specimen source are in place. The production build and live Cloudflare preview deployment still require validation. Values and adapters must be validated against real component specimens before production adoption.
