# Webflow Designer Quirks

Things that behave differently in Webflow Designer vs published site.

## No JS Execution in Designer
- JS-driven behavior only works on published site, NOT in Designer canvas
- Sticky nav, reveal animations, FAQ toggles — all invisible in Designer
- Workaround: add default visible styles to base classes

## HtmlEmbed Rendering (`.w-embed`)
- Renders as `<div class="w-embed">` — block-level, full-width by default
- Breaks flex centering when SVGs are inside HtmlEmbed inside flex containers
- Fix: converter adds `style="display:block;margin:0 auto"` to SVGs

## CSS Property Support
- `inset` shorthand NOT recognized by Webflow native styles — converter expands automatically
- `pointer-events: none` in custom CSS may not be respected for scroll blocking in Designer
- `mask-image` NOT in Webflow's native styles, goes to custom CSS

## Style Name Dedup
- Webflow deduplicates style names by appending numeric suffixes (e.g., `hero` -> `hero 4`)
- Expected behavior, not a bug

## Scroll Issues
- `position: fixed` + high `z-index` can block scroll in Designer
- `pointer-events:none` needs to be in native `styleLess` to not block Designer scroll

## Custom CSS Embed Limitations
- Works on published site but may have delayed/missing application in Designer
- Hover effects: work published, NOT interactive in Designer
- Keyframe animations: work published, may not preview in Designer

## Attributes
- `xattr` array preserves custom attributes on paste
- Event handlers in `xattr` may be sanitized — JS embed event delegation is more reliable
