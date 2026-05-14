# HTML-to-Webflow XscpData Converter — Format Reference

## Project Overview

A client-side converter ([`src/app/converter.ts`](../src/app/converter.ts)) that converts raw HTML + CSS + JS into Webflow's internal clipboard JSON format (`@webflow/XscpData`). The user pastes complete HTML, clicks Convert, and the JSON is auto-copied to the clipboard for pasting into Webflow Designer.

---

## Webflow XscpData Format Specification

> **This format is NOT officially documented by Webflow.** Everything below is reverse-engineered from real Webflow clipboard data, community sources, and the Webflow Designer API docs.

### Top-Level Structure

```json
{
  "type": "@webflow/XscpData",
  "payload": {
    "nodes": [],
    "styles": [],
    "assets": [],
    "ix1": [],
    "ix2": {
      "interactions": [],
      "events": [],
      "actionLists": []
    }
  },
  "meta": {
    "droppedLinks": 0,
    "dynBindRemovedCount": 0,
    "dynListBindRemovedCount": 0,
    "paginationRemovedCount": 0,
    "universalBindingsRemovedCount": 0,
    "unlinkedSymbolCount": 0,
    "codeComponentsRemovedCount": 0
  }
}
```

### Clipboard MIME Type

Webflow reads from clipboard as `application/json`, NOT `text/plain`. The converter uses the Clipboard API:

```js
const blob = new Blob([jsonStr], { type: "application/json" });
await navigator.clipboard.write([
  new ClipboardItem({
    "application/json": blob,
    "text/plain": new Blob([jsonStr], { type: "text/plain" }),
  }),
]);
```

---

## Node Types

### 1. Block (div, section, header, footer, nav, span, etc.)

```json
{
  "_id": "uuid",
  "type": "Block",
  "tag": "div",
  "classes": ["style-id-1"],
  "children": ["child-id-1"],
  "data": {
    "tag": "div",
    "text": false,
    "devlink": { "runtimeProps": {}, "slot": "" },
    "displayName": "",
    "attr": { "id": "" },
    "xattr": [],
    "search": { "exclude": false },
    "visibility": {
      "conditions": [],
      "keepInHtml": { "tag": "False", "val": {} }
    }
  }
}
```

### 2. Heading (h1-h6)

```json
{ "type": "Heading", "tag": "h2", "data": { "tag": "h2", ... } }
```

### 3. Paragraph

```json
{ "type": "Paragraph", "tag": "p", "data": { ... } }
```
Note: Paragraph data does NOT include `"text": true`. Only the child text leaf node has that.

### 4. Link

```json
{
  "type": "Link", "tag": "a",
  "data": {
    "button": false,
    "block": "",
    "link": { "mode": "external", "href": "https://..." },
    "eventIds": [],
    ...
  }
}
```

### 5. Image

```json
{
  "type": "Image", "tag": "img",
  "data": {
    "img": { "id": "" },
    "srcsetDisabled": false,
    "attr": { "src": "url", "alt": "text", "loading": "lazy", "width": "auto", "height": "auto", "id": "" },
    ...
  }
}
```

### 6. Section

```json
{ "type": "Section", "tag": "section", "data": { "tag": "section", "grid": { "type": "section" }, ... } }
```

### 7. List / ListItem

```json
{ "type": "List", "tag": "ul", "data": { "tag": "ul", "list": { "type": "list", "unstyled": false } } }
{ "type": "ListItem", "tag": "li", "data": { "tag": "li" } }
```

### 8. HtmlEmbed (for custom CSS, JS, SVG, or any raw HTML)

**HtmlEmbed nodes are wrapped in a body-level DOM node. Bare HtmlEmbed can crash Webflow.**

```json
{
  "_id": "embed-id",
  "type": "HtmlEmbed",
  "tag": "div",
  "v": "<style>\n.my-class { --custom: red; }\n</style>",
  "data": {
    "search": { "exclude": true },
    "embed": {
      "meta": { "html": "...", "div": false, "script": false, "compilable": false, "iframe": false },
      "type": "html"
    },
    "insideRTE": false,
    "content": "",
    "displayName": "Custom CSS",
    ...
  }
}
```

### 9. DOM Node (body wrapper)

```json
{
  "type": "DOM", "tag": "div",
  "data": {
    "editable": true, "tag": "div", "attributes": [], "slot": "", "text": false,
    "visibility": { "conditions": [], "keepInHtml": { "tag": "False", "val": {} } }
  }
}
```

### 10. Text Node (leaf - no children)

```json
{ "_id": "uuid", "text": true, "v": "Hello world" }
```

### 11. Form Types

FormWrapper, FormForm, FormTextInput, FormTextarea, FormSelect, FormButton, FormCheckboxWrapper, FormRadioWrapper, FormBlockLabel, FormSuccessMessage, FormErrorMessage, FormInlineLabel

---

## Style Objects

```json
{
  "_id": "style-uuid",
  "fake": false,
  "type": "class",
  "name": "hero-section",
  "namespace": "",
  "comb": "",
  "styleLess": "display: flex; width: 100%; text-decoration: none;",
  "variants": {
    "medium": { "styleLess": "flex-direction: column;" },
    "small": { "styleLess": "padding-left: 20px;" },
    "tiny": { "styleLess": "font-size: 14px;" }
  },
  "children": [],
  "createdBy": "000000000000000000000000",
  "origin": null,
  "selector": null
}
```

### Key Rules
- `styleLess`: Semicolon-terminated, space-separated: `"display: flex; width: 100%;"`
- Always includes `text-decoration: none;` (Webflow default)
- `comb: "&"` = combo class (inline style class combined with base)
- Breakpoints: `"medium"` (<=991px), `"small"` (<=767px), `"tiny"` (<=478px)

---

## CSS Property Handling

### Webflow-Supported (~124 properties) -> `styleLess`
Layout, Flex, Grid, Typography, Background, Border (longhand), Spacing, Effects, Transitions (longhand), Animations (longhand), Overflow, misc.

### Shorthand Expansion
margin/padding -> 4-side, border -> style/width/color per side, border-radius -> 4-corner, transition/animation -> longhand, flex -> grow/shrink/basis, gap -> grid-column-gap + grid-row-gap, overflow -> x + y, inset -> top/right/bottom/left

### Always Custom CSS
CSS variables (`var()`), `clamp()`, `env()`, @keyframes, pseudo-selectors, complex selectors, any property not in whitelist.

---

## Resources

- Webflow Designer API: https://developers.webflow.com/designer/reference/style-properties
- Sygnal clipboard format: https://www.sygnal.com/lessons/webflow-clipboard-format
- Clipboard inspector: https://evercoder.github.io/clipboard-inspector/
