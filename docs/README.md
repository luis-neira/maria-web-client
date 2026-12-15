# Maria — Design handoff for Codex

This archive is designed to be extracted into the frontend repository root. Review existing files before copying; do not overwrite a current specification or AGENTS.md without reconciling changes.

| File                                           | Role                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------------------------ |
| `docs/specifications/application-flow.md`      | Approved behavior, all 165 user stories, implementation and testing boundaries |
| `docs/specifications/design-system.md`         | Consolidated visual system and Mantine constraints                             |
| `docs/design/prototypes/application-flow.html` | Offline interactive reference for all eight screen types                       |
| `docs/design/prototypes/application-flow.mmd`  | Mermaid navigation and session diagram                                         |

Open the HTML directly in a browser. No install, server, dependencies or network access is needed. The font stack uses Instrument Serif and Inter if locally available, otherwise browser fallbacks; font files are not bundled. The content, prayer placement, layout and microcopy beyond approved copy are illustrative. The prototype uses invented fixture question identifiers, not repository records. It does not implement export, real data fetching, failure/retry or authoritative educational content. It uses simple in-memory navigation and a native confirmation dialog as a demonstration, not a production routing implementation. Only theme preference may persist. Do not enter private information or treat sample questions as a complete examination.

## Try the prototype

1. Lay state → Married → Continue → Begin Reflection. Explore both examinations, mark questions and review reflections. Return and revise; conclude and return home.
2. Lay state → Single. Verify the distinct specific examination.
3. Clerical state → Priest. Verify the single-examination bypass and absence of switching controls.
4. Try an empty summary, inline teaching, abandoning with marked questions, light/dark themes and mobile viewport sizes.

## Suggested Codex prompt

Read `docs/specifications/application-flow.md` and `docs/specifications/design-system.md`. Inspect `docs/design/prototypes/application-flow.html` and `docs/design/prototypes/application-flow.mmd` as visual and navigation references. Read the repository's AGENTS.md, glossary, ADRs, architecture, content model and test conventions. Report conflicts, missing capabilities, dependencies, privacy implications and unresolved decisions, and propose an independently implementable feature sequence. Do not implement anything yet. The application flow is the governing behavioral contract; the design system governs styling. Prototypes are illustrative, not production code or theological authority. Do not implement deferred features or invent content or database identifiers. Do not copy the prototype's plain CSS into a parallel production token system.

## Optional AGENTS.md addition

```md
## Product and design specifications

- Application behavior: `docs/specifications/application-flow.md`
- Visual system: `docs/specifications/design-system.md`
- Interactive and navigation references: `docs/design/prototypes/`

Before implementing a feature, read its applicable specifications and inspect existing prior art. The specifications govern behavior and styling; prototypes communicate intent and do not supersede approved specifications. Flag conflicts and unresolved decisions before implementation. Use the existing React and Mantine architecture. Do not invent theological content or implement deferred scope.
```

## Handoff status

The application flow has been approved. Detailed individual screen design, exact prayers and narrative copy, and export details Q70–Q76 remain deferred. The actual repository and live database were not inspected. This package is a reconstruction and consolidation of the design interview, not a direct export of ChatGPT's interactive UI. The application flow retains all 165 user stories; explanatory implementation/testing sections are consolidated for agent use.

## Prototype verification

JavaScript syntax and a Chromium smoke test passed: married and single routes, universal-only bypass, marking/unmarking, summary and return, inline expansion, abandonment cancellation and confirmation, explicit reset, theme toggles, and home horizontal-overflow checks at the six target viewport widths. The test loaded the HTML into a browser document because this environment blocked direct file and local HTTP navigation. Actual browser Back/Forward, reload, direct-file opening, and comprehensive accessibility/layout verification are not validated here. Production routing and privacy behavior require their own tests.
