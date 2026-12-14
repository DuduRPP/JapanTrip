---
name: review-feature
description: Independently review a Shamu feature diff against approved requirements, architecture, tests, and project standards. Report blocking findings to the implementation agent through the feature coordinator.
---

# Review a feature

Work from fresh context. Use the pinned base and head, the originating issue or local spec, both approved documents when required or the scoped brief for routine work, project guidance, and verification results. For the first review, inspect the diff against the merge base. For a fix, start with the pinned prior reviewed head, verified evidence, open findings, and delta. Widen the review if the delta changes other behavior or invalidates prior evidence. Attest the exact current head in either case. Keep the review read-only and flag missing evidence.

Use the Spec and Standards checks in [Pocock’s code-review skill](references/pocock/code-review.md). Apply both in this independent worker. The feature coordinator supplies the comparison and issue, and receives the review result.

- Trace each acceptance criterion and relevant architecture decision to the behavior and tests. Check scope, compatibility, error paths, concurrency, and shared contracts where the diff changes them.
- Follow a diagrammed acceptance path through the actual files, symbols, and tests at the reviewed head. Report material differences in ownership, contracts, or failure behavior. If only a proposed path or symbol name moved, include the implemented location in the review so the maintainer can find it.
- Look for tests coupled to internals or mocks, missing meaningful cases, unsupported verification claims, and regressions. Compare test evidence to the exact head.
- Check that modules own coherent behavior and tests live at the public boundary that owns each scenario. Flag concrete costs of tangled responsibilities, duplicated coverage, and abstractions that hide simple logic. Check relevant security and performance risks.

For UI work, compare the changed screens with the approved direction, including the chosen reference traits and shared UI/UX conventions. Verify that approved changes to shared conventions are reflected in the guide and code. Check the browser evidence against the reviewed head. When the pack was used, check the [frontend handoff](../../../docs/frontend-workflow.md#review-and-handoff) and focus follow-up on gaps and changed behavior.

If the feature required a Paper prototype, compare the implemented screen and relevant states against the approved artboards and design guide.

Report each blocking finding with the file and line, the affected requirement or constraint, and what can go wrong. Report the reviewed head, the evidence checked, and any remaining gaps. Use the [writing skill](../unslop/SKILL.md) while preserving the evidence.

Send the findings back to the feature coordinator with the Orca worker receipt. The coordinator routes corrections to the implementer and requests a fresh review for the new head.

Apply the [Thermo-Nuclear code quality rubric](../thermo-nuclear-code-quality-review/SKILL.md) to changed code alongside the existing correctness and test review. Keep the review read-only. Report concrete regressions and actionable simplifications within the slice.

[Pinned review guide](https://github.com/mattpocock/skills/blob/d1478fcb140db0b93c0c8df17bcfd311844749d0/skills/engineering/code-review/SKILL.md) · [License](references/pocock/LICENSE)
