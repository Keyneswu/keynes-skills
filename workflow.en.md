# How I get one thing done with AI

In one sentence: **a strong model does the thinking, fast and cheap models do the building, and a model from a different company does the checking.**

I recently changed my tech stack. The most useful question I asked was simple. Does the requirement that ruled out an existing tool still apply?

Here is the whole process on a made-up example: **people in my study group keep forgetting to hand in their part, so I want a reminder tool.**

## 1. Think it through

When the idea is still vague, I go straight to [brainstorming](https://github.com/obra/superpowers/tree/main/skills/brainstorming). The AI asks me one question at a time and offers a few options, and I pick.

If I don't understand the options, I just say so:

```text
What's the actual difference between B and C? I don't get it. Give me an example.
```

After a while I use [in-your-own-words](skills/explore/in-your-own-words/SKILL.md). The AI says back what I want and what problem I'm solving, so I can see **whether we're on the same page**.

If it doesn't match, I haven't thought it through yet. If the problem is that I don't know the professional way to say it, I use [reframe](skills/explore/reframe/SKILL.md). It teaches me the words people in that field use, then rewrites my request with them.

> "People keep forgetting to hand it in" → "One day before the deadline, remind only the people who haven't submitted"

Some things can't be settled by talking. You have to see them. That's when I use [prototype](skills/explore/prototype/SKILL.md) to make a quick sample, look at it, decide, and throw it away. For this site's homepage, I had the AI make a few different versions first and chose from those.

## 2. Look into it

When I need to know how a feature works in the version I use, I ask AI to check the docs with [Context7](tools/context7.en.md) first.

When I asked several agents to vote, I kept getting the same winner. I still couldn't tell where each option fell short. Now I use [dispatching-parallel-agents](https://github.com/obra/superpowers/tree/main/skills/dispatching-parallel-agents) from Superpowers to split up the research.

I give each agent a question it can answer independently. I ask for scores and a discussion in the prompt. For the reminder tool, I'd try this.

```text
Compare a shared calendar with a reminder bot. Have one agent check
who gets notified, another check setup effort, and a third check upkeep.
Each agent should score both options on its own criterion from 1 to 5.
Higher is better. Give evidence for each score. Mark unknowns as unknown.
Then share the findings and discuss disagreements. Can either option
remind only people who haven't submitted? That's a requirement.
Don't pick a winner by vote.
```

But by asking about a calendar and a bot, I’ve already narrowed the options. What if the submission form itself can send reminders?

I’m trying [second-look](skills/explore/second-look/SKILL.md) for this. I call it manually. Each agent works out a solution independently. My proposal enters the comparison only after the first round is in.

```text
Use second-look to rethink this. Our group submits work every week.
One day before the deadline, remind only people who haven’t submitted.
Keep my preferred solution out of the first round. Which assumption should we test first?
```

## 3. What do I need to build?

I’m trying [stand-on-shoulders](skills/explore/stand-on-shoulders/SKILL.md) before starting a feature. Call it manually and it picks a depth based on the question. Say quick for a shortlist or deep to check how much of the strongest candidates you can actually use.

```text
Use stand-on-shoulders to research group reminder tools.
We only want to remind people who haven’t submitted. How far can existing tools get us?
```

Both modes can run up to 8 subagents at once. Research can take several batches, which adds to quota usage.

Suppose I wanted each group to pick its own reminder time. The tool I found only supports one schedule, so I planned to write my own. Then everyone agreed on a reminder the day before the deadline. Do I still need to build a scheduler?

I ask the AI to revisit the option we ruled out, using **what we need today**.

```text
Which requirement ruled this out? Do we still need it for the first version?
Try the existing tool with two test accounts. One has submitted, one hasn't.
What works out of the box? What needs a setting changed? What needs code?
Keep test results separate from guesses.
```

If both accounts get a reminder, the next question is whether the tool can send to a list. If it can, all I might need to write is a small script that picks the recipients.

## 4. Write it down

Once the plan is settled, I write it up as a spec with [OpenSpec](skills/dev/openspec-workflow/SKILL.md) before any building starts. Whoever builds it and whoever checks it both work from the same spec.

**Before starting, set a few rules**: which language and framework, roughly how the code is divided, how to run and test it. If you don't say, the AI does whatever is easiest right now. It starts with a quick JavaScript script, and by the time the project has grown, switching to TypeScript is painful.

If you don't know how to choose, have it explain first:

```text
Before you start, tell me: which language and framework do you plan to use,
how will the code be divided, and why?
What are the other options? Will I regret this if the project grows?
```

Put what you decide in the project's `AGENTS.md`, so every AI after this follows it.

A few lines are enough. Only fix the things that are hard to change later. There is no code yet, so detailed rules are mostly guesses, and the AI will cling to the wrong ones. Fill in the rest after the first feature is done, using [agents-md](https://github.com/getsentry/skills/tree/main/skills/agents-md) to base it on the real code. Read it yourself when you do, so messy code doesn't get written down as a rule.

## 5. Build it

For small changes I let one AI finish the job. When parts can proceed independently, I use orchestration in [Orca](tools/orca.en.md). The lead agent hands off some of the work to other AIs called subagents.

```text
Tell me what can run in parallel and what has to wait. If splitting the work
costs more than it saves, do it yourself. Use orchestration to assign
independent tasks to Gemini Helium (high). Put the pieces together,
test the whole flow, then ask Claude Opus to review.
```

## 6. Check it

The model that reviews is **not from the same company** as the one that wrote the code, and it only looks, never edits. Problems go back to be fixed, then it checks again.

Even when every test passes, a review can still find problems. Sometimes the test itself is wrong and takes the wrong result as the right answer. **Passing tests doesn't mean it's right.**

At the end I always try it myself. Clicking “Send now” only tells me the tool can send a message. I wait for a scheduled reminder and check both accounts to see who got it and who didn't.

**When there's a bug, don't let the AI jump straight to fixing it.** Use [diagnosing-bugs](skills/dev/diagnosing-bugs/SKILL.md): first find a reliable way to reproduce it, then guess at the cause. If the same approach has failed twice, switch to [principle-attack-the-premise](skills/dev/principle-attack-the-premise/SKILL.md) and check whether the starting assumption was wrong.

**Working doesn't mean well made.** If you only check that the features work, it's easy to miss messy code, such as every file piled into one folder. So besides trying the features, look at how the files are organised. The best times to look:

- Right after the first feature is done. There isn't much yet, so it's easy to change.
- Before adding a big feature.
- When you can't find things yourself.

**Once everything checks out, archive the spec.** Archiving merges it into the main spec, which describes the system as it is now. That's where the AI learns about the project next time.

This step is very easy to forget, and the AI won't remind you. After several changes in a row, it's easy to have archived none of them, which leaves the main spec empty. So it's best to add this to the project's `AGENTS.md`:

```text
After an OpenSpec change is done and verified, remind me to archive it.
Before proposing a new change, run openspec list to check for finished changes that were never archived.
```

## When are subagents worth it?

**What would another AI save me from waiting for, or what might it catch that I’d miss?** If I can’t answer either question, I stick with one agent.

Suppose someone gets a reminder after they’ve already submitted. Should I split up the investigation?

- **The cause is unclear.** I ask one agent to trace a single case from submission to delivery. If the recipient list was already stale, changing both filtering and delivery at once could make things worse.
- **I can separate the problems.** One log shows a stale list. Another shows a message sent twice. I can ask two agents to reproduce one issue each and bring back the steps and evidence.
- **I’m worried we’ve all made the same assumption.** I give another agent the requirements and logs without sharing our theory. I’m willing to wait longer for a second explanation.

Repeating the background, waiting for replies, resolving conflicting edits, and testing everything together all cost time and quota. If two agents would edit the same code, or one needs an interface the other hasn’t designed yet, I start with one.

**I pick the skill by the result I need.** Usually one is enough.

| What I want to know | Skill | What I get back |
|---|---|---|
| How do others handle reminders? | [stand-on-shoulders](skills/explore/stand-on-shoulders/SKILL.md) | Existing tools, ideas to borrow, and what’s left to build |
| Did I settle on a bot too early? | [second-look](skills/explore/second-look/SKILL.md) | Agents solve the problem before seeing my proposal, then compare assumptions |
| Can we investigate stale lists and duplicate sends separately? | [dispatching-parallel-agents](https://github.com/obra/superpowers/tree/main/skills/dispatching-parallel-agents) | One agent per independent issue. The lead checks for conflicts and integrates fixes |
| Did we cover every deadline and time zone? | [swarm](skills/dev/swarm/SKILL.md) | One report with results and gaps. It can also compare attempts at the same task under a rule chosen upfront |
| Can we try several settings screens and keep one? | [arena](skills/dev/arena/SKILL.md) | One version chosen against shared criteria, improved with ideas from the others |
| Can anyone still trigger a mistaken reminder? | [interrogate](skills/dev/interrogate/SKILL.md) | Reproducible failures backed by actual runs |
| How do I assign work to different models in Orca? | [orchestration](tools/orca.en.md) | The lead delegates across sessions, tracks progress, and collects results |

Finally, I ask the lead to **test the whole flow again**. Even if the list and delivery checks both passed, what happens when someone submits a minute before the reminder goes out? I want to know whether they actually get that message.

## Before letting the AI work alone

Sometimes I let the AI keep going while I sleep. Before I let go, I use [sleep-time](skills/dev/sleep-time/SKILL.md). It asks all its questions at once: where to stop, what not to touch, what to do if the quota runs out.

It commits after every finished step, so there's always a way back if things go off track. When I wake up, it tells me what got done, where it got stuck, and what's waiting for my decision.

## Check in without interrupting

When a task takes a while, I often want to know what the agent is doing without interrupting it. I open a second chat, usually with Claude Opus 5.6 on low reasoning effort, and ask it to read the working agent’s conversation.

```text
Read the other chat about the reminder tool. Just look. Don’t edit code
or message the other agent.
What’s it working on now? What has it verified?
Does this step still serve the last set of requirements I confirmed?
If it’s drifting, show me the message or code change that makes you think so.
Tell me what you can’t see.
```

Suppose we agreed that every group gets a reminder one day in advance, but the other agent is still working on separate schedules for each group. I can ask a follow-up here first. Did it just mention the idea, or has it started writing the code?

Only if I confirm it’s off track do I go back to the original chat. “For the first version, everyone gets the same one-day reminder. Set group schedules aside and check whether anyone who already submitted still gets a reminder.” Otherwise, I let it keep working.

## Stop every so often

AI works fast, and I easily lose track. Then I use [hold-on](skills/dev/hold-on/SKILL.md) to make it stop and explain what it did, why each thing was needed, and where we are now.

When I'm tempted to start over, I ask it this first.

```text
Don't change anything yet. Compare the original goal with what we need
for the first version now. What code can we reuse? What only exists for
requirements we dropped? Who's still working on the old plan?
```

If I change direction, I wrap up the old tasks, save a version I can roll back to, and update the spec. For questions that can wait, I write down what would make me revisit them.

## The models I use now

My setup as of December 2026. Models change quickly, so the roles matter more than the names.

| Role | Model | Why |
|---|---|---|
| Lead, discussion | GPT-6.3 Astra | Strong, good at thinking and splitting up work |
| Joins the discussion | Claude Opus 5.6 (high) | A view from another company |
| Writing code | Gemini Helium (high) | Fast and efficient |
| Checking progress in a second chat | Claude Opus 5.6 (low) | Checks the work against my requirements without interrupting the working agent |
| Review | Claude Opus 5.6 | Not from the same company as the one writing the code |

This uses a lot of quota. It suits work that's big enough, when you have quota to spare. For small things, one AI is fine.
