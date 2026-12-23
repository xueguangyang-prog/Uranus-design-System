# Shape, Elevation and Motion Foundation

**Status:** V1.0 — initial specification  
**Reference approach:** Learn from the public Porsche Design System's radius hierarchy and usage principles, then adapt the rules into PADS's own token names and visual language. This is not a reproduction of Porsche branding, assets, or proprietary implementation.

## 1. Shape principles

PADS uses a restrained, engineered shape language:

- Large rounded corners define major card-like containers and media surfaces.
- Nested media and content surfaces use a smaller radius to preserve visual hierarchy.
- Interactive controls use compact radii; they should not look like miniature cards.
- Pills are reserved for compact status indicators and tags, not general-purpose buttons or large containers.
- Do not add corner rounding when an element is flush against the viewport or the edge of its parent.

The radius of a component should communicate its structural role, not be chosen independently for decoration.

## 2. Radius tokens

The scale is informed by the Porsche Design System's published hierarchy (including its 8px control, 12px control, and 24px tile/container values), but PADS uses its own semantic names.

| PADS token | Value | Intended use |
|---|---:|---|
| radius-none | 0px | Flush edges, separators |
| radius-xs | 2px | Fine icon details, subtle micro-shapes |
| radius-sm | 4px | Small tags and compact indicators |
| radius-md | 8px | Compact controls and nested small surfaces |
| radius-lg | 12px | Standard controls, nested media, inputs |
| radius-xl | 16px | Secondary panels, notification surfaces |
| radius-2xl | 24px | Primary cards, image cards, dialogs, major containers |
| radius-3xl | 32px | Large feature panels or hero containers only |
| radius-full | 9999px | Pills and circular indicators only |

### Core rule

- **Primary card/container:** 24px.
- **Image or media nested inside a card:** 12px, unless it is edge-to-edge and clipped by the parent.
- **Buttons, inputs, selects:** 8px or 12px according to control size; use 8px for compact controls and 12px for standard controls.
- **Tags/status chips:** 4px or full pill where the shape is semantically meaningful.
- **Dialogs/sheets:** 24px.
- **32px:** use sparingly for large feature surfaces, never as the default radius for every card.

Avoid applying 24px to every nested child. A clear parent/child radius hierarchy is essential.

## 3. Card geometry and anatomy

### Primary card

- Radius: 24px.
- Internal padding: follow the spacing foundation (24px desktop, 20px mobile).
- Use a consistent surface fill and a subtle boundary or tonal contrast against the page background.
- Card content order: media or identifier, title, supporting information, technical data, then action.
- Keep card actions visually subordinate to the card's primary content unless the entire card is a single navigation target.

### Image card

- Parent card owns the 24px clipping radius.
- If the image is inset, use 12px radius.
- If the image touches the card's outer edges, clip it to the parent radius; do not add a second radius that creates visible gaps or doubled corners.
- Use a deliberate image ratio and crop. Do not distort wheel or vehicle photography.

### Nested surfaces

- Use 16px for secondary panels that sit inside a card or larger region.
- Use 8px or 12px for compact nested controls.
- Avoid nesting multiple visible borders. Prefer surface contrast, spacing, and typography to establish hierarchy.

### Interactive cards

- If the whole card is clickable, provide hover, focus-visible, pressed, and disabled states.
- If a card contains separate actions, keep those actions independently operable and do not make nested interactive elements ambiguous.
- Never rely on hover alone to communicate that a card is interactive.

## 4. Borders and separators

- Use 1px borders for subtle structural separation.
- Use 2px only for deliberate emphasis or high-visibility focus treatment where appropriate.
- Prefer tonal separation over decorative outlines.
- Do not outline every card, nested panel, and control simultaneously.
- Border color must use the semantic color tokens; do not hard-code neutral values in components.

## 5. Elevation and layering

PADS uses restrained elevation. The interface should feel precise and premium, not like a stack of floating admin panels.

| Level | Use | Treatment |
|---|---|---|
| E0 | Default cards and content surfaces | No visible shadow; separate with surface tone and spacing |
| E1 | Hovered interactive cards | Very subtle shadow or tonal lift |
| E2 | Menus, popovers, dropdowns | Clear but restrained shadow; above page content |
| E3 | Dialogs, drawers, modal sheets | Strongest standard elevation; clear separation from backdrop |

Rules:
- Do not use shadows to compensate for weak contrast.
- Avoid large, dark shadows on the deep navy and carbon-black surfaces.
- Keep shadow direction and softness consistent.
- Overlay components must also use a backdrop or other clear separation cue.
- Elevation is semantic: use it to indicate layering and interaction, not decoration.

## 6. Motion principles

Motion should communicate state changes, spatial relationships, and feedback. It must not delay routine tasks or make technical content feel theatrical.

| Token | Duration | Use |
|---|---:|---|
| motion-instant | 100ms | Press feedback, tiny state changes |
| motion-fast | 150ms | Hover and focus transitions |
| motion-standard | 220ms | Card, menu, and control transitions |
| motion-emphasis | 300ms | Drawer and dialog entrance/exit |
| motion-slow | 400ms | Rare, deliberate large-surface transitions |

Recommended easing:
- Standard: cubic-bezier(0.2, 0, 0, 1).
- Enter: cubic-bezier(0, 0, 0.2, 1).
- Exit: cubic-bezier(0.4, 0, 1, 1).

Usage:
- Animate opacity, transform, and color where possible.
- Avoid animating layout dimensions when a transform can communicate the same change.
- Avoid spring or bounce effects in core navigation and technical controls.
- Respect `prefers-reduced-motion`; reduce or remove non-essential movement.
- Keep feedback immediate. Motion must not block input.

## 7. Interaction states

Every interactive surface must define:
- Default
- Hover (for hover-capable devices)
- Focus-visible
- Pressed / active
- Disabled
- Loading, where an asynchronous action exists

Focus must remain clearly visible against both light and dark themes. State changes must not rely on color alone.

## 8. Implementation rules

1. Use the variables in `tokens/shape-elevation-motion.css`.
2. Use semantic tokens rather than raw radius, shadow, or duration values in components.
3. Apply the 24px parent / 12px nested media / 8–12px control hierarchy consistently.
4. Do not round flush viewport edges or media that intentionally bleeds to a parent edge.
5. Do not add shadows to every card by default.
6. Support reduced-motion preferences.
7. Document any component-level exception.

## 9. Review checklist

- [ ] Primary cards use the 24px radius by default.
- [ ] Nested media uses the smaller radius or is clipped by the parent.
- [ ] Controls use compact radii rather than card radii.
- [ ] Pills are limited to tags and indicators.
- [ ] Borders and shadows are restrained and consistent.
- [ ] Hover, focus-visible, pressed, and disabled states are specified.
- [ ] Motion is purposeful and respects reduced-motion preferences.
- [ ] Rounded edges are not added to flush viewport or parent edges.

---
PADS adapts general design-system principles and publicly documented radius guidance into an independent automotive design language. Values remain V1.0 proposals until reviewed in real component specimens.
