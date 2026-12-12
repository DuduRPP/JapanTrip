---
name: grill-requirements
description: Start a new feature from a plain-language build request or run a requirements interview. Develop the domain model and turn settled scope into a spec, issues, and a design handoff as requested.
---

# Grill requirements

## Interview and model the domain

- Read the brief, relevant code, glossary, and decision records before asking questions. The workflow below adapts Pocock's [grilling](references/pocock/grilling.md). Read the [domain modeling guide](references/pocock/domain-modeling.md) when terms or decisions need to be reconciled or recorded. Follow the project's documentation conventions.

### Plan the interview

- Map what you need to learn about the app, the feature, and its interactions using the [coverage guide and worked interview](references/coverage.md). Distinguish facts verified in the project, decisions confirmed by the user, delegated choices, and open or explicitly deferred questions. Track this in the current interview so a resumed session can pick up the next decision.
- For a new app, broad feature, or change with an unclear audience or UI direction, plan for roughly five to seven substantive rounds before confirmation. Adapt to what you learn. A well-specified change can close sooner when the evidence covers the relevant branches. Continue beyond that range when decisions remain.
- After **each submitted round**, follow the consequences of the user's answers. Add newly exposed decisions, retire branches that no longer apply, and revise recommendations. If an answer conflicts with an earlier choice, reopen that specific decision in the next relevant card. A discussion or tentative suggestion leaves it open.
- For user-facing screens, discover [visual references and preferences](../../../docs/frontend-workflow.md#visual-references) during the interview. Establish the feel of the interaction as well as its behavior. Name the decision the designer can make from the answer.

### Ask through the question tool

- In every round, call the native question tool when exposed. Use `request_user_input` when available or `request_user_input_async` when that is the supported tool. Ask one question when its answer determines the next question. Group up to three when each can be answered independently using facts and decisions already settled. End the turn after an asynchronous call and wait for the user's submitted answers before asking dependent questions.
- Give each choice question two or three concrete options. Put your recommendation first, explain what it buys and costs, and present aesthetic recommendations as preferences the user can override. Use the card's custom-answer field when offered. If the card has no way to enter a custom answer, include **Describe my preference** as a choice and follow up for their wording. For a genuinely open decision, use the tool's free-text support if available.
- Record the user's actual answers and any conditions. Leave skipped or dismissed questions open. If the tool is unavailable or the card fails to open, follow the [Orca interview recovery steps](../../../docs/orca.md#run-the-requirements-interview). If the user requested cards, pause for a supported session or an explicit choice to continue in chat. For a chat fallback, offer the same options and accept custom answers.

### Record confirmed decisions

- Capture confirmed glossary terms as they settle. Use the domain-modeling guide’s criteria to decide which architecture decisions warrant a record. Use the upstream formats to update canonical files within the assigned write scope. Keep proposed shared changes in the feature draft while ownership is pending. During grilling from the main checkout, keep the exact edits in the feature's draft and pass them to the designer to apply in the feature worktree. Include proposed edits in a draft-only response unless the user asked to save them.

## Close the interview and hand off

- Use the project's feature spec format or Shamu's `templates/feature-spec.md` from the Git root. Record the goal, scope, confirmed decisions, and observable acceptance criteria with stable IDs. Use the settled domain terms and reference the relevant glossary and ADRs. Keep deferred behavior and open material decisions visible.
- Use one issue per independently deliverable [slice](../../../docs/workflow.md#define-delivery-slices). For larger work, apply the context and drafting steps in [Pocock's to-tickets guide](references/pocock/to-tickets.md). Draft numbered, independently verifiable slices that deliver a complete outcome through the relevant layers. Keep acceptance criteria traceable to the spec and list only dependencies that gate a slice. Use the guide's expand–contract sequence when a wide refactor needs multiple safe steps.
- Before opening the confirmation card, walk through the main flow from the user's point of view, a plausible alternative, and a relevant failure or recovery case using the recorded decisions. For UI work include the agreed experience and source references. Keep asking while a material branch is open. Close it with evidence, an answer, or an explicit decision to delegate or defer. Confirm the resulting scope, examples, delegated choices, and deferrals together. Follow the scope of the request under the repository instructions. For interview or draft work, return the requested artifact. For a full feature request, resolve any material scope, slicing, or dependency decisions together. Record which user replies settle the requirements revision and proceed once the scope is confirmed.
- Follow `docs/workflow.md` to reuse or publish issues in the verified project repository and dispatch the appropriate worker in a dedicated Orca worktree using the documentation scope. Carry the requirements revision, module and dependency context, and confirmed domain edits. Include the agreed UI direction, reference paths, and what each image should inform when applicable. After the launch receipt, report the issue and session and return to the user.

The round structure draws on Jason Ku's [grill-with-ui interview method](https://github.com/jasonku09/grill-with-ui/blob/main/SKILL.md#interview-method-frontier-per-round).

## Bundled upstream guides

Matt Pocock's skills v1.3.2. [Pinned source](https://github.com/mattpocock/skills/tree/d1478fcb140db0b93c0c8df17bcfd311844749d0/skills) · [License](references/pocock/LICENSE)
