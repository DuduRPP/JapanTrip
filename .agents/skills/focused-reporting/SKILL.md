---
name: focused-reporting
description: Limit context reads and keep routine repository development updates, handoffs, and review reports concise while preserving evidence and decisions.
---

# Focused reporting

- Briefs include the goal, write scope, constraints, checkable finish condition, and links to current decisions and evidence. Include any required handoff fields. Link existing specs and logs instead of pasting them.
- Read the applicable stage instructions, then search for relevant files and read matching sections with enough context to verify assumptions. Expand reads when needed to establish behavior or review impact.
- Capture verbose output locally and record the command's exit status before filtering. Read a bounded summary or the relevant error with surrounding lines. Expand the excerpt when needed and keep the original available as evidence.
- For short updates, use the local fallback below. For repeated or longer routine reports, read the local [Caveman](../caveman/SKILL.md) style guidance once per session when it will save repeated output. For a review with several straightforward findings, use local [Caveman Review](../caveman-review/SKILL.md) after completing the review. Apply the style to the current report only.
- Local fallback when the skills are unavailable: state the outcome, exact checks and results, and any blocker. For each finding, give the file and line, severity, problem, impact, evidence, and an actionable fix. Use as many sentences as the finding needs.
- Keep verification commands, exit statuses, relevant output and errors, paths, commit IDs, and evidence links exact. Report failed, skipped, or inconclusive checks explicitly. Use full prose for design rationale, tradeoffs, approval requests and records, and complex or security-sensitive findings. Preserve review scope, verdict, uncertainty, and evidence.
- Use [unslop](../unslop/SKILL.md) for the final pass on published prose. Follow the [PStack guide](https://github.com/cursor/plugins/tree/main/pstack/docs/guide) approach of specifying a checkable outcome up front and reporting the evidence from the actual run.
