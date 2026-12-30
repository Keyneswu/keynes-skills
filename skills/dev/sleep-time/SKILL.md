---
name: sleep-time
description: Use when the user is about to leave and wants work to continue unattended until an agreed stopping point.
disable-model-invocation: true
---

# Sleep Time

While the user is away, assume they cannot answer questions. Agree on the scope before starting. Use the user's language throughout.

## Before the user leaves

Inspect the project first. Ask all unresolved blocking questions in one message, with a suggested answer for each. Skip anything already settled. Cover at least these points.

- What counts as done, and how will you verify it?
- What must stay untouched?
- If quota runs out, which fallback should you use, or should you stop?

Remind the user to check that the computer will stay awake and that permission prompts will not block unattended work.

Recap the agreement in a few lines. Wait for the user to say go.

## While the user is away

- Work on a separate branch. Commit each completed step once it passes verification so it can be rolled back.
- Record decisions that need the user and move on to independent work. Leave those decisions to the user.
- If the same approach fails twice, stop retrying and check its premise.
- Require prior permission to push, publish, deploy, delete data, spend money, message other people, or take other irreversible actions.
- Stop at the agreed boundary or when all remaining work is blocked. Stay within scope.

## When the user returns

Leave a brief handoff covering what you completed and how you verified it, what remains and why it is blocked, pending decisions with recommendations, the first commit to review, and how to roll back.

Call out failures and unverified work explicitly.
