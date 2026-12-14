# Design with Mermaid

Lead with the question a reviewer needs to answer. For example, “Which module owns the draft when the save fails?” Draw the shortest path through the planned code that answers it. Add a second view only when it explains another decision, such as timing or retries.

| Review question | Mermaid view |
| --- | --- |
| Who owns the behavior and where does data cross a boundary? | `flowchart` with component or data labels |
| In what order do calls, replies and failures occur? | `sequenceDiagram` with named participants and an `alt` branch |
| Which events allow a domain object to change state? | `stateDiagram-v2` with event labels |
| Which records or domain types own each relationship? | `erDiagram` or `classDiagram` with cardinality or public contracts |

## Make the diagram usable in review

- Inspect the touched packages first. Label the important nodes or participants with real or proposed components, modules, or functions. Label edges with a call, payload, event, or outcome. Trace one acceptance criterion through this code and identify the test that will verify it.
- Place a compact code map beneath the diagram. Map the named owners to repo-relative paths and symbols, mark existing and proposed code, and say what each owns. Link files that already exist. Mark external actors and services as external. Show shared boundaries only when the feature crosses them.
- Use a few semantic colors in flowcharts. In the [worked template](../../../../templates/architecture.md), blue means UI, violet means application logic, and green means storage. Match fill, stroke, and text colors for contrast. Pair color with role labels, shapes, or line styles so the figure still reads in grayscale. For other Mermaid views, use their native grouping and branch syntax.
- Prefer short labels and a vertical flow when a wide graph would be hard to read on a phone. Preview the Mermaid on the review surface or in a local renderer. Check clipping, contrast, and whether the main and alternate paths can be followed. A doc-only change without a technical design can explain why a diagram adds nothing.

[GitHub Mermaid support](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) · [Mermaid flowchart styling](https://mermaid.js.org/syntax/flowchart.html#classes)
