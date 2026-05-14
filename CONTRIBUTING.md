# Contributing to FlowConvert

Thanks for your interest in making FlowConvert better. This guide gets you from zero to a merged PR.

## Code of Conduct

This project follows the [Contributor Covenant](./CODE_OF_CONDUCT.md). By participating, you agree to uphold it.

## Ways to help

- **File a bug** — open an issue with a minimal HTML/CSS reproduction and the converter output you expected vs. got. Use the bug template.
- **Propose a feature** — open an issue first so we can align on scope before you write code.
- **Send a PR** — see the workflow below.
- **Improve docs** — typos, clearer explanations, more examples in `docs/`.

## Dev setup

Requirements: Node 18.18+ (see `.nvmrc`).

```bash
git clone https://github.com/mekko-digital/flow-convert.git
cd flow-convert
npm install
npm run dev
```

Before pushing:

```bash
npm run lint
npm run typecheck
npm run build
```

## How the engine works

All conversion logic lives in [`src/app/converter.ts`](./src/app/converter.ts). It is intentionally a single file with short, terse function names (`_0xa` … `_0x1f`) — the obfuscated names map to readable purposes in [`docs/architecture.md`](./docs/architecture.md). Please keep that mapping table in sync when you rename or add functions.

The engine has zero runtime dependencies — it relies only on the browser's `DOMParser`. Please don't pull in `jsdom`, `postcss`, `csstree`, etc. unless there is a strong reason; bundle size and "paste, click, done" speed are core to the product.

## PR checklist

- [ ] Issue exists and is linked in the PR description (for non-trivial changes).
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` all pass locally.
- [ ] If you changed the engine, you added a manual repro to the PR description: input HTML/CSS, before/after JSON snippet, and what changed about the resulting Webflow nodes.
- [ ] If you added or fixed a conversion rule, you updated [`CHANGELOG.md`](./CHANGELOG.md) under an `## Unreleased` heading and noted the rule in [`docs/architecture.md`](./docs/architecture.md) where relevant.
- [ ] Commits are reasonably-grouped; squash-merge friendly.

## Commit style

No strict convention, but please write commit subjects in the imperative ("Add inset shorthand expansion", not "Added inset shorthand"). Conventional Commits prefixes (`feat:`, `fix:`, `docs:`, `chore:`) are welcome but not required.

## Reporting security issues

Please **do not** open a public issue. See [SECURITY.md](./SECURITY.md).

## License

By contributing, you agree your contributions will be licensed under the [MIT License](./LICENSE).
