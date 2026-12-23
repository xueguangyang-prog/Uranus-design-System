# PADS Button Controls

**Version:** 1.0 proposal  
**Status:** PADS button adapter specification — Carbon-backed implementation is the target  
**Scope:** Button anatomy, variants, dimensions, interaction states, accessibility, and responsive behavior.

## 1. Design intent

PADS buttons should feel precise, confident, and engineered. They are functional controls, not decorative badges. Use clear hierarchy, restrained surfaces, and direct labels. Do not use metallic gradients, glossy bevels, or ornamental effects to simulate machined metal.

Buttons inherit the global color, typography, spacing, radius, and motion foundations. Component tokens in `tokens/buttons.css` define only button-specific decisions.

## 2. Button hierarchy

| Variant | Purpose | Visual treatment |
|---|---|---|
| Primary | The single most important action in a region | Solid semantic action surface with high-contrast label |
| Secondary | Important alternative action | Transparent or surface-colored fill with a clear semantic border |
| Tertiary | Supporting action in dense layouts | Text-led, no permanent container fill |
| Destructive | Irreversible or high-risk action | Error semantic treatment; never use as routine emphasis |
| Inverse | Action placed on a dark/brand surface when the standard primary treatment lacks contrast | Light surface with dark, high-contrast label |

Rules:
- Use one primary button per logical action group whenever practical.
- Do not style every action as primary.
- Button labels use concise verb-led language, e.g. “Configure Wheels”, “View Specifications”, “Save Changes”.
- Avoid vague labels such as “Submit” when a specific action can be named.
- Icon-only buttons are utility controls, not a substitute for clearly labelled primary actions. They require an accessible name and a tooltip where the meaning is not universally understood.

## 3. Anatomy

A button may contain:
1. Optional leading icon.
2. Visible text label.
3. Optional trailing icon for directional or disclosure meaning.
4. Optional loading indicator, replacing the leading icon while loading.

Maintain a consistent icon-to-label gap. Do not place decorative icons on both sides unless the control has a documented domain-specific reason. The label remains the dominant element.

## 4. Sizes

| Size | Minimum height | Horizontal padding | Label style | Typical use |
|---|---:|---:|---|---|
| Small | 36px | 12px | 14px / medium | Dense toolbars and compact secondary actions |
| Medium | 44px | 16px | 14px / semibold | Default control size |
| Large | 52px | 20px | 16px / semibold | High-emphasis actions and spacious layouts |

- 44px is the default minimum touch target for standard actions.
- Small buttons may be used in pointer-dense desktop contexts; provide a 44px hit area when used on touch devices.
- Do not increase button height merely to fill a layout. Use the documented size scale.
- Full-width buttons are permitted when the layout or mobile context benefits from a clear single action.

## 5. Shape and surface

- Standard radius: `--pads-radius-control` (12px).
- Compact radius: `--pads-radius-control-compact` (8px), only for small dense controls.
- Do not use card radius (24px) for buttons.
- Avoid pill-shaped buttons as the default. Reserve full rounding for explicitly documented compact indicators, not standard actions.
- Primary buttons use a solid semantic action color. No metallic gradient or simulated physical bevel.
- Secondary buttons use a restrained border and surface treatment.
- Tertiary buttons remain text-led and should not compete with primary actions.

## 6. Interaction states

Every enabled button must define:

| State | Required behavior |
|---|---|
| Default | Clear variant hierarchy and legible label |
| Hover | Subtle tonal change on hover-capable devices; no layout shift |
| Focus-visible | Clearly visible focus ring with sufficient separation from the button edge |
| Pressed | Immediate tonal/depth feedback; no bounce |
| Disabled | Non-interactive, visibly unavailable, with readable label contrast |
| Loading | Prevent duplicate activation; expose busy state and preserve button width |

Additional rules:
- Hover is supplementary; all essential state information must remain available without hover.
- Focus must be visible in both light and dark themes.
- Disabled styling must not be the only indication of why an action is unavailable; explain prerequisites in nearby text when needed.
- Loading must not silently change the button label or cause surrounding layout to jump.
- Do not use opacity alone for disabled states if it makes text or boundaries illegible.

## 7. Responsive behavior

- Desktop: use intrinsic width by default; align related actions consistently.
- Mobile: allow full-width primary actions where needed, and keep separate actions visually and spatially distinct.
- Keep a minimum 8px gap between adjacent buttons; use 12–16px where the action group needs clearer separation.
- Do not compress labels or shrink text below the typography foundation to fit a row. Wrap or stack actions instead.

## 8. Accessibility

- Use native button semantics for actions; use links for navigation.
- Every icon-only button must have an accessible name.
- Support keyboard activation and visible focus.
- Maintain WCAG 2.2 AA text contrast for each variant and theme.
- Do not communicate destructive, disabled, or loading state through color alone.
- Expose loading with an appropriate busy state and ensure the updated state is announced to assistive technology.
- Preserve logical tab order and avoid nested interactive elements.

## 9. Content and behavior rules

- A button performs one action.
- Navigation to another destination should normally use a link styled as a button, not a scripted button.
- Do not use buttons for static labels, status indicators, or non-interactive cards.
- Confirm destructive actions when the consequence is significant or difficult to reverse.
- Avoid ambiguous pairs such as “OK” and “Cancel”; use action-specific labels where possible.

## 10. Carbon implementation policy

- Use the Carbon `Button` component from `@carbon/react` as the underlying implementation.
- Map PADS variants to Carbon button kinds where semantics align; document any variant that requires a PADS adapter rather than inventing a parallel interaction implementation.
- Preserve Carbon keyboard behavior, focus management, disabled semantics, and loading/busy behavior.
- Apply PADS brand colors and typography through the Carbon theme bridge and narrowly scoped PADS adapter styles.
- Keep `tokens/buttons.css` as a transitional visual reference for the existing static specimen. It is not the long-term source of component behavior.
- Do not introduce one-off colors, shadows, or radii inside product implementations.
- Validate all variants and states in light and dark themes, at desktop and mobile widths.

## 11. Review checklist

- [ ] Primary action is visually distinct without overusing emphasis.
- [ ] Labels are concise, specific, and verb-led.
- [ ] Sizes follow the 36 / 44 / 52px scale.
- [ ] Standard controls use 12px radius; compact controls use 8px.
- [ ] Hover, focus-visible, pressed, disabled, and loading states are defined.
- [ ] Focus and text contrast pass in both themes.
- [ ] Touch targets remain usable on mobile.
- [ ] Navigation uses links; actions use buttons.
- [ ] No decorative metallic gradients or ornamental bevels are introduced.

---
All values are initial PADS proposals. The Carbon-backed implementation must be validated in component specimens before production adoption.
