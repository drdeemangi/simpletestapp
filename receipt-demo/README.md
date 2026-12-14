# Juniper Supply

Open index.html directly. PRESENT.html contains the script. The portable demo has no runtime dependencies.

## Editing the demo

- src/page.html contains the backlog, headings and controls. Edit src/styles.css for layout and colors.
- src/orders.ts defines the sample and pricing. src/receipt.ts selects customer fields. src/training.ts preserves the historical replay.
- src/render.ts formats receipts. src/checks.ts holds the shared checks. Update fixture expectations deliberately if the sample changes.
- src/app.ts coordinates navigation and results. src/dom.ts provides element lookup. src/lab.ts owns the storefront review form and sandboxed review rendering.
- src/store.ts manages product selection and the local bag. src/totes.png contains the four color photos in a two-by-two grid.
- src/catalog.ts stores colors. src/tracking.ts and src/search.ts implement fictional order tracking and the controlled disclosure replay.
- PRESENT.md is the presenter copy. Run `node guide.mjs` after edits to refresh its HTML edition.

## Developer checks

Only developers changing the source need tooling. With Node 26, TypeScript and esbuild on PATH, run `node build.mjs` here to type-check and bundle the app. Run `node --test tests/*.test.mjs` for the regression tests. Follow EVIDENCE.md for the interactive walkthrough. Distribute index.html alone or include the guides.
