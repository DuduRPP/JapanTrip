# Feature workflow

A request to design or build a feature starts this workflow under the [repository instructions](../AGENTS.md). Use one main coordinating session per project and keep it available for requirements and coordination. Each delivery slice has a design session that coordinates its implementation and review.

Inspect the checkout first. Find matching work in the project’s GitHub repository when reachable. Use existing issues, approvals, sessions, branches, and pull requests to resume at the first incomplete stage. If lookup is unavailable, start requirements locally. Verify the GitHub repository from the configured remotes before publishing.

Follow [feature progress](progress.md) from issue creation through merge. For local work, keep the artifacts, approvals, and status in the feature worktree and use the same interactive gate for implementation. An unqualified design request follows the same workflow and pauses at interactive approval. Resume from any existing draft and request approval once both documents and the requirements are settled. An explicit draft-only request stops at the artifact. For explicit design-only work, end after design review.

## Reuse feature context

- Keep the requirements in the issue or local spec, design in the approved documents, and current status in one [progress record](progress.md#record-milestones). Link to immutable revisions across stages. Include a short excerpt when the next agent cannot read a source.
- Give each worker its task, pinned artifact links and revisions, base and head as applicable, approval record, [starting folder](orca.md#choose-the-workers-starting-folder), allowed paths, and verification commands. Include dependencies or decisions only when they affect the task. Keep the chat transcript and full logs out of the brief.
- Ask for a compact receipt with commit, criteria covered, failing and passing check results, and remaining blockers. Request only needed fields from CLI calls. Inspect a focused log or diff for diagnosis. Continue on completion events and look up live state when resuming, verifying a receipt, or recovering a missing result.
- Keep one implementation worker per delivery slice at a time and use a fresh worker for independent review. Handle routine checks and writing in the responsible session.

When tuning the workflow, compare runs of similar scope. Record the stage, model and effort, input including cached input, output, and dispatch count when the host exposes them. Check whether the change preserves verification and review quality.

## When to ask the user

Use the workflow's interactive checkpoints, including requirements confirmation and approval of the architecture and test specification. Pause for any decision the user explicitly reserved, a material change to settled requirements or approved design, or a blocker only the user can resolve after safe recovery attempts. Otherwise choose a reversible option within scope, record consequential choices in the appropriate progress update, and keep going. A required host permission uses the host's permission mechanism.

Use the [Orca question tool](orca.md#ask-for-human-input) when human input is needed. A worker that cannot open a card sends the decision and options to the user-facing coordinator. Continue independent work while the affected step is paused.

## 1. Settle requirements and dispatch design

Use [`$grill-requirements`](../.agents/skills/grill-requirements/SKILL.md) and the [feature spec](../templates/feature-spec.md). Inspect existing behavior and run successive question cards. After each round, explore what the answers change for the app, its users, and the cases the feature must handle. Confirm material decisions and ticket boundaries together. Record the settled revision and actual user decisions.

Run independent requirements research in parallel where the questions and sources allow it. Give each researcher a bounded question and read scope. The main coordinator reconciles findings and brings material decisions to the user before settling requirements or dispatching design.

### Define delivery slices

Before design dispatch, split the settled request wherever a deliverable has its own acceptance criteria and can be verified and merged on its own once its prerequisites are in the integration base. Use one issue, branch, worktree, and PR per delivery slice. If changes need to land together to preserve correct behavior, keep them in one issue, worktree, and PR. Commit verifiable implementation steps within that branch and reuse its issue and PR for those steps.

For each slice, record the integration base, owner, allowed paths, shared interfaces, acceptance criteria, and real prerequisites. The integration base is the branch that receives the PR, usually `main`. Start each slice from the verified integration base and target it with the PR. When a prerequisite is still in flight, plan against the agreed interface and refresh from the integration base after it lands.

### Publish the issues

1. Use the [feature issue template](../.github/ISSUE_TEMPLATE/feature.md) and the settled requirements. Publish or reuse one issue per delivery slice. Link any existing approval record and published domain documents. Include essential content from local files in the issue or handoff.
2. Check that issues are enabled in the verified repository. Reuse matching issues and publish missing blockers first. Map draft numbers to the resulting URLs. Use native GitHub parent and dependency links when applicable. Verify the content and relationships before dispatch.
3. On an ambiguous result, check the returned issue URL or look for the same feature and requirements revision before retrying. Resume from verified issues and complete any missing agreed relationships.

With GitHub CLI, use `gh issue create --repo OWNER/REPO --title TITLE --body-file PATH`. Add parent and dependency flags when applicable. Read the resulting issue back before dispatch.

[GitHub CLI issue creation](https://cli.github.com/manual/gh_issue_create) · [Issue dependencies](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies)

### Start the slice worktrees

For detailed work or a slice that requires a Paper prototype, use the [Orca launch steps](orca.md#launch-design-in-a-worktree) to give a fresh designer its own worktree, the settled requirements, and relevant domain decisions. Record the worktree, branch, session, and expected areas of change in the issue’s Handoff section. Record the handoff milestone. The feature session owns progress updates after handoff. Report verified delivery and return to the user.

Before dispatch, the main coordinator checks active issues, PRs, and worktrees for overlapping writes and shared dependencies. Record each slice's write scope in its Handoff. Cover shared files, interfaces, schemas, architecture docs, and the root README. Only the main coordinator grants ownership of shared edits. A designer can propose a scope expansion and waits for confirmed ownership before making those edits. Sequence overlapping writes or assign the shared change to a single prerequisite owner. Dispatch independent slices in parallel once their planning scopes and ownership are clear.

## Choose the documentation scope

Read the project summaries in [architecture](architecture.md) and [testing](testing.md) before planning. Create detailed plans only for a substantial new feature or a material change to core business logic, shared contracts, or system boundaries. Routine fixes that restore existing behavior, small changes, and UI-only adjustments use a brief in the issue or local handoff with the expected outcome, affected paths, and verification. Proceed from that brief without a separate architecture and test approval. A new screen or material redesign must complete the [Paper design approval](frontend-workflow.md#prototype-in-paper) even when it uses a scoped brief. Run relevant regression, browser, and CI checks and keep independent review. Honor explicit approval requirements and reassess if the work grows into a material change.

For detailed work, save `architecture.md` and `test-spec.md` in `docs/features/<slice-slug>/`. The coordinator gives only the assigned design, implementation, and review agents the exact paths and revisions. Workers read their own slice folder and the shared summaries. Keep other slice folders outside worker read and edit scope, including broad search and indexing. If another slice's decision is needed, ask the coordinator for the relevant excerpt. This is a workflow boundary in a shared Git repository.

Update the summaries when a durable project-wide decision or verification practice changes. Reuse existing summaries, keep them concise, and record the current rule, boundary, or test entry point. The coordinator assigns ownership for shared edits.

## 2. Approve both design documents

This section applies to the detailed documentation path. For routine work, use the scoped brief and continue to implementation.

Use [`$design-and-test`](../.agents/skills/design-and-test/SKILL.md) in the feature session to prepare the [architecture](../templates/architecture.md) and the [test specification](../templates/test-spec.md). Include the relevant shared architecture changes and project checks. Make both versions readable from Orca mobile and record the pending decision in the issue progress before calling the [interactive approval gate](orca.md#request-interactive-approval).

Run design and test planning concurrently across independent slices. Within a slice, test planning can start from settled acceptance criteria while architecture is drafted. Sequence any test decisions that depend on unresolved design. The design session reconciles both documents before requesting approval.

One selection can approve both named revisions. Record the human's actual answer, question or session reference, and the issues, requirements, and document revisions it covers. Revisions requested by the user must receive a new interactive review. Reuse earlier approvals if they still cover the slice's exact requirements, architecture, and test specification, including an older combined plan that covers both documents. Keep unanswered requests and out-of-scope revisions pending approval.

When approval arrives, continue in the same feature session. Verify the exact approved revisions and resolve routine readiness issues, then dispatch implementation. Update issue progress and continue to independent review and the ready PR. Stop only at an explicit scope limit, a genuine blocker, or a required human decision.

### Check readiness before implementation

Check readiness for each slice, using the issue and linked records or the local equivalents.

- The current requirements have recorded human confirmation.
- For detailed work, the architecture and test specification have recorded interactive approval for their current versions. For routine work, the brief and verification scope are recorded. For a new screen or material redesign, the Paper design revision and interactive approval are recorded.
- Every prerequisite has landed. The slice is up to date with the verified integration base and its design and tests still apply. Shared edits have a confirmed owner.

Resolve routine readiness problems before escalating. If Git reports that an untracked file would be overwritten, inspect the file and the verified prerequisite commit. Integrate and verify the prerequisite in a clean, isolated worktree or replaceable checkout while keeping the original working files intact. If the file contains work the feature needs, preserve and account for that work before switching the active checkout. Continue after rechecking the approved documents against the new base. Request input only if safe recovery is unavailable or the choice materially affects the approved scope.

Keep the slice paused while a check is pending. Record the reason and what must happen next. When a decision or changed base affects the approved behavior or design, return the affected documents for review.

## 3. Delegate test-first implementation

For routine work the coordinator dispatches implementation directly from the scoped brief once any required Paper approval is recorded. For detailed work the feature session dispatches implementation in the ready slice's worktree. Pass the approval record, exact documents, dependencies, assigned paths, and commands to verify. The worker verifies readiness and uses [`$test-first`](../.agents/skills/test-first/SKILL.md). It should implement the smallest behavior at a time, commit its changes, and return failing-before and passing-after evidence. Record each verified milestone with its commit, evidence, and next step. Independent ready slices can implement in parallel. Recheck readiness for each dependent slice after its prerequisites land.

Use the [CI guide](ci.md) for project checks. For UI work, pass the approved visual direction, the affected package, and the relevant [frontend passes and skill paths](frontend-workflow.md) to the implementer. Verify the findings, browser results, and useful screenshots from the current build.

Check the [README maintenance skill](../.agents/skills/readme-maintenance/SKILL.md) when a verified slice changes what users can do or how they run the project. Update affected README content with the slice when it owns the file. If ownership is shared, send the proposed edits to the owner and include the verified README update before final review.

## 4. Review and hand off

In the full GitHub workflow, open or reuse one draft PR per delivery slice from its branch to the integration base so CI runs in the verified repository. Use `Closes #N` for the issue whose scope the PR delivers. Link the approved documents when required and record verification results and pending checks in the [PR template](../.github/pull_request_template.md).

The feature session delegates independent review to a fresh [review worker](../.agents/skills/review-feature/SKILL.md) with the exact base and head, approved documents, and evidence. Send blocking findings to the implementer. Run affected checks again and review the new head. A focused follow-up can reuse exact evidence for unchanged paths and decisions. Expand review when a fix affects shared behavior or the prior evidence no longer applies.

Review independent PRs in parallel. Track approval, CI, and review status for each PR against its own records and current head. Keep a PR in draft while required evidence or a blocking fix is pending.

### Hand off for maintainer review

The feature coordinator finishes the GitHub handoff before reporting completion. Check the root README against the delivered application, update stale template content within the assigned scope, and include the README changes in review.

1. Re-read the PR and verify that required checks passed and independent review cleared all blocking findings for its current head. If the head changes, verify the new head before continuing.
2. Update the PR with the delivered behavior, linked issues and approvals, verification, and independent review results. Distinguish verified results from missing evidence. For UI changes, reuse one or two verified screenshots with sample data if the reviewed revision preserves the captured behavior. Recapture affected views if it changed. Pick states that help the maintainer evaluate the change and caption each with what it shows. Attach them to the existing PR with GitHub's attachment support. Read back the PR and verify that each image uses an accessible GitHub attachment or repository URL. Remove relative placeholders and duplicates. A recent GitHub CLI supports `gh pr edit --attach`. If attachments are unavailable, link existing repository-scoped evidence when available and report any missing screenshots.
3. Mark the PR ready for review using the GitHub connector or `gh pr ready` and verify the transition. Update the linked issues and their progress with the PR link, the criteria verified, the tested commit, and the next action for the maintainer. Leave issues open until the merge delivers their scope. Sync the linked Project to its review status when accessible. Record a pending Project sync in issue progress if access is unavailable and proceed with the handoff.
4. Return the ready PR link and any actual limitations. Leave review and merge to the maintainer. When a merge is later verified, record it in issue progress and sync completed work.

For local work, use the same pinned review and fix loop. Record the reviewed commit and local verification in the worktree. Complete the local feature after its checks and review pass.

[GitHub PR attachments](https://cli.github.com/manual/gh_pr_edit) · [Mark a PR ready](https://cli.github.com/manual/gh_pr_ready)

## Resume work

“Continue issue #12” resumes from its Handoff and latest progress update. Check the requirements, approvals, dependencies, worktree and session, PR, and checked commit to find the next action. The feature session owns continuation after a worker reports. Inspect existing receipts when an action’s outcome is uncertain.
