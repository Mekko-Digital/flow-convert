# Converter Architecture

## File: [`src/app/converter.ts`](../src/app/converter.ts)

Client-side module with obfuscated function names. Runs entirely in the browser using `DOMParser`.

## Conversion Pipeline

```
convertToWebflow(html, css, js) -> { result, json, stats, log }
```

### 1. Input Assembly
- CSS wrapped in `<style>` tags
- HTML appended as-is
- JS wrapped in `<script>` tags

### 2. Pre-processing
- Strip `<!DOCTYPE>`
- Extract `<link>` tags (stylesheets, fonts, preconnect) -> saved for custom CSS embed
- Replace `<svg>` with `<div data-svg-ph-N>` placeholders -> stored in map

### 3. DOM Parsing
- `DOMParser.parseFromString(raw, 'text/html')` (browser-native)
- Extract all `<style>` -> concatenated CSS string
- Extract all `<script>` -> concatenated JS string

### 4. CSS Parsing
- Strip comments, extract `@keyframes` -> custom CSS
- Extract `@media` blocks, map `max-width` to breakpoints:
  - <=478px -> `tiny`, <=767px -> `small`, <=991px -> `medium`
- Simple selectors (`.className` only) -> Webflow `styleLess`
- Everything else -> custom CSS embed

### 5. CSS Property Routing
- Each declaration checked against whitelist (~124 Webflow-supported properties)
- Shorthands expanded first (margin, padding, border, flex, transition, animation, etc.)
- `var()`, `clamp()`, `env()` values -> always custom CSS

### 6. Style Building
- `styleLess` string: `"prop: val; prop: val;"`
- Auto-adds `text-decoration: none;` if not present
- Auto-adds `grid-template-rows: auto;` if `display: grid` without explicit rows

### 7. Post-processing Before Walk
- **Reveal animation fix**: `opacity:0` + transition on opacity -> sets opacity to `1`
- Build style objects with IDs, including responsive `variants`

### 8. DOM Walking (recursive)
- Tag -> Webflow type via type map (unknown tags -> `Block` + `div`)
- SVG placeholders -> HtmlEmbed with centering style
- Classes mapped to style IDs
- Inline styles -> combo class with `comb: '&'`
- Text-only elements get `{ text: true, v: "..." }` child
- Mixed content: text wrapped in Span nodes

### 9. Post-walk
- Unreferenced CSS classes -> added to custom CSS embed (for JS class toggles)
- Custom CSS embed: `<style>...</style>` as HtmlEmbed
- JS embed: `<script>...</script>` as HtmlEmbed
- Body wrapper: everything wrapped in single DOM node

### 10. Output
- Wraps in `@webflow/XscpData` envelope
- Returns: `{ result, json, stats: { nodes, styles, embeds, size }, log }`

## Function Name Mapping (obfuscated -> purpose)

| Obfuscated | Original | Purpose |
|-----------|----------|---------|
| `_0xa` | `uid` | Generate node IDs |
| `_0xb` | `sid` | Generate style IDs |
| `_0xc` | `cc` | Coalesce empty string |
| `_0xd` | `WF` | Webflow supported CSS properties whitelist |
| `_0xe` | `exBox` | Expand box shorthand (margin/padding) |
| `_0xf` | `exRad` | Expand border-radius |
| `_0x10` | `exBrd` | Expand border shorthand |
| `_0x11` | `splitOutsideParens` | Split CSS values respecting parentheses |
| `_0x12` | `exTransition` | Expand transition shorthand |
| `_0x13` | `exAnimation` | Expand animation shorthand |
| `_0x14` | `expandProp` | Main shorthand expansion router |
| `_0x15` | `buildSL` | Build styleLess string from pairs |
| `_0x16` | `badVal` | Check for unsupported CSS values |
| `_0x17` | `splitProps` | Split CSS into Webflow vs custom |
| `_0x18` | `parseCSS` | Parse CSS into classes + breakpoints |
| `_0x19` | `TM` | HTML tag -> Webflow type map |
| `_0x1a` | `mkEmbed` | Create HtmlEmbed node |
| `_0x1b` | `getXattr` | Extract custom attributes |
| `_0x1c` | `SKIP` | Tags to skip (script, style, etc.) |
| `_0x1d` | `walk` | Recursive DOM walker |
| `_0x1e` | `convert` | Main conversion function |
| `_0x1f` | `buildXscp` | Build XscpData envelope |

## Known Issues / Limitations

1. Complex CSS selectors go to custom embed (by design)
2. CSS `var()` values always go to custom embed
3. No IX2 interaction mapping
4. Images reference external URLs, not Webflow CDN
5. Each paste generates new UUIDs (duplicates on re-paste)
6. Combo class `children` array not populated (cosmetic, doesn't affect rendering)
7. `:hover` effects only work on published site (Webflow Designer limitation)
