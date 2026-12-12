# Install the frontend skills

JapanTrip includes the full pack at the project root in `.agents/skills/`. The installed revision is [ded477a2](https://github.com/DuduRPP/shamu/tree/ded477a2a799df9ace5f21c8d7c8cb4442498735).

A request such as “Install frontend skills in `client/`” installs the 10-skill Shamu frontend pack into `client/.agents/skills/`. Run the install in the requested checkout, including the feature worktree when one is specified.

1. Resolve the requested folder relative to the project and check that it exists. If the user omits the folder, use the current frontend package when clear or the project root for a flat app. Ask for the folder only if multiple targets are plausible.
2. Run this from the selected folder with an authenticated GitHub CLI that supports `gh skill`.

```powershell
gh skill install DuduRPP/shamu --all --pin frontend-skills --dir ./.agents/skills
```

3. Verify the 10 skills from the pack with `gh skill list --dir ./.agents/skills` from the same folder. Report the installed ref and project-relative location. Keep existing skills and report any name conflicts.

Codex and Antigravity discover skills from the session's working folder and its parents up to the repo root. For a package install, start the frontend session in that package. Shamu uses [package-scoped launches](orca.md#choose-the-workers-starting-folder) for delegated work. Once installed, a regular request such as “Develop Edit Task” runs the [frontend workflow](frontend-workflow.md) for that UI package. Name specific skills if you want to narrow the work. [Pack contents and sources](https://github.com/DuduRPP/shamu/tree/frontend-skills)

Each installed skill retains its upstream license and notices in its own directory. The [source inventory](https://github.com/DuduRPP/shamu/blob/ded477a2a799df9ace5f21c8d7c8cb4442498735/README.md#included-skills) identifies the original revisions. Shamu's integration files use the [Shamu MIT license](SHAMU-LICENSE).

## User-scope skills

Install [Impeccable](https://github.com/pbakaus/impeccable) and [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill#global-install-available-for-all-projects) at user scope on each machine that runs frontend agents. Follow upstream setup for your agent and confirm both skills appear in a new session. If either skill is missing, share the relevant install link and continue with the available design and browser checks.

If you previously installed the full pack, remove its project copies of these two skills after verifying the user-scope installs.

See [frontend MCP setup](frontend-tools.md) for Inspo, Tailwind documentation, shadcn, and Paper.
