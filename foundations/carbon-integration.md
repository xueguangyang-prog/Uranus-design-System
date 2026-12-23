# PADS + IBM Carbon Integration

**Status:** Architecture adopted — implementation foundation in progress  
**Target:** Carbon Design System v11 / `@carbon/react`  
**PADS role:** Brand system, automotive experience layer, and domain-specific components

## 1. Decision

PADS will use IBM Carbon as its underlying general-purpose component foundation rather than independently recreating common controls.

- Carbon supplies accessible, maintained primitives and interaction behavior.
- PADS owns brand identity, semantic brand tokens, art direction, automotive information architecture, and domain-specific components.
- Product experiences must not look like an unmodified IBM enterprise application.

Use the current Carbon v11 package family. For React applications, the primary dependency is `@carbon/react`; it includes Carbon React components, styles, grid, themes, typography, and icons. Use Dart Sass (`sass`) when compiling Carbon Sass. Do not start new work on the deprecated v10 packages `carbon-components` or `carbon-components-react`.

## 2. Layer model

| Layer | Owner | Responsibility |
|---|---|---|
| Brand identity | PADS | Deep navy, carbon black, machined silver; premium automotive art direction |
| Design tokens | PADS | Semantic colors, typography roles, spacing/layout, shape, elevation, motion |
| General components | Carbon | Buttons, forms, inputs, dropdowns, checkboxes, radio buttons, tables, dialogs, notifications, menus, etc. |
| PADS component adapters | PADS | Carbon-based wrappers with PADS defaults, naming, sizing, and approved variants |
| Automotive components | PADS | Vehicle/series selector, wheel selector, fitment summary, PCD/CB/ET controls, wheel configuration |
| Product pages | Product application | Page composition and business workflows; not maintained in this design-system repository |

## 3. Component adoption policy

1. Prefer a Carbon component when it already solves the interaction and accessibility requirements.
2. Wrap Carbon components only when PADS needs stable brand defaults, domain-specific props, or a consistent public API.
3. Do not fork Carbon source or duplicate its keyboard, focus, validation, and state logic.
4. Extend styles through PADS tokens and documented component adapters; avoid broad selector overrides against Carbon internals.
5. Build a bespoke component only when the interaction or data model is genuinely automotive-specific.
6. Preserve semantic HTML, keyboard behavior, visible focus, screen-reader labels, and reduced-motion support.

## 4. Brand and theme policy

Carbon's component behavior is the foundation, not its default visual identity. Map Carbon semantic theme variables to PADS semantic tokens.

- PADS remains the source of truth for brand colors and semantic color intent.
- PADS typography roles remain authoritative; Carbon's component styles must use the PADS font family where appropriate.
- Keep PADS spacing, radius, and elevation decisions. Apply them through documented component-level adapters rather than indiscriminate global overrides.
- Keep Carbon's structural and interaction conventions where they improve usability.
- Do not use IBM logos, IBM brand assets, or imply IBM endorsement.

The CSS bridge in `tokens/carbon-bridge.css` is an initial mapping layer. Validate its contrast and exact token coverage against the installed Carbon version before production release.

## 5. Technical baseline

For a React consumer or component-preview application:

- React as the component runtime.
- `@carbon/react` as the general component library.
- `sass` (Dart Sass) for Carbon Sass compilation.
- Import Carbon styles through the supported v11 Sass entry point, then load the PADS Carbon bridge after Carbon so PADS semantic values take precedence.
- Pin dependency versions in the consuming application's lockfile. Do not use floating CDN versions for production.

Recommended Sass entry point:

```scss
@use '@carbon/react';
@use './tokens/carbon-bridge.css';
```

If the build pipeline does not support importing CSS from Sass in that form, import the compiled PADS bridge from the application entry point after the Carbon stylesheet. Keep one authoritative import order.

## 6. Migration plan

### Phase 1 — Foundation (current)
- Adopt Carbon v11 and document package policy.
- Establish the PADS-to-Carbon semantic token bridge.
- Retain existing PADS foundations as the brand source of truth.
- Reclassify existing hand-authored core controls as legacy/reference specifications where Carbon already provides the primitive.

### Phase 2 — Component preview
- Add a React-based component specimen environment using Carbon components.
- Preview Carbon primitives with PADS theme values in light and dark modes.
- Add interaction-state specimens: default, hover, focus, pressed, disabled, loading, validation, and responsive behavior as relevant.
- Keep the existing Cloudflare preview URL as the public preview destination; do not create a duplicate Worker.

### Phase 3 — PADS adapters and automotive components
- Create PADS wrappers for approved common controls only where brand defaults or stable APIs are needed.
- Prioritize automotive components: vehicle selector, wheel selector, fitment specification panel, compatibility state, and configuration controls.
- Validate with real vehicle and wheel data before production adoption.

### Phase 4 — Governance
- Record the Carbon version and upgrade notes.
- Review upstream Carbon changes before upgrades.
- Keep PADS-specific tokens and components independent from Carbon internals.
- Run accessibility, responsive, theme, and visual-regression checks.

## 7. Explicit non-goals

- Do not replace PADS brand identity with IBM Carbon's default visual language.
- Do not build product pages as part of this repository's foundation work.
- Do not recreate standard Carbon components without a documented gap.
- Do not copy proprietary third-party brand assets.

## 8. Acceptance criteria

- Carbon is the documented default for general-purpose controls.
- PADS semantic tokens remain the single brand source of truth.
- Carbon components render with PADS colors and typography in light and dark themes.
- Existing PADS component specifications clearly identify whether they are Carbon-backed, PADS adapters, or bespoke automotive components.
- The Cloudflare preview shows actual Carbon-backed specimens before the integration is called complete.

## References

- Carbon migration guide: https://www.carbondesignsystem.com/getting-started/migrating/guide/overview
- Carbon React package: https://www.npmjs.com/package/@carbon/react
- Carbon theming: https://www.carbondesignsystem.com/guidelines/themes/overview
