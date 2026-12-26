# Material 3 Expressive research

Date: 2026-12-26. Factual summary only, no bulk copied text or assets.
Sources are cited by URL. Jan rejected the previous Snake pass as not
Material 3 Expressive, and he was right: semantic color roles alone are
baseline Material 3, not the expressive expansion.

## Sources studied

- https://m3.material.io/get-started
- https://m3.material.io/styles
- https://m3.material.io/styles/color/system/how-the-system-works
- https://m3.material.io/styles/color/advanced/apply-colors/
- https://m3.material.io/components
- https://m3.material.io/components/chips/guidelines
- https://m3.material.io/components/chips
- https://m3.material.io/styles/motion/transitions
- https://m3.material.io/foundations/usability/applying-m-3-expressive
- https://m3.material.io/components/app-bars/guidelines

## What Expressive adds over baseline M3

- It is an expansion, not a recolor. New and updated components, more
  sizes, shapes, visual emphasis and integrated motion.
- Emphasized typography: expanded type scale with emphasized styles and
  editorial moments, larger and heavier hero text and numbers.
- Expanded shape library: 35 shapes for decorative detail and shape
  morphing in image crops, avatars, loading indicators and progress.
  Shape names include circle, square, pill, arch, flower, clover, cookie
  variants, burst, sunny, heart, puffy and pixel variants.
- Tactics: scale, color, containment, shape, typography, size, placement
  and empty space guide attention to the primary action. One element is
  clearly first, secondary actions are quieter, tertiary content is
  contained and calm.
- Extra large primary button is a valid expressive emphasis device when
  it is the main action, with larger label type.

## Color

- Dynamic color: one source color generates five key colors, primary,
  secondary, tertiary, neutral and neutral variant, then tonal palettes
  with tones 0 to 100, then tones assigned to semantic color roles in
  light and dark themes.
- Roles, not raw hex in components: primary, on-primary,
  primary-container, on-primary-container, secondary family, tertiary
  family, error family, surface, surface-dim, surface-bright,
  surface-container-lowest to highest, on-surface, on-surface-variant,
  outline, outline-variant, inverse-surface, inverse-on-surface,
  inverse-primary, scrim and shadow.
- Pair every fill with its on- role. Contrast targets: 4.5 to 1 small
  text, 3 to 1 large text and essential graphics.
- Expressive color use: more color in containers, stronger tonal
  contrast between surface containers, primary for the one main action,
  tertiary as a deliberate accent, not random saturated decoration.

## Typography

- Roles: display, headline, title, body and label, each small, medium
  and large. Baseline examples: display large 57/64, headline medium
  28/36, title large 22/28, body large 16/24, body medium 14/20,
  label large 14/20 medium weight, label medium 12/16, label small 11/16.
- Emphasized styles are heavier with tighter tracking for the one hero
  headline or number per screen.
- Hierarchy comes from size, weight, width, line height and placement,
  not from making everything bold.

## Shape

- Corner scale in dp: none 0, extra small 4, small 8, medium 12,
  large 16, large increased 20, extra large 28, extra large increased
  32, extra extra large 48, full.
- Things you press are round or pill shaped. Containers are rounded
  rectangles. Dialogs and sheets use extra large corners.
- Press morph: corner tightens or shape changes on press and springs
  back. Selection morph: selected segment, chip or toggle changes shape,
  not only color.
- Grouped and connected shapes: items that belong together sit about
  2dp apart, large outer corners, small inner corners. Nested radius is
  outer radius minus padding.
- The 35 shape library is for avatars, masks, hero icons, loading and
  emphasis. Do not use unpredictable shapes for ordinary tap targets.

## Motion

- Expressive motion is spring physics, not only easing and duration.
  Spatial springs move position, size and shape and may overshoot.
  Effects springs change color and opacity and stay calm.
- Two schemes, standard and expressive, each with fast, default and
  slow spatial and effects specs. Expressive default spatial is about
  damping 0.8 and stiffness 380, fast spatial about 0.6 and 800.
- Web approximation: spatial cubic-bezier(0.34, 1.56, 0.64, 1) for
  shape and scale morphs, calm ease for color and opacity, and always
  honor prefers-reduced-motion.
- Container transform is the most expressive transition: a card, search
  box, chip or FAB expands into detail with a persistent container.

## Elevation and state layers

- Elevation is relative distance on the z axis, shown by tonal surface
  containers first and shadow second.
- State layers: hover about 8 percent of the on- color over the
  container, focus and pressed about 12 percent, disabled content about
  38 percent. Focus needs a visible indicator.
- Touch targets at least 48dp, even when the visual container is
  smaller.

## Components

- Buttons: filled, tonal, outlined, elevated and text, sizes XS to XL,
  round or square, press morph. Filled is the primary action only.
- Button groups: coordinated shape, width and motion for a set of
  buttons. Connected groups use small gaps, selected item becomes pill
  or rounder. Use for segmented actions and filter rows, 2 to 5 choices.
- Split button: main action plus trailing menu segment that morphs and
  rotates its chevron when open.
- FAB and FAB menu: primary action, larger high contrast items, menu
  opens from the FAB. FAB is about 56dp, large FAB about 96dp.
- Icon buttons: one tap actions, narrow, standard and wide widths,
  toggles fill or change shape when selected, 48dp target.
- Chips: expressive keeps filter and input chips. Unselected corner
  radius about 12dp, selected fully rounded. Assist and suggestion chips
  become XS buttons in expressive.
- Cards: one subject, content and actions, containment with surface
  container roles, not a wall of identical outlined boxes.
- Search: search bar is a pill surface-container-high field with leading
  icon, hint text and trailing action, expanding into a search view.
- Dialogs and sheets: surface-container-high, extra large corners,
  headline, supporting text, actions aligned to the end, scrim.
- Navigation: navigation bar on small screens, rail on medium, drawer
  on large, floating toolbar for contextual actions in expressive.
- Loading indicator: morphing shape for short waits, wavy progress for
  determinate progress.
- Lists: grouped list items with connected corners, leading shape or
  avatar, headline, supporting text and trailing action.
- Snackbar: inverse-surface, short update, one optional action.
- Switch, checkbox, radio and slider keep their semantics, with state
  shown by shape and color together.

## Fake M3E audit of Snake commit 19d2a09

Honest gaps found before this fix:

1. Color roles existed, but the first CSS layer still carried the old
   dark green card, green borders and green buttons, overridden later.
   A recolor over a sloppy layout is not expressive.
2. No expressive shape library in use: no cookie, flower, arch or burst
   hero shape, no shape morph beyond a small radius change.
3. No button group, split button, floating toolbar, filter chip row or
   connected list. Filters were a native select, actions were a grid of
   identical buttons.
4. Typography was flat: everything bold, one 32px headline, no display
   emphasized hero, no label scale discipline.
5. Hierarchy was a centered card wall: search, stats, PLAY, 27 mode
   buttons, pager, actions, import and settings all competed equally.
6. Emoji were used as icons everywhere. Expressive needs deliberate
   hand drawn or symbol icons with consistent stroke and containment.
7. Motion was short ease transitions, no spatial spring, no container
   transform, no press morph worth the name.
8. Search was a rounded input, not a search bar with leading icon,
   clear action and filter chips under it.
9. HUD pills and controls were separate floating boxes, not a floating
   toolbar with grouped icon buttons.
10. Ladybug FAB and SKIN were recolored but not integrated: SKIN sat
    outside the menu hierarchy and the picker was a plain grid.
