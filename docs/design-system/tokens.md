# Design System Tokens & Typography

Source files: `tokens/design-tokens.json` and `src/styles/tokens.css`.

## Color Palette (Original Slatehouse Values)

- `--color-canvas`: `#101113` (primary dark ground)
- `--color-canvas-subtle`: `#14161A` (alternating section ground)
- `--color-surface`: `#191B1F` (cards and inputs)
- `--color-surface-raised`: `#24262B` (hover/elevated states)
- `--color-text-primary`: `#F3F0E9` (warm bone ink)
- `--color-text-secondary`: `#B4B6BE` (body copy)
- `--color-text-muted`: `#8E929D` (metadata and eyebrows)
- `--color-border`: `#303339` (hairline rules)
- `--color-accent`: `#D6AB72` (restrained brushed brass)
- `--color-success`: `#79C49C`
- `--color-error`: `#F08C87`

## Typography

- Display: Space Grotesk Variable (self-hosted via `@fontsource-variable/space-grotesk`)
- Body: Manrope Variable (self-hosted via `@fontsource-variable/manrope`)
- Responsive `clamp()` scales from `--text-display-xl` (`clamp(2.75rem, 6.2vw, 5.75rem)`) down to `--text-metadata` (`0.75rem`).

## Accessibility & House Rules

- Zero native `<select>` elements: `CustomSelect` implements an accessible ARIA combobox/listbox with full keyboard support.
- Zero single-side colored borders.
- Zero emoji, em dashes, or en dashes in UI copy or source code.
- Base CSS targets mobile viewports first; wider layouts layer via `min-width`.
