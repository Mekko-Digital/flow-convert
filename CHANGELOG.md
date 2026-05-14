# Changelog

All notable changes to FlowConvert are documented here. Format loosely follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [SemVer](https://semver.org/).

## [Unreleased]

- _Your change here._

## [4.5.0] — Initial open-source release

### Added
- AI Prompt rewritten with Client-First style system rules — one class per element, utility-first priority.
- Client-First naming convention in the prompt (`component-name` wrappers, `component_element` children).
- JavaScript rules in the prompt — `addEventListener` only, class-toggle patterns for interactivity.
- Button rules — `<button>` only inside forms, `<a>` or `<div>` for non-form buttons.
- Prompt guide page reorganized into Class & Styling, CSS, HTML, and JavaScript sections.
- Open-source scaffolding: MIT license, contributing guide, code of conduct, security policy, CI workflow, issue & PR templates.

## [4.4.0]

### Added
- Full `<form>` support — FormWrapper, FormForm, success/error messages.
- Auto-copies Webflow JSON to clipboard on conversion.

### Fixed
- Input elements now allowed outside of form context.
- Checkbox, radio, select, and textarea properly mapped to Webflow form types.

## [4.3.0]

### Fixed
- `inset` shorthand expansion → `top` / `right` / `bottom` / `left`.
- Event handlers (`on*` attributes) preserved in `xattr`.
- SVG centering — auto-adds `display:block; margin:0 auto`.

## [4.2.0]

### Fixed
- Grid without explicit rows auto-adds `grid-template-rows: auto`.
- Reveal-animation detection — `opacity:0` + transition on opacity sets to `1`.
- Unreferenced CSS classes (JS toggles) added to the custom CSS embed.

## [4.1.0]

### Added
- Base version with full conversion pipeline (DOM walk, CSS parse, breakpoint mapping, XscpData envelope).

## [3.0.0]

### Fixed
- HtmlEmbed DOM-wrapper requirement — bare HtmlEmbed nodes crash Webflow Designer.

[Unreleased]: https://github.com/mekko-digital/flow-convert/compare/v4.5.0...HEAD
[4.5.0]: https://github.com/mekko-digital/flow-convert/releases/tag/v4.5.0
[4.4.0]: https://github.com/mekko-digital/flow-convert/releases/tag/v4.4.0
[4.3.0]: https://github.com/mekko-digital/flow-convert/releases/tag/v4.3.0
[4.2.0]: https://github.com/mekko-digital/flow-convert/releases/tag/v4.2.0
[4.1.0]: https://github.com/mekko-digital/flow-convert/releases/tag/v4.1.0
[3.0.0]: https://github.com/mekko-digital/flow-convert/releases/tag/v3.0.0
