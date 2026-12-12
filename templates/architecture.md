# Feature architecture

<!-- Link the requirements revision, architecture revision, and matching test specification. -->

## Proposed design

<!-- Replace this worked example with the feature's actual code owners and a review question. Choose a view using the [diagram guide](../.agents/skills/design-and-test/references/diagrams.md). -->

**Example review question.** How does a submitted title reach storage, and who keeps the draft if the write fails?

```mermaid
flowchart TD
    accTitle: Saving a task
    accDescr: TaskForm passes the title to addTask. A failed write returns feedback to the form and preserves its draft.
    Form["UI · TaskForm"] -->|submit title| Add["Application · addTask"]
    Add -->|write task| Store[("Storage · taskStore")]
    Store -->|write result| Add
    Add -->|saved · clear draft| Form
    Add -.->|failed · retain draft| Form
    classDef ui fill:#e0f2fe,stroke:#0369a1,color:#0c2d48
    classDef logic fill:#ede9fe,stroke:#6d28d9,color:#2e1065
    classDef data fill:#dcfce7,stroke:#15803d,color:#143621
    class Form ui
    class Add logic
    class Store data
```

<!-- Illustrative paths below. Link existing files relative to this document. Show proposed files as code until they exist. Reuse a row when several symbols share an owner. -->

| Diagram symbol | Repo path and status | What to inspect |
| --- | --- | --- |
| `TaskForm` | `client/src/tasks/TaskForm.tsx` (existing) | Owns the draft through submission and shows the result. |
| `addTask` | `client/src/tasks/addTask.ts` (proposed) | Returns success only after the write succeeds. |
| `taskStore` | `client/src/tasks/taskStore.ts` (existing) | Reports write failures to the caller. |

- **Example verification.** AC-2 exercises the dashed return path. In the planned form integration test, a failed write leaves the typed title visible and offers a retry.
- **Decisions** <!-- Give short reasons for choices that affect implementation or verification. Link any ADR. -->

## Application-wide impact

- <!-- Name changes to shared contracts, data, infrastructure or compatibility. Link the affected shared architecture. -->

## Implementation order

1. <!-- List verifiable steps with dependencies and a link to the test sequence. -->
