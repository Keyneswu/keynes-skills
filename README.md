# keynes-skills

English | [中文](README.zh.md)

What bothers me most when I use AI is feeling that my questions are wrong, or not professional enough. Without the expertise, I can't write a good prompt, and I can't tell whether the AI's answer is right. Sometimes the AI goes down a wrong path and just keeps going.

These are the skills I found to deal with that. **Most were written by other people**, and every one is credited.

To see how I put them together, read [How I get one thing done with AI](workflow.en.md).

[Install with an agent](#install)

## The four I recommend most

| Name | Why |
|---|---|
| [WeChat Input](tools/wechat-input.en.md) (top pick) | Just say what you need to the AI. It's very accurate, even when you mix Chinese and English |
| [Orca](tools/orca.en.md) (top pick) | Use coding agents from several companies in one window, and let a strong model lead the others |
| [i-have-adhd](https://github.com/ayghri/i-have-adhd) | Makes the AI lead with the point, so you don't dig for the answer in a wall of text |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | Write down what you want as a spec before the AI starts. Whoever builds and whoever checks follow the same one |

## Skills in this repo

All of these are **on trial**: they feel right to me, but I haven't used them enough yet.

### Explore: when you can't say what you want yet

| Skill | When to use it | What it does |
|---|---|---|
| [in-your-own-words](skills/explore/in-your-own-words/SKILL.md) | You've talked for a while and want to know the AI is on the same page | The AI says it back in its own words: what you want and what problem you're solving |
| [reframe](skills/explore/reframe/SKILL.md) | You know what you want to make but not what it's called | Teaches you 8–12 professional terms with verified links, then rewrites your description with them |
| [sharpen](skills/explore/sharpen/SKILL.md) | You wrote a prompt but it doesn't feel professional | Adds what a professional would consider and you didn't mention, then rewrites the prompt. It only edits the prompt and doesn't do the task |
| [grilling](skills/explore/grilling/SKILL.md) | You have a plan and want to find what you missed | Questions you round after round, with a suggested answer each time, until no decision is left out |
| [stand-on-shoulders](skills/explore/stand-on-shoulders/SKILL.md) (my own) | You’re about to build a feature and want to see how others solved it | Compares projects, papers and tools to suggest what to use, extend, learn from or build yourself |
| [second-look](skills/explore/second-look/SKILL.md) (my own) | You already favor a solution and worry the AI is following your lead | Agents tackle the problem without seeing your proposal, then compare it with their own and explain where they disagree |
| [prototype](skills/explore/prototype/SKILL.md) | Talking won't settle it and you want to see it first | Makes a throwaway sample: a few different layouts for an interface, or a clickable page for logic |

### Learn: understand it so you can do it

| Skill | When to use it | What it does |
|---|---|---|
| [learn-by-task](skills/learn/learn-by-task/SKILL.md) (my own) | You have a specific task but don't understand the code or ideas behind it. Not for learning a topic in general | Explains only what the task needs. Easy things get a direct answer, hard things go step by step. No quizzes by default |

### Build: when you worry the AI will go wrong

| Skill | When to use it | What it does |
|---|---|---|
| [openspec-workflow](skills/dev/openspec-workflow/SKILL.md) (my own) | You're adding a feature and want to agree on the result first | Uses [OpenSpec](https://github.com/Fission-AI/OpenSpec) to write the spec before the code. Tells you which step you're on and what to check |
| [diagnosing-bugs](skills/dev/diagnosing-bugs/SKILL.md) | There's a bug and you don't want the AI changing things at random | Finds a reliable way to reproduce the bug, lists possible causes, tests them one by one, and only then fixes it |
| [principle-attack-the-premise](skills/dev/principle-attack-the-premise/SKILL.md) | The same approach has failed twice | Writes down the shared assumption and tests it before deciding how to fix things |
| [arena](skills/dev/arena/SKILL.md) | You don't want to be led by the first solution | Several AIs each make a version. One becomes the base and takes in the best parts of the others |
| [interrogate](skills/dev/interrogate/SKILL.md) | The code or plan is done but you're not sure it's right | Several AIs look for faults, and only the ones backed by evidence stay |
| [hold-on](skills/dev/hold-on/SKILL.md) (my own) | You've lost track or you're tempted to start over | Pauses to explain progress and why. If you're changing direction, checks which requirements changed and what you can reuse |
| [sleep-time](skills/dev/sleep-time/SKILL.md) (my own) | You're going to sleep and want the AI to continue | Asks all its questions at once, works up to the agreed point, then leaves a report |
| [swarm](skills/dev/swarm/SKILL.md) | There's a lot of work and it can be split | Several AIs work in parallel, then everything is combined into one report |

arena, interrogate, swarm, stand-on-shoulders and second-look can start several AIs at once and use noticeably more quota, so they aren't worth it for small things. And several AIs agreeing doesn't make an answer right. Look at the evidence.

## Install

Copy this into an agent with access to local files, such as Claude Code or Codex. Only bundled skills are included. Other recommended tools and plugins are separate.

```text
Install skills from https://github.com/Keyneswu/keynes-skills for the current agent across my projects.
Use only directories in the skills array in .claude-plugin/plugin.json. Keep all files and manual-only settings.
Check existing installations first. Skip name conflicts and skills whose manual-only settings you cannot preserve. Explain why and never overwrite.
Do not run repo scripts or invoke skills. Verify against the list and report what was installed or skipped, whether I need to restart, and how to invoke reframe.
```

Once installed, invoke `reframe` as your agent suggests. Try “I want a tool that remembers what I’ve asked AI so I don’t have to explain it again.”

## Other skills I use a lot

Install these from their authors:

| Skill | What I use it for |
|---|---|
| [superpowers](https://github.com/obra/superpowers) | Best installed as a whole plugin. I use its brainstorming the most: when I first start on a problem, it works out what I want. It also has skills for planning, testing, debugging and code review |
| [dispatching-parallel-agents](https://github.com/obra/superpowers/tree/main/skills/dispatching-parallel-agents) | Part of Superpowers. I give each agent a separate question to investigate, then ask them to discuss where they disagree |
| [i-have-adhd](https://github.com/ayghri/i-have-adhd) | Answers that start with the point |
| [humanizer-zh](https://github.com/op7418/Humanizer-zh) | Makes Chinese text sound less like AI |
| [impeccable](https://github.com/pbakaus/impeccable) | Front-end pages: designing, checking and polishing the interface |
| [agents-md](https://github.com/getsentry/skills/tree/main/skills/agents-md) (Sentry, on trial) | Writes or updates `AGENTS.md` once there is code |
| [improve-codebase-architecture](https://github.com/mattpocock/skills/tree/main/skills/engineering/improve-codebase-architecture) (Matt Pocock, on trial) | When a project has grown and gets harder to change, shows how its modules could be redrawn. Install it with codebase-design, grilling and domain-modeling |

## AI tools I use

| Tool | What it solves |
|---|---|
| [Orca](tools/orca.en.md) | I subscribe to several coding agents, which means many IDEs open at once and chats that are hard to keep track of |
| [WeChat Input](tools/wechat-input.en.md) | Explaining things to AI takes a lot of typing, and I keep mixing Chinese and English |
| [Context7](tools/context7.en.md) | I ask AI to look up the docs for the version my project uses |
| [Grok Bot](tools/grok-bot.en.md) | Small things I have to keep in mind, like waiting for a movie ticket to get cheaper |

## Credits and updates

I wrote stand-on-shoulders, second-look, learn-by-task, openspec-workflow, hold-on and sleep-time. The rest come from two authors, all under the MIT license, with the original license in each folder:

- Lauren Tan (poteto), [pstack](https://github.com/cursor/plugins/tree/main/pstack): in-your-own-words, reframe, sharpen, principle-attack-the-premise, arena, interrogate, swarm.
- Matt Pocock, [skills](https://github.com/mattpocock/skills): grilling, prototype, diagnosing-bugs.

Of these:

- **Changed**: arena, interrogate and swarm. The originals were written for Cursor, and I adapted them for Claude Code.
- **Invocation settings**: all seven pstack skills include a manual-only Codex configuration. Only the three above have edits to their instructions. Matt’s skills are unchanged.

Exact versions and changes are in [sources.json](sources.json). To check for upstream updates:

```bash
python scripts/check-upstream.py
```

It only reports. It doesn't change any files.

## License

My own content in this repo is under [MIT](LICENSE). The skills by others keep their own licenses.
