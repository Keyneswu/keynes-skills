---
name: second-look
description: Use when the user requests an independent second opinion, suspects the conversation has narrowed the options, or wants to challenge a design before committing.
disable-model-invocation: true
---

# Second Look

Would someone who never saw this conversation solve the problem the same way? Run only on explicit request. Stay read-only and advisory. Reply in the user's language. For a direction check only, report after step 3. Otherwise include cross-review.

## 1. Separate the question from the preferred answer

Privately record any current proposal, its assumptions, and evidence that could overturn it. Set comparison criteria before reading new proposals.

Write one neutral brief for everyone. Include the observable goal, binding constraints, verified facts with sources, and unresolved questions. Preserve material costs. Separate current practice from future requirements.

Remove suggested answers, option lists, examples that imply a solution, vote counts, and sponsor preferences. “We prefer building our own because data must stay on-device” becomes “Data must stay on-device.” Keep an explicit mandate to build in-house if it really is mandatory. Clarify only ambiguities that change the feasible options.

Check the question itself. Asking how to migrate assumes a migration is needed.

## 2. Collect independent proposals

The lead alone dispatches reviewers, three by default. Respect user budgets and model requests. Prefer different models when available. Prioritize isolation over model variety.

- Start each reviewer in a fresh session without inherited history. Use `fork_turns: "none"` where supported. Send only the brief, the [first-round task](references/prompts.md), and necessary read-only evidence.
- Request a recommendation, a genuinely different alternative with a condition for preferring it, and the smallest test of an assumption that could overturn the recommendation.
- Give everyone the whole problem without assigning sides. Allow reframing, a smaller scope, or keeping the status quo.
- Supply facts or narrow source locations instead of earlier decision reports. Record any exposure to prior conclusions. Keep contaminated responses separate from independent ones.
- Save each original response unchanged. Wait for every first-round assignment to return or explicitly fail before sharing any answers. Keep revisions separate.

If isolation is unavailable or fewer than two independent responses remain, report the limitation. Offer a solo premise check and open questions. Never simulate missing participants or claim a group review.

## 3. Compare directions

Only now reintroduce the original proposal, if any. Report differences in this order.

| Finding | Explain |
|---|---|
| Premise challenged | Which assumption conflicts with an independent solution? |
| Compatible alternative | What could reduce work or risk, or improve the original? |
| Similar conclusion | Did reviewers rely on the same evidence or assumption? Agreement alone proves nothing. |

If everyone relies on one unverified assumption, flag it. If useful, ask how to reach the goal without that assumption. Label this follow-up separately. Keep the original responses intact and avoid inventing alternatives.

## 4. Cross-review the options

Normalize proposals, including the original, to the same format. Merge equivalent approaches while preserving distinct evidence and dissent. Shuffle, label A/B/C, and hide authors, models, endorsements, and user preferences. Reviewers may recognize their own work.

Send the options, evidence, and fixed criteria back to each reviewer using the [cross-review task](references/prompts.md). Collect individual assessments before exchanging objections.

- Mark each hard constraint met, violated, or unknown. A violation disqualifies an option. Specify how to check unknowns.
- For three to five distinguishing criteria, define low and high ratings upfront. Score each option from 1 to 5 per criterion, higher is better. Cite evidence or mark unknown. Never vote, sum scores into a ranking, or average away disagreements.
- Discuss only disagreements that could change the decision. Record the strongest opposing evidence and reasons for any revision. Check new options against the same criteria.
- Stop when only experiments or user preferences can resolve the remaining differences. If everyone agrees, highlight the shared assumption most worth testing.

## 5. Report

Lead with a recommendation to keep, change, abandon, or defer the current direction and the key reason. Without an original proposal, give a conditional recommendation. All options may fail.

1. Show the actual neutral brief, independent response count, and isolation limits.
2. Lead the findings with the strongest challenge and any overlooked alternatives.
3. Reveal the original option's label. Show constraints, individual scores, sources, and conflicting rationales.
4. Explain what changed during discussion and what remains contested. Separate evidence from inference.
5. Give one minimal check, an observable threshold, and how each outcome would change the advice.

For a direction check, omit scoring and discussion. Keep the answer proportionate to the decision.
