# Ordered native openings

State {mode,order}: independent allows any dense unique ordered subset of IDs0–5; exclusive allows at most one. Initial independent [0]. Mode change to exclusive retains order.at(-1) if present. Reconciliation retains survivors in prior order and adds newly observed actual native opens in catalogue order. Independent bulk-open appends missing visible IDs; exclusive bulk-open selects first visible ID globally; close excludes visible IDs. Filter view is independent of ordered state and history.

The model rejects null, unknown mode, sparse arrays, duplicates, unknown/noninteger IDs, and exclusive multi-open states. The native toggle event reads actual DOM flags rather than overriding native activation. Programmatic updates render intended open flags and name before future events; identical state creates no history. Coalesced events use one actual snapshot and stable catalogue order for multiple new leaves. SVG coordinates x10+97(i%3), y21+93 floor(i/3).
