# Repository instructions

## JapanTrip V2

Start the redesign at [the design exploration](docs/design/exploration/README.md). Open [README.md](README.md) for setup, [architecture](docs/architecture.md) for the source map, and [CONTEXTO.md](CONTEXTO.md) for the V1 route, translation, print, and offline contracts. The canonical content lives in `src/data/`. The immutable V1 comparison is commit `c7b09a062194933e1b82e6eb601c914224c96053`, also saved on `backup/v1`.

Work on a feature branch based on `dev`. The owner reviews the design-system options first, then the screens and navigation. Record each decision with the chosen Paper artboards before implementing screens. The owner merges the reviewed PR to `dev` and promotes stable work to `main`.

The workflow, local skills, issue and PR templates are adapted from [Shamu at 62210c0](https://github.com/DuduRPP/shamu/tree/62210c049f054edeac0bac84f146284c885af855). See the [workflow license](docs/SHAMU-LICENSE).

## Feature requests

- Follow the [documentation scope](docs/workflow.md#choose-the-documentation-scope) before dispatch. Read [architecture](docs/architecture.md) and [testing](docs/testing.md) for shared context. Keep unrelated feature plan folders outside worker scope.

- When asked to design, build, add, or implement a product feature, use the [feature workflow](docs/workflow.md). Resume matching work or start the [requirements interview](.agents/skills/grill-requirements/SKILL.md) from a request such as “Develop Create Task.”
- In the main conversation, coordinate the feature, publish its issues, and dispatch the appropriate worker in a dedicated Orca worktree. Return after Orca confirms delivery so the user can plan more work. Delegate product code changes to an implementation agent. A delegated session follows the role in its brief.
- A full feature request covers its issues, updates to the linked GitHub Project, feature worktree, worker sessions, and a PR marked ready for maintainer review in the verified project repository. Detailed work requires interactive approval of both plans. The human maintainer decides when to merge.
- An unqualified request such as “Design Create Task” starts or resumes the full feature workflow and pauses for interactive design approval when detailed plans are required. Honor explicit limits such as “draft only”, “design only”, or “local only”.

When detailed work receives approval of both current plans, immediately resume readiness checks and dispatch implementation. Treat prior approval as authorization to continue through review and the ready PR without another routine confirmation.

## Frontend skills

Install the frontend pack on request using the [pack install guide](docs/install-frontend-skills.md). For UI work with the pack in scope, run the [frontend workflow](docs/frontend-workflow.md) as part of the feature. Honor requests to limit the skills or scope.

For a new screen or material redesign, use the [reference, design system, and Paper workflow](docs/frontend-workflow.md) before implementation.

## Working agreements

- For code changes, use the local [Deslop skill](.agents/skills/deslop/SKILL.md) during implementation and the [Thermo-Nuclear review skill](.agents/skills/thermo-nuclear-code-quality-review/SKILL.md) during independent review. For a planned frontend JavaScript or TypeScript lint migration, use [Cloudflare's Oxlint migration skill](.agents/skills/migrate-oxlint-config/SKILL.md).

- Preserve existing changes. Keep each worktree within its assigned scope and check active work for shared dependencies or conflicting edits before implementation.
- Make routine, reversible decisions within the settled scope and continue to the next workflow checkpoint. Use the [human input rules](docs/workflow.md#when-to-ask-the-user) for decisions reserved for the user and blockers that require their action.
- Commit verified slices as work progresses. Use [Conventional Commits and feature progress](docs/progress.md) to keep the branch, issues, and linked Project current.
- Prefer small interfaces, clear ownership, and existing patterns. Add abstractions for a concrete need. Use comments for non-obvious reasoning or constraints.
- Read the instructions for your stage and follow links as needed. Reuse [recorded decisions and verification](docs/workflow.md#reuse-feature-context).
- Use [focused reporting](.agents/skills/focused-reporting/SKILL.md) for routine developer and reviewer reports. Keep worker briefs, source reads, and log excerpts focused.
- Use the [writing skill](.agents/skills/unslop/SKILL.md) when editing project artifacts. Reuse it during the session.

## Model routing

Use these defaults for feature work. Apply any model choices the project or user has already specified.

| Stage | Orca agent | Model ID | Effort |
| --- | --- | --- | --- |
| Requirements and coordination | codex | `gpt-6.2-sol` | low |
| Architecture, tests, and approval | codex | `gpt-6.2-sol` | low for contained features, medium otherwise |
| Frontend-only implementation | antigravity | `gemini-4-hydrogen-low` | Set by model ID |
| Other implementation | codex | `gpt-6.2-sol` | low for contained slices, medium otherwise |
| Independent review | codex | `gpt-6.2-sol` | low for contained diffs, medium otherwise |

Use [Orca launch arguments](docs/orca.md#select-an-agent-for-the-stage) for workers. Choose effort by scope, then raise it for a concrete difficulty. Use the requirements profile for the main session.

## Verification

Run the project’s relevant checks. Use the [CI guide](docs/ci.md) to add missing checks to the existing pipeline or establish one. Require successful checks and independent review of the proposed commit before marking a PR ready.

Run `npm ci`, `npm run check`, `npm run lint`, and `npm run build` at the repository root. Use `npm run preview` to inspect the production build. The [testing guide](docs/testing.md) lists the V1 behaviors to verify as each V2 screen lands.
