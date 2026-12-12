# Run a feature in Orca

## Select an agent for the stage

Use the [model routing table](../AGENTS.md#model-routing) to set `$stageAgent`, `$stageModel`, and `$stageEffort` for the stage you are about to launch. Pick the main session's model and effort in Orca when starting the feature interview. Set `$stageEffort` to an empty string when the model ID includes the effort, as it does for the Antigravity profiles.

A contained change has clear acceptance criteria, few affected modules, and no shared contract, migration, or concurrency risk. Use the frontend profile for UI-only slices. Raise it to `gemini-4-hydrogen-medium` for complex interactions or async state. Route shared domain rules, APIs, storage, and backend changes to Codex. Increase effort when the evidence reveals a hard problem or verification repeatedly fails for an unresolved reason. For consequential design decisions, use Sol Max or Neon High if the host supports the model and [design approval](#request-interactive-approval). Reuse work and evidence when escalating.

Check available agents with `orca agent installed --json` and use the model ID offered by the agent on the execution host. Antigravity lists its IDs with `agy models`. If Antigravity is unavailable or cannot start in native Chat for a frontend slice, use the Codex implementation profile on a host that supports native Chat. If a listed Codex model is unavailable, use the host's available Codex default and omit the model and effort overrides. In any fallback, check the original launch outcome before starting a replacement. Record the model and effort actually used in the handoff or review evidence. [Orca worker options](https://orca.dev/docs/cli/orchestration)

```powershell
$stageArgs = @('--agent', $stageAgent)
if ($stageModel) {
    $stageArgs += @('--model', $stageModel)
    if ($stageEffort) {
        $stageArgs += @('--effort', $stageEffort)
    }
}
```

## Run the requirements interview

Start the interview in Orca's Codex Chat UI. Use the question tool exposed in that session. If the tool is unavailable or its card fails to open, resume from the unanswered decisions in a Codex Chat UI session that exposes it. In Orca, choose `/plan` for the interview if you need the blocking question tool and it is available there. Return to Build before the GitHub and worktree handoff for a full feature. [Orca Chat UI](https://orca.dev/docs/agents/native-chat)

## Launch design in a worktree

Use the [documentation scope](workflow.md#choose-the-documentation-scope) to choose a design worker for detailed work or a slice that requires a Paper prototype. Send other routine briefs directly to an implementation worker in its own worktree. Give both workers the shared summaries and only their assigned artifact paths.

Load `orca skills get orca-cli` with the executable for this host once per active session and reuse the version-matched guide. For commands that carry message bodies on Windows, use the native `orca.exe` if the wrapper directs you to it. Verify the repo and choose a committed base containing the project and its workflow files. Use the project’s integration branch unless the feature has an agreed prerequisite or base. Include exact decisions in the brief if the feature session cannot read them from the shared records.

Give the brief the verified issue URLs or a settled local spec, requirements revision, dependencies, assigned scope, the main coordinator’s Orca session address, and any feature-local glossary or decision-record updates. Assign [`$design-and-test`](../.agents/skills/design-and-test/SKILL.md). For UI work, include the affected package and any user limits on the [frontend workflow](frontend-workflow.md). For a full feature, tell the designer to request approval in its own chat and coordinate implementation and review after approval. Use a fresh user-facing Chat UI session so the design approval can be answered on the phone.

Set `$featureName`, `$verifiedBaseRef`, `$designBrief`, and `$verifiedIssueUrls` before launch. Use an empty list for local work. Build `$stageArgs` for the design stage.

```powershell
$references = @()
foreach ($issueUrl in $verifiedIssueUrls) {
    $references += @('--reference', $issueUrl)
}
orca worktree create --name $featureName --no-parent --base-branch $verifiedBaseRef @stageArgs --surface chat @references --json
```

Confirm the receipt reports a native Chat in the new checkout before delivering the brief. Set `$workerBrief` to `$designBrief` and use the [Chat handoff steps](#launch-a-worker-in-native-chat) to address the designer by session ID. Confirm delivery, report the branch and session, then return to the user. Resolve an uncertain result with the same operation ID or by inspecting the worktree and session per the CLI guide. Keep handoff pending if Orca is unavailable. Resume the existing chat when retrying work already handed off. [Orca CLI guide](https://github.com/stablyai/orca/blob/main/skill-guides/orca-cli.md#full-handoffs)

## Ask for human input

At a workflow checkpoint or when a decision meets the [human input rules](workflow.md#when-to-ask-the-user), use `request_user_input` or `request_user_input_async` in the user-facing feature chat. Give the decision, the recommended option, and what it changes. After an asynchronous call, yield the turn and wait for the submitted answer. If the tool is unavailable, route the request to the coordinator or resume in a supported chat. Keep the affected step pending and report the tool blocker if neither is possible.

## Request interactive approval

The designer presents the architecture and test specification in the feature chat. Name the requirements revision, give both document links or show their full contents, and identify their exact revision. For remote review, use links addressed by commit SHA on the feature branch or publish the documents in the feature issue and link the exact version.

Call the structured user-input tool available in Orca Chat UI. Use `request_user_input` when offered, or `request_user_input_async` on a host that surfaces its choices. Ask one question with the actions **Approve both**, **Request changes**, and **Keep paused**. Allow detail through the tool’s free-text field or a follow-up structured question. End the turn after an asynchronous request. Orca recognizes the pending question and handles the attention notification on paired hosts with notifications enabled. [Orca Chat UI](https://orca.dev/docs/agents/native-chat) · [Orca notifications](https://orca.dev/docs/notifications)

Only an explicit human approval of the presented pair clears the gate. A displayed card, a default choice, dismissal, timeout, or unrelated reply leaves it pending. If the user requests changes, supersede the old question and open a new one for the revised pair. Apply answers only to the current question and its linked documents. If the session lacks a supported question tool, retain the pending state and direct the user to an Orca Chat UI session with structured questions or to Plan mode when it offers the blocking tool.

## Coordinate implementation and review

After approval and readiness checks, the feature designer launches implementers and independent reviewers in fresh native Orca Chats in the feature worktree. Keep one writer in the worktree at a time. Use the [brief and receipt fields](workflow.md#reuse-feature-context) and give each worker the coordinator's Orca Chat session address.

1. For each ready implementation slice, rebuild `$stageArgs` for the approved profile. Include the [package folder](#choose-the-workers-starting-folder), allowed edits, and verification commands in the brief. Tell the worker to resolve routine decisions within scope and send questions that require human input to the coordinator chat.
2. Record the worker's Chat session ID and handoff receipt, then yield. When evidence arrives in the coordinator chat, verify the exact commit and check results before advancing. In the full GitHub workflow, the coordinator pushes the verified commit, opens or updates the draft PR, and updates [feature progress](progress.md#record-milestones). For local work, record the evidence in the worktree.
3. Start a fresh reviewer with the review profile, read-only scope, pinned diff, and links to the requirements and both approved documents. Require the reviewer to report findings or acceptance against the exact proposed head.
4. Send blocking findings to the implementer's Chat session and verify each fix. Give a fresh reviewer the new head, last verified baseline, open findings, fix diff, and current check results. Expand the review if scope or behavior changed. Record findings, fix commits, reviewed head, and verification in the PR and issue progress, or in the local worktree.

After review clears the current head and required checks pass, complete the [GitHub handoff](workflow.md#hand-off-for-maintainer-review).

### Choose the worker's starting folder

Choose the narrowest existing package or service root that owns the assigned work and checks, such as `client/`. Use the worktree root for design, coordination, flat repositories, and cross-package work.

Orca 1.4.287's `agent launch` help supports selecting the feature worktree. For nested package work, put the repo-relative package path, allowed edit paths, and applicable skill paths in the brief. Verify bundled skills in the feature checkout and user-scope skills on the worker's host. Before editing, have the worker resolve the package under the selected checkout, check that it exists, and verify that `git -C <package> rev-parse --show-toplevel` returns the expected feature worktree. Have the worker read the package and ancestor `AGENTS.md` files and the named skills explicitly. Run package commands from the verified folder, using a per-command working directory or changing into it before running checks. Report the verified folder in the evidence and raise any placement mismatch before editing.

<a id="launch-the-supervised-worker"></a>

### Launch a worker in native Chat

Check `orca --version` and the installed `agent launch --help` and `orchestration worker-start --help`. Orca 1.4.287 supports explicit Chat selection on `agent launch` and `worktree create`. Its `worker-start` follows the agent's saved Chat or CLI preference and exposes only terminal attachment for an existing session. Use direct Chat launch and the evidence handoff below. Use a supported agent on a host eligible for structured Chat, such as native Windows or an eligible paired Orca Server. WSL and SSH sessions use terminal-backed Chat. [Orca Chat UI](https://orca.dev/docs/agents/native-chat) and [Orca orchestration](https://orca.dev/docs/cli/orchestration)

For an implementer or reviewer, set `$worktreeSelector` to the verified feature checkout and build `$stageArgs` for the role.

```powershell
orca agent launch --worktree $worktreeSelector @stageArgs --surface chat --json
```

Check that the launch receipt reports `outcome.kind` as `structured` and provides the Chat session ID. Confirm the session and workspace with `orca agent list --json` if needed. If Orca refuses the launch or opens a terminal, leave the task pending and resolve Chat eligibility before sending the brief. For an uncertain launch, inspect the receipt and workspace before retrying. Use `--retry-launch <operationId>` for the same launch when Orca provides the ID. [Orca CLI reference](https://orca.dev/docs/cli/reference#launch-an-agent-in-an-existing-workspace) and [Orca CLI guide](https://github.com/stablyai/orca/blob/main/skill-guides/orca-cli.md#full-handoffs)

Copy the confirmed worker Chat address as `orca_session_id:<id>` into `$workerChat`. Use the same handoff for design in its newly created worktree. Set `$taskTitle` to the role's title. Save `$workerBrief` to a UTF-8 file and set `$workerBriefPath` to its path. Send it and check the delivery receipt.

```powershell
orca orchestration send --to $workerChat --type handoff --subject $taskTitle --body-file $workerBriefPath --json
```

Give the worker the coordinator's Chat address in the brief. Ask it to send its outcome, worktree and package folder, exact commit or reviewed head, affected paths, check commands and results, and any blockers or findings back to that chat. The designer reports the design revisions and approval state as they become available. For a worker reporting back, `$coordinatorChat` is the address from the brief and `$evidencePath` is the path to the UTF-8 completion report.

```powershell
orca orchestration send --to $coordinatorChat --subject "Evidence for $taskTitle" --body-file $evidencePath --json
```

Verify the send receipt and use the named worker chat for follow-up. These direct launches use Chat addresses and explicit evidence messages. Reserve dispatch IDs and `worker_done` for Orca-managed supervised tasks. [Orca CLI messaging guide](https://github.com/stablyai/orca/blob/main/skill-guides/orca-cli.md#messaging-agents)
