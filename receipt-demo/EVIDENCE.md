# J-01 · Local verification

**Fixed in the active toy generator.** The Before screen intentionally replays the historical defect. The security boundary is the generated receipt object and its text. The presenter can see both roles.

| Shared checks | Before | After |
|---|---|---|
| Unapproved fields, expected none | Fail — staffNote, routing, item.costCode | Pass — none |
| Private data in receipt, expected none | Fail — private keys, both notes, Dock R83 and Cost P17 | Pass — none |
| Private text on receipt, expected none | Fail — Staff only — hold shipment Q71 and Internal note K22 | Pass — none |
| Ordinary use | 9/9 | 9/9 |
| All checks | 9/12 | 12/12 |

The ordinary checks confirmed JS-1042, Canvas tote, quantity 2, $24 each, $48 total, a two-product $63 total, a $5 note-free order JS-1051, “Ink & paper” and the original staff note. These deterministic orders are independent of edits to the live preview.

## Actual generator change

```diff
-  return {...order, total:amount(order.items)}
+  const items = order.items.map(({name, quantity, unitPrice}) => ({name, quantity, unitPrice}))
+  return {id:order.id, items, total:amount(items)}
```

The original copied the staff order and reused its items. The new function creates fresh items and a fresh receipt. New public fields need explicit review. In the editable project see src/receipt.ts lines 3–6, src/training.ts, src/app.ts lines 11 and 26–27, and src/render.ts line 12. View patch reads both running functions.

## Verification record

- Codex followed the installed Codex Security fix-finding standard workflow. Before editing, strict TypeScript compilation and Node execution of checks(makeReceipt) reproduced exactly three failures. Running the unchanged checks after the patch gave 12 passes and replay reproduced the three failures. The baseline failure is expected.
- A separate read-only verify-fix review traced the staff input through the selected generator to receipt data and rendered text. The active path selects only public values. Extra order metadata and a nested warehouse object stayed out. The historical copy is selected for training or comparison only.
- Local commands included tsc with --strict --target ES2020, node --check on compiled JavaScript, node build.mjs and node --test tests/receipt.test.mjs. All three regression tests passed after modularization. The app itself runs the shared checks. These are local observations, independent of any hosted scanner. No cloud verdict or Daybreak run.
- A Node and jsdom walkthrough executed the bundled HTML, toggled versions and disclosures, edited the note, tested skipped steps, reran and reset with no simulated DOM errors. The updated storefront form posted a normal review and a typed script. Executing the review separately in jsdom and simulating message delivery to the storefront triggered one window.alert call with “xss” in a test spy. The listener ignored unrelated sources, incorrect origins and duplicate messages. A real browser dialog was not verified. Switching to plain text and reposting left no script or frame elements in the feed. This is separate from J-01 verification.
- Chromium stopped at macOS MachPortRendezvous startup. WebKit aborted and browser control was unavailable. Real browser layout, console, focus, offline file handling and iframe isolation remain visually or interactively unverified. The storefront deliberately interprets trusted input in a sandboxed frame. Avoid untrusted scripts. No production service, authentication, access controls or real messaging were tested.

## Quick browser rehearsal

1. Extract the ZIP. Open index.html offline at 1280 × 720. Select Presenter → Backlog. Confirm four findings, keyboard focus and visible main actions. Check for clipping and browser errors.
2. Review J-01. Confirm the note appears twice. Edit it, check the preview, then run checks. Expect privacy 0/3 and ordinary use 9/9. Inspect expected and observed values.
3. Show patched version. Confirm one staff note and two $48 totals. Run checks again. Expect 12/12. Open View patch.
4. Edit again and confirm old scores disappear. Restart and skip directly to After. Run again to verify the automatic comparison.
5. Restart. On Storefront, post a regular review and a trusted greeting script. Check for a browser alert and its inline copy. Choose Presenter → Show fixed version, Presenter → Reuse last review and Post review. Confirm only text appears. Restart for the talk.

## SQLi exercise

The offline walkthrough opened Track My Order, confirmed Maya’s $48 order, then tested a single quote. It showed a simulated error with zero records. Presenter → Replay exposure displayed three fictional orders. Presenter → Show fixed version returned zero records for that preset. Presenter → Check my order restored just Maya’s shipment. A different account’s number returned no results. The preset is a scripted illustration. There is no SQL engine, live account or evidence of production exploitation. This is separate from the J-01 tests.

## Storefront

The simulated DOM walkthrough covered changing colors, adding two Navy totes for $48, adding a Clay tote for $72 total, removing it and resetting. Dialog opening and closing used test substitutes. Check photography, the bag dialog and the browser alert visually during rehearsal.
