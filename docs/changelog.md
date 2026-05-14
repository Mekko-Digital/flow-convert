# Converter Version History

## v4.4 (current — Forms & Input Fixes)
- Full FORM support — FormWrapper, FormForm, success/error messages
- Auto-copies Webflow JSON to clipboard on conversion
- **Fix**: Input elements now allowed outside of form context
- **Fix**: Checkbox, radio, select, and textarea properly mapped to Webflow form types

## v4.3
- **Fix**: `inset` shorthand expansion -> `top/right/bottom/left`
- **Fix**: Event handlers (`on*` attributes) preserved in `xattr`
- **Fix**: SVG centering — adds `display:block;margin:0 auto`

## v4.2
- **Fix**: Grid without explicit rows -> auto-adds `grid-template-rows: auto`
- **Fix**: Reveal animation detection — `opacity:0` + transition on opacity -> sets to `1`
- **Fix**: Unreferenced CSS classes (JS toggles) -> added to custom CSS embed

## v4.1
- Base version with full conversion pipeline

## v3.0
- **Fix**: HtmlEmbed DOM wrapper requirement (bare HtmlEmbed crashes Designer)

## Known Issues
- Combo class `children` array not populated (cosmetic)
- Complex CSS selectors all go to custom embed (by design)
- No IX2 interaction mapping
- Images reference external URLs, not Webflow CDN
- `:hover` effects only work on published site (Designer limitation)
