---
name: readme-maintenance
description: Create or maintain an application's README when its user-visible behavior, setup, build, stack, or architectural decisions change.
---

# Maintain the application README

Check the README when a slice changes something a reader needs to know. Update affected sections in that slice, within the assigned write scope. If the root README is shared, send the exact change to the coordinator for the assigned owner. Before handoff, check that the README describes the delivered revision.

- When replacing a starter README for a visual app, use the Shamu README header as a layout reference. Center the icon, application title, one-line description, and a short badge row. Use an existing app icon or generate one that matches the interface if the project lacks its own.
- Put a current screenshot from the running app near the top. Use sample data and descriptive alt text. Commit the image under a repository-relative path. Add a mobile view when it shows a meaningful layout difference. Review the rendered README before handoff. For a CLI or library, use a short working example.
- List the main features and relevant limits in a few bullets. Derive them from the working application and approved scope. Keep proposed features in their issue or roadmap.
- Make the first run easy to copy. Include prerequisites, install and launch commands, and any required configuration using sample values. Include build and verification commands when applicable. Check the manifest, lockfile, scripts, and CI. Name the directory if commands run from a subproject.
- Summarize the stack and decisions that help contributors orient themselves. Link to the architecture, decision records, and license using repository-relative paths. Keep detailed rationale and contribution steps in their existing documents.
- Add a small row of relevant badges. Link CI to the repository's actual workflow and coverage to a configured report. Verify the license against the tracked file. Omit badges that have no real source or do not render for the intended audience.
- Review the changed text against code and commands. Run the repository's link check when available. Inspect screenshots at their displayed size and replace ones that show stale behavior.

For an initial README or a larger redesign, see [LocalSend](https://github.com/localsend/localsend#readme) for screenshots and separated download and build instructions, [Excalidraw](https://github.com/excalidraw/excalidraw#readme) for a feature list and quick start tailored to its readers, and [Immich](https://github.com/immich-app/immich#readme) for linking out to detailed docs. [GitHub's README guide](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) explains relative links. [GitHub's status badge guide](https://docs.github.com/en/actions/how-tos/monitor-workflows/add-a-status-badge) explains workflow and branch selection.
