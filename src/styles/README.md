# Styles

All styling is plain CSS, imported once from `src/app/layout.tsx` via `index.css`.

## Cascade order matters
The design was built as a series of refinements, so files are **numbered in cascade order** and
`index.css` `@import`s them in that order. Do not reorder them.

| Range | Purpose |
|-------|---------|
| `00`–`11` `base-*` | Tokens, reset, header, hero, shared sections, footer, theme layers (global) |
| `12`–`14`, `41`–`45`, `60`, `63` | Global refinements (labels, safety, tags, footer logo, decorative-line removal, rounded images, form step lists) |
| `15`–`40`, `46`–`59`, `60`–`63` | Page / template specific layers |

## Page scoping
Every page is wrapped in `<div data-page="…">` (see `components/layout/PageShell.tsx`).
Page-specific files are written with `:where([data-page="…"])` prefixes, which adds **zero specificity**,
so the cascade behaves exactly as in the original single-page builds while preventing styles from
one route leaking into another during client-side navigation. The first comment line of each scoped
file lists the pages it applies to.

Page keys: `home`, `about`, `products`, `category`, `services-hub`, `service`, `sourcing`,
`industries`, `projects`, `rfq`, `contact`.

## Adding styles
Add a new numbered file at the end of `index.css`. For a page-only rule, prefix with
`:where([data-page="<key>"])`.
