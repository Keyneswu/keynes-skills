# Reviewer tasks

Send only the current task and its inputs. Keep this file, the example below, and the parent conversation out of the first-round context.

## First round

> Solve the attached brief independently. Question the framing if necessary. Read only the supplied evidence. Skip prior discussions and do not delegate.
>
> Restate the goal in one sentence. Recommend a solution and give your strongest evidence. Describe a materially different alternative and when you would prefer it. If none is viable, identify the constraint that rules it out.
>
> Which assumption could overturn your recommendation? Give the cheapest way to test it. Cite what you inspected and separate facts, inferences, and unknowns.

## Cross-review

> For each anonymous candidate, check hard constraints first. Then rate each criterion using the supplied scale and cite supporting evidence. Mark unknowns and explain what is missing. Do not guess authors or vote.
>
> Give the strongest counterexample to your initial recommendation and the strongest advantage of another option. Which disagreement could change your decision? What evidence would resolve it?

## Discussion

> Restate the strongest opposing argument on the disputed point. Cite evidence for or against it. Did your judgment change? Identify the decisive fact if it did. Otherwise propose a distinguishing experiment or identify the trade-off only the user can settle.

## Fictional example — Group reminders

**Lead only.** The user favors a bot because a shared calendar might bother people who already submitted.

**First-round brief.** A group submits work weekly. Remind only those who have yet to submit one day before the deadline. People who submitted must receive no reminder. A spreadsheet tracks members and submissions. Its refresh interval is unknown. How would you meet this goal?

**Set before dispatch, reveal at review.** Messaging someone who already submitted violates a hard constraint. Rate setup effort, maintenance, and failure visibility. For setup, 1 requires custom development and 5 needs only configuration. For maintenance, 1 requires recurring manual work and 5 needs none. For visibility, 1 fails silently and 5 alerts automatically with a traceable cause.

**Dispute worth testing.** A bot and a calendar might both rely on stale data. Check whether the latest status is available at send time. Have one of two test accounts submit just before delivery. If it still gets a reminder, address freshness before comparing channels.
