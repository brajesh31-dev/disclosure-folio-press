# Disclosure Folio Press

![Original six-leaf cover](site/art/cover.svg)

An original fictional editorial paper archive and real native disclosure laboratory. See the [published site](https://brajesh31-dev.github.io/disclosure-folio-press/) after verified hosted deployment. Native details and summary elements demonstrate independent and globally exclusive openings, category filtering, open-order receipts and reversible history.

## Contents

- [The six leaves](#the-six-leaves)
- [Native interaction](#native-interaction)
- [Mode scope and order](#mode-scope-and-order)
- [Transactions](#transactions)
- [Run and verify](#run-and-verify)
- [Accessibility, privacy and provenance](#accessibility-privacy-and-provenance)

## The six leaves

The site is a fictional portfolio of six original material and layout studies. Four canonical documents provide home, illustrated folios, the interactive bench and method notes. The fifth HTML document is a custom not-found response excluded from the sitemap. The charcoal-violet and saffron identity, local SVG plates and typographic hierarchy are original illustrations. No commercial book, printing workflow or service is represented.

| Category | Leaves |
|---|---|
| Material | Threshold (0), Plate (1), Contour (2) |
| Layout | Fold (3), Margin (4), Index (5) |

Initially Threshold alone is open, in independent mode, with all categories visible. A global register displays all six leaf shapes, whether visible in the filtered list or not. Each shape changes its actual polygon geometry and fill with open state. A numerical and ordered name receipt gives equivalent information.

## Native interaction

Each section is an actual HTML details element containing a summary and explanatory body. Activation is left to the user agent: no click handler cancels native summary behavior. Native toggle events reconcile actual DOM open flags with the ordered model. Space and Enter work as browser-native summary activation. Native toggle events may be coalesced; reconciliation reads all actual open flags in the same snapshot, retains previous surviving order, and adds newly observed openings in stable catalogue order. Sequential user actions therefore record most recently opened surviving leaf; multiple openings observed together use deterministic catalogue order. Programmatic changes emit native events too, but when DOM agrees with model they create no extra history.

Independent mode has no details name; multiple or zero leaves can open. Exclusive mode applies the same native name to all six details elements, so native opening automatically closes the previously open member. The mode transition explicitly retains only the last entry of the ordered set before installing the common name. The model ensures at most one open leaf in exclusive mode. Undo restores previously applied mode and order.

The global register SVG uses x10+97(i mod3), y21+93 floor(i/3). A closed leaf is a rectangular polygon with muted violet fill; an opened leaf is a lifted parallelogram with saffron fill. This is an abstract visual metaphor for the browser's actual open flags, not physical folding simulation.

## Mode scope and order

Filter All, Material or Layout affects visibility only. A hidden open leaf remains open. Close visible excludes only the visible category from the ordered open set. Open visible in independent mode preserves existing open order, then adds missing members of the visible scope in catalogue order. In exclusive mode the button explicitly changes its label to Open first visible, opens the first catalogue member in scope, and closes any prior open leaf, even if hidden.

Example: open Threshold, then Plate, then Margin. Switch to exclusive; Margin remains. Filter Material; Margin is hidden and stays open. Open first visible replaces it with Threshold. Undo restores Margin while preserving the Material filter. Close visible does nothing because no visible leaf is open. Filter All, then activate Contour; the native shared name closes Margin and opens Contour.

The model accepts only independent/exclusive mode and a dense array of unique integer IDs 0–5. An exclusive array has at most one ID. It rejects sparse arrays and malformed values. No private or real data is processed.

## Transactions

```mermaid
flowchart TD
  Initial[Initial independent Threshold]
  Initial --> Act[Native toggle, mode or scoped action]
  Act --> Reconcile[Reconcile actual open flags or calculated state]
  Reconcile -->|Changed| Record[Store previous mode and order]
  Reconcile -->|Same| Show[Render register]
  Record --> Show
  Show --> Filter[Filter visibility only]
  Filter --> Act
  Show --> Undo[Restore preceding state keeping filter]
  Show --> Reset[Initial mode order filter and empty history]
```

Undo and Reset are explicitly labeled. History is in memory only. Filter changes and no-op actions do not create history. Programmatic open/name synchronization does not store redundant history. Repeated observed native snapshots already matching model are ignored. Reset clears history and restores all categories visible.

## Run and verify

Current Node is required for model tests. The static website has no runtime dependencies. Serve site/ from an HTTP static server so browser modules load. Use the actual homepage link to enter the lab.

```sh
npm test
```

The model oracle enumerates all 1,957 ordered subsets/permutations of six IDs, every admissible state under independent or exclusive mode, every legal native open-mask observation, both mode changes, and each filter's open/close commands. A separate list-based oracle checks 125,297 native observed transitions plus mode, scope and malformed inputs. The fixture includes a sparse-array rejection.

The pinned hosted Pages workflow runs Node tests and a browser fixture using pinned Playwright and an existing Chromium binary. Eight journeys cross four viewport widths and both motion settings. Native Space, Enter, touch, open property, native shared name, actual body visibility, exact polygon points/fill, global versus visible/hidden receipts, most-recent mode transition, no-op history, Undo, Reset, all canonical pages, custom404, strict page overflow, request locality and page errors are tested. Hosted results require actual execution; they are not assumed. CodeQL covers JS/TS and Actions with documented full JS extraction.

## Accessibility, privacy and provenance

Native details/summary needs no custom ARIA role or scripted keyboard takeover. Visible summaries identify leaves, native marker expresses the open state, and textual receipts provide exact global and filtered information. Native selects are explicitly labelled; focus outlines and textual transaction status are maintained. Hidden category details use the hidden attribute without changing open state. No automatic motion or sound. The website has no storage, tracking, private records, uploads, orders, authentication or application request transmission. Static hosting may retain standard request logs.

Primary references: [WHATWG HTML details and summary](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element) for native open/name semantics and [W3C WAI disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) for familiar activation semantics. [Framer Halden official listing](https://www.framer.com/marketplace/templates/halden/) supplied only broad editorial hierarchy inspiration. No example code, artwork, template assets, text or layout copied. No affiliation.

[Model](docs/MODEL.md) · [Design](docs/DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)

## Actual hosted verification — 30 December 2026 IST

- [Live disclosure bench](https://brajesh31-dev.github.io/disclosure-folio-press/bench.html), original runtime checkpoint [1e3bbd3](https://github.com/brajesh31-dev/disclosure-folio-press/commit/1e3bbd3a2782c775633797e0ff2457ee06a67e5b). The exact initial source tree contained 33 files.
- [Pages workflow](https://github.com/brajesh31-dev/disclosure-folio-press/actions/runs/52597192763) passed verify and deploy; logs show two Node tests and successful browser command. The exact browser source loops four widths (320/390/768/1280) and two motion preferences, exiting on any failed assertion. All eight configurations therefore completed.
- Independent verification of the actual published model enumerated 1,957 ordered subsets, 1,964 admissible independent/exclusive states, 125,297 native observations and 15,712 mode/bulk operations (141,009 checks total); it used an independent rank-sorting and set-based oracle. Malformed/sparse state checks were also exercised.
- The direct deployed browser confirmed initial Threshold opens with polygon points 10 87 46 26 95 26 59 87 and fill #d6a24c. Native keyboard Space/Enter opened Plate and Margin; exclusive mode kept Margin with all six native names set to folio. Material filter preserved hidden Margin (0 visible / 1 hidden). Open first visible selected Threshold, Undo restored hidden Margin without changing filter, Close visible was a no-op with history unchanged, and Reset restored independent/all/Threshold with empty history.
- [CodeQL](https://github.com/brajesh31-dev/disclosure-folio-press/actions/runs/52597192779) passed both language jobs, extracted all four runtime/test JS paths and both workflow files, reported 4/4 JavaScript and 2/2 Actions files, and uploaded results. CodeQL, Dependabot, Malware and Secret scanning lists showed zero open alerts at inspection. Only main existed, with 0 open PRs and issues; 16 relevant topics and Discussions enabled. This point-in-time verification is not security certification.
- No npm, package, license, commercial affiliation or release claim is made by this source/Pages deployment.
