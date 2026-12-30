---
name: hold-on
description: Use when the user has lost track of progress, questions the current direction, or wants to pause for a status check.
disable-model-invocation: true
---

# Hold On

Stop working so the user can catch up. Keep this turn read-only. Write no code and dispatch no new tasks. Identify any background work still running and leave it alone unless asked to stop it.

1. Review the conversation, plan, and Git history for the original goal and the scope the user most recently confirmed. Check actual changes against reported progress. Distinguish canceled requirements from deferred ones and open questions.
2. Report in plain language, using the user's language.
   - **Goal** — One sentence.
   - **Work so far** — Pair each change with its reason. Group small steps into at most seven lines.
   - **Status** — Separate verified work, work written but unverified, and remaining tasks. For OpenSpec projects, run `openspec list` and name completed changes awaiting archival.
   - **Possible drift** — Flag work outside the goal, work you cannot justify, and work the user never requested. Say if there is none.
   - **If reconsidering the direction** — Check whether each reason for rejecting an alternative still holds. Identify reusable work, work that only serves old requirements, and tasks still following the old plan. Label unknowns and propose the smallest useful check. Wait for the user's decision before running it.
   - **Decisions** — Give a recommendation for each choice the user needs to make. Say if none remain.
3. Stop and wait for the user to continue, adjust course, or roll back.

Avoid defending past choices. Admit when you cannot explain why you did something.
