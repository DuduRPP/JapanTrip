# Frontend feature workflow

For new or materially changed screens and user flows, follow this workflow. The optional [frontend pack](install-frontend-skills.md) supplies additional skills. For a small UI fix, use the passes that address the change and verify the affected behavior. Honor requests to limit the skills or the scope. Work with no UI impact follows the standard feature workflow.

Resolve bundled skills from the affected package's `.agents/skills/` or its ancestors up to the Git root. For Impeccable and UI/UX Pro Max use the [user-scope installs](install-frontend-skills.md#user-scope-skills) on the worker's host. Resolve their scripts and resources relative to the installed skill directory. The design session can read those paths from the worktree root. Pass the relevant paths in the [implementation brief](orca.md#choose-the-workers-starting-folder). The worker reads each skill when its pass begins. For a slice spanning packages, apply the frontend passes to the affected UI.

## Visual references

For UI work, the interviewer and designer use this step even when the optional skills are absent. Look in the affected package's `inspirations/` and the repository-root `inspirations/`, including their subfolders and any paths the user named. A flat app needs one lookup. Open relevant image files with an image viewer. Filenames alone cannot tell you which pattern matters.

During grilling, use what you saw to ask about the experience. For example, if a reference has compact rows, ask whether the user wants that scanning density, its quiet typography, or both. Ask what to avoid when examples disagree, and which reference should guide the affected screen. If there are no images or you cannot view one, ask about the desired feel using concrete alternatives and the existing UI. The user can delegate the choice.

In the feature spec, record each selected repo-relative path, the trait the user wants, and where it applies. Keep unconfirmed observations distinct from confirmed preferences. In the design worktree, open the available originals, translate those traits into original layout and interaction choices, and carry them into design approval. When a local image did not travel with the worktree, use the confirmed description and identify what you could not inspect. Reference images are design inputs. Use screenshots of the implemented app as delivery evidence.

### Collect and inspect references

For a new screen or material redesign, inspect the user-provided collections, then search [Inspo MCP](frontend-tools.md#inspo) for comparable products, audiences, or interactions. Check actual screenshots and use public web sources when Inspo coverage is thin. Prefer examples relevant to the task over visual trends. Use the nearest applicable `inspirations/` folder and keep these conventions.

| Folder | Contents |
| --- | --- |
| `references/` | User-supplied references from real sites and apps |
| `vibes/` | Mood boards, typography, imagery, and style references |
| `ai-references/` | Real references the agent found via Inspo or the web. Also read existing `references-ai/` folders. |

Inventory all applicable folders and open the supplied images and selected discoveries before proposing the design system. Save useful agent-sourced screenshots in `ai-references/` and keep their source page, screenshot URL, and the trait worth studying in a short index. Keep third-party screenshots local unless the project can redistribute them. Pass source URLs and selected observations in the handoff so a worktree can recover any image absent from its checkout. Use reference traits to develop an original composition, visual identity, and interaction design.

## Shared UI/UX design guide

When UI work uses reference images or establishes UI/UX conventions, create or update the application's shared design guide. Use the project's existing guide, such as `DESIGN.md`, or start `docs/design-system.md` from the [UI/UX template](../templates/design-system.md). This applies with or without the frontend pack. For an app in a monorepo, use its existing documentation location and link the guide from the app's README or package instructions.

Read the guide before designing each UI feature. Record approved, reusable choices with exact values and links to the tokens or components that implement them. Explain how each selected reference informed those choices. Keep screen-specific decisions in the feature architecture. If the feature needs to change a shared convention, include the proposed guide changes in the existing design approval and update the shared guide within the coordinator's assigned scope. Keep it aligned with the implementation when approved changes ship.

## Before design approval

Finish inspecting references before running the design steps below. For a new screen or redesign, run both design passes when available and produce a proposed shared design system or a focused extension of the existing one. Reconcile the reference traits with existing tokens and user decisions. Record typography, semantic colors, spacing, responsive layout, components, and interaction states in the shared guide or a proposed update.

1. **UI/UX Pro Max** (`ui-ux-pro-max`). Inspect the existing tokens, components, and adjacent flows. Use the bundled search with `--design-system` when the feature needs a new visual foundation. With an established system, reuse it and run a focused `--domain` query for the changed interaction. Validate the suggestions against the product and keep the chosen tokens and patterns in the project's existing source of truth or the feature plan.
2. **Frontend Design** (`frontend-design`). Use the agreed reference traits and those choices to write a short visual direction for the actual task and content. Decide the hierarchy, composition, type, and narrow-screen behavior within the product's identity. Record the direction in the architecture and map relevant states and interactions to browser scenarios in the test specification. Present them through the existing [design approval](orca.md#request-interactive-approval).

Plan automated browser checks for critical workflows or regressions that depend on browser behavior, such as keyboard interaction, navigation, or persistence. Prefer Playwright when the project can run it and reuse any equivalent browser suite already in place. Use stable user-facing locators and deterministic fixtures. Run the browser suite in existing frontend CI when practical. Keep focused unit and integration tests for other behavior. [Playwright best practices](https://playwright.dev/docs/best-practices)

## Component defaults

For compatible new web frontends, use Tailwind CSS for styling, shadcn/ui for accessible primitives, and the [Magic UI registry](frontend-tools.md#shadcn-and-magic-ui) for selected components that serve the design. Reuse the app's existing stack and components where possible. Include any migration in the agreed scope. Consult Tailwind documentation through the configured MCP and use shadcn MCP to inspect registry components, dependencies, and variants before adding them. Use the dedicated Magic UI MCP for Magic UI discovery when available. Keep motion purposeful and verify a reduced-motion path.

## Prototype in Paper

For a new screen or material redesign, finish reference analysis and the design system proposal, then build the proposed UI in the project’s Paper file through [Paper MCP](frontend-tools.md#paper). Verify the target file, use slice-named artboards, and show the primary view at representative wide and narrow sizes plus the interaction states that change the design. Read back and visually inspect the artboards. Record their identifiers or review link with the design guide revision and the key differences from existing UI.

Present the Paper design in the existing design approval where detailed plans apply. If the slice uses a scoped brief, request interactive approval of the Paper design and brief together. Implementation starts after this approval. If the worker cannot access Paper or the intended file, pause before coding and ask the coordinator to obtain access. Small adjustments to an existing design follow the scoped brief.

## After design approval

For Paper-scoped work, open the approved artboards or their recorded review evidence before coding and use them as the visual reference. Build the approved behavior [test-first](../.agents/skills/test-first/SKILL.md). Once there is a working preview, the implementation worker applies these passes to the changed flow.

3. **Impeccable** (`impeccable`). Use its `polish` playbook to critique the rendered flow with realistic content. Review hierarchy, spacing, state feedback, and consistency with the approved direction. Fix the most consequential in-scope findings in the same pass.
4. **Web Design Guidelines** (`web-design-guidelines`). Audit the changed UI against the bundled Vercel rules and fix relevant findings. Check semantics, labels, visible focus, keyboard use, and responsive behavior. Confirm findings that depend on rendering in the browser.
5. **Webapp Testing** (`webapp-testing`). Run the approved scenarios against the current worktree build. Use the project's browser runner or the skill's Playwright approach, with Orca or the coding agent's browser as a fallback. Exercise the critical flow and relevant states at representative narrow and wide sizes. Fix failures, rerun affected checks, and capture one or two representative screenshots with sample data from the verified build.

Use one preview where practical and reuse browser observations across passes. For slices that form one user flow, verify each slice as it lands and do the full rendered pass when the flow is usable. If a skill or helper is unavailable, use the closest project or host equivalent and record the fallback and any evidence gap.

## Optional skills

Choose additional pack skills for concrete needs at the stage where they help. Use `pick-ui-library` for a dependency choice, `mobile-native` for touch and PWA behavior, `review-animations` for motion, or `break-ui` for a requested stress test. Use Vercel React or PStack TypeScript guidance for relevant code concerns. Respect skills that require explicit invocation.

## Review and handoff

- In the existing design and implementation records, link the direction and record what each applicable pass contributed, which findings were fixed, and the browser results with the tested revision and screenshot paths. A short handoff is enough for the next worker to verify the result.
- The independent reviewer compares the changed UI with the approved plan and checks evidence for the applicable passes. Send blocking defects or missing planned checks back to the implementer. Rerun the affected passes and checks after fixes.
- Reuse verified screenshots in the [PR handoff](workflow.md#hand-off-for-maintainer-review) and [README](../.agents/skills/readme-maintenance/SKILL.md) where useful.
