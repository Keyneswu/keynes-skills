---
name: openspec-workflow
description: Use when the user asks about OpenSpec, needs help with a spec-driven change, or wants to agree on requirements before coding.
---

# OpenSpec Workflow

Agree on the intended behavior, write it down, then implement it. Explain each step in the user's language.

- Written requirements survive a new chat.
- Misunderstandings cost less to fix before implementation.
- Scenarios describe what should happen under specific conditions, so users can check them without reading code.
- The record preserves what changed and why.

## Decide whether to use a spec

Use one for new features, behavior changes, or work spanning multiple sessions. Handle typos, small bugs, and one-off scripts directly.

## Walk through the four stages

| Stage | Work | What the user should check |
|---|---|---|
| explore (optional) | Discuss a vague idea without writing code | Does the direction fit? |
| propose | Draft the proposal, specs, design, and task list | **Most important review** — Is the scope right? Are scenarios missing? |
| apply | Implement the task list | Try the scenarios in the spec |
| archive | Merge the change into the main specs and archive it | Confirm completion first |

## Remember to archive

The main specs in `openspec/specs/` describe the current system. In this workflow, archiving updates them. Leaving changes unarchived can leave future agents with empty or stale specs.

Run `openspec list` when starting OpenSpec work, after completing all tasks in a change, and before proposing another change. Look for completed changes awaiting archival.

Report their count and names. Recommend archiving them before proceeding. Verify actual behavior even when every task is checked off. Obtain the user's agreement before archiving. Process a backlog one change at a time, earliest completion first, since later changes may revise earlier specs.

If the project's `AGENTS.md` or `CLAUDE.md` lacks an archive rule, suggest adding this reminder so it applies outside this skill too.

```text
After completing and verifying an OpenSpec change, remind me to archive it.
Before proposing a new change, run openspec list to check for completed changes awaiting archival.
```

## Handle changes midstream

If the plan turns out to be wrong, update the spec before continuing implementation. Start a separate change if the goal changes.

## Guide the user

1. Run `openspec --version` and `openspec list` to check installation, project initialization, and work in progress.
2. Ask before installing OpenSpec or running `openspec init`. Explain first that 2.x initialization may install skills in the user directory, affecting every project.
3. State the current stage and next command. Follow the commands actually installed in this project.
   - 1.x — `/opsx:explore`, `/opsx:propose`, `/opsx:apply`, `/opsx:archive`
   - 2.x — `/openspec-explore`, `/openspec-propose`, `/openspec-apply-change`, `/openspec-archive-change`
4. Pause after the proposal. Summarize in plain language what is in scope, what is out, and what remains uncertain. Wait for approval before applying.

Use the bundled OpenSpec skills for each stage's detailed procedure. See the [official documentation](https://openspec.dev/docs) for other workflows.
