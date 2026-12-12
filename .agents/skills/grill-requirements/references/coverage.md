# Requirements coverage

Read the app and prior decisions first. Use these prompts to find the branches that change this feature. Look up existing behavior and ask the user where intent is still open.

| Area | What to establish |
| --- | --- |
| App context | Who uses the app, when and on what device, the job they came to do, what they do today, and what success looks like. |
| Domain and scope | Actors and permissions, glossary terms, what an action means, affected workflows, and where this slice ends. |
| Usual and alternate journeys | Entry points, important state transitions, repeated actions, interrupted work, and what the user observes on return. |
| UI and interaction | The intended feel, primary action, information density, input methods, feedback, and applicable reference images. |
| Data and boundaries | Ownership, persistence, ordering, meaningful extremes, invalid input, competing changes, and dependencies on other components. |
| Failures and constraints | What can go wrong, what survives, how to recover, and constraints that change acceptance, such as accessibility or offline use. |

## Worked interview for a starter task app

These rounds illustrate how answers unlock later questions. Use the actual answers and ask each round through the question card. Each example below describes a branch to explore.

1. **App context.** Who reaches for this list, and in what situation? A personal phone list for quick capture leads to different design choices than a shared planning board.
2. **Domain and lifetime.** If it is personal, what counts as a task? Which information must survive closing the browser? A shared list opens separate questions about authorship and visibility.
3. **UI feel.** After checking the references, offer concrete options. For quick capture, should adding feel quiet and inline, like a notes app, or deliberate, with a dedicated form? Recommend the inline option for speed and explain that it leaves less room for fields. If a reference shows a dense list, ask which parts the user wants to carry over.
4. **Successful interaction.** Given inline entry, walk through adding two tasks in a row. Where does the new row appear, what happens to the draft, and where does keyboard focus go? Ask the next dependent question after the first choice.
5. **Boundaries and access.** What should someone see when they paste a blank or very long title on a phone? Does submitting the same title twice represent two tasks? Carry the chosen outcomes into acceptance examples.
6. **Failure and recovery.** If the user chose durable storage, what happens to the draft and the visible list when saving fails? If they chose temporary storage, explore leaving and returning instead. A newly requested cross-device recovery path reopens the storage decision.

Before confirming, read back the consequential examples in the user's terms. Turn each relevant outcome into an observable acceptance criterion. Record deliberate deferrals and who owns delegated choices. Resume questioning if the walkthrough still depends on a guess.
