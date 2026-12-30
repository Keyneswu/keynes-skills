# keynes-skills

[English](README.md) | 中文

我用 AI 时最烦的，是觉得自己问的问题不对、不够专业。专业知识不够，就写不出好的 prompt，也判断不了 AI 的答案对不对。AI 有时走在一条错误的路上，还会一直走下去。

这里收的是我找来应对这些问题的 skill，**大多是别人写的**，每个都标了出处。

想看我怎么把它们串起来用，读[我怎么用 AI 做一件事](workflow.md)。

[让 Agent 帮我安装](#安装)

## 最推荐的四个

| 名字 | 为什么推荐 |
|---|---|
| [微信输入法](tools/wechat-input.md)（强推） | 跟 AI 讲需求直接用说的。识别得很准，中英文混着说也方便 |
| [Orca](tools/orca.md)（强推） | 在一个窗口里用好几家的 coding agent，还能让强模型指挥其他模型一起做 |
| [i-have-adhd](https://github.com/ayghri/i-have-adhd) | 让 AI 先说重点，不用在一大段话里找答案 |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | 先把要做什么写成规格，再让 AI 动手。做的人和查的人都照着同一份来 |

## 收录的 skill

目前都在**试用中**：我觉得对路，但还没用够。

### 探索：还说不清自己要什么

| skill | 什么时候用 | 做什么 |
|---|---|---|
| [in-your-own-words](skills/explore/in-your-own-words/SKILL.md) | 聊了一阵，想确认 AI 和我在同一个频道上 | 让 AI 用自己的话说一遍：你想要什么，要解决什么问题 |
| [reframe](skills/explore/reframe/SKILL.md) | 知道想做什么，但叫不出专业名字 | 教你 8–12 个专业词，附核实过的链接，再用这些词重写你的描述 |
| [sharpen](skills/explore/sharpen/SKILL.md) | prompt 写好了，但觉得不够专业 | 补上专业人士会考虑、你没提到的，再重写 prompt。只改 prompt，不执行任务 |
| [grilling](skills/explore/grilling/SKILL.md) | 有了计划，想看看还有哪里没想到 | 一轮轮追问你，每个问题都附上建议答案，直到没有漏掉的决定 |
| [stand-on-shoulders](skills/explore/stand-on-shoulders/SKILL.md)（自己写的） | 准备做新功能，想看看别人是怎么做的 | 对照开源项目、论文和工具，建议哪些直接用、哪些扩展、哪些借鉴、哪些自己做 |
| [second-look](skills/explore/second-look/SKILL.md)（自己写的） | 我心里已经有了答案，担心 AI 只是顺着我说 | 先让几个 AI 在看不到原方案的情况下独立解题，再把原方案放回来对照，看看分歧在哪 |
| [prototype](skills/explore/prototype/SKILL.md) | 光靠讨论定不下来，想先看到样子 | 做一个用完就扔的小样：界面给你几种不同的布局，逻辑给你一个能点的网页 |

### 学习：为了做事，先弄懂

| skill | 什么时候用 | 做什么 |
|---|---|---|
| [learn-by-task](skills/learn/learn-by-task/SKILL.md)（自己写的） | 要完成一个具体任务，但看不懂相关的代码或概念。不适合泛泛地学一个主题 | 只讲任务用得到的，简单的直接答，难的才分步讲。默认不考你 |

### 开发：怕 AI 走错路

| skill | 什么时候用 | 做什么 |
|---|---|---|
| [openspec-workflow](skills/dev/openspec-workflow/SKILL.md)（自己写的） | 要做一个新功能，想先说好做成什么样 | 用 [OpenSpec](https://github.com/Fission-AI/OpenSpec) 先写规格，再写代码。告诉你走到哪一步、该检查什么 |
| [diagnosing-bugs](skills/dev/diagnosing-bugs/SKILL.md) | 出了 bug，怕 AI 上来就乱改 | 先找到能稳定重现 bug 的办法，再列出可能的原因逐个验证，最后才修 |
| [principle-attack-the-premise](skills/dev/principle-attack-the-premise/SKILL.md) | 同一个思路修了两次还不行 | 先写下并检验共同的前提，再决定怎么修 |
| [arena](skills/dev/arena/SKILL.md) | 不想被第一版方案带着走 | 几个 AI 各做一版，选一版当底子，再吸收其他版本的长处 |
| [interrogate](skills/dev/interrogate/SKILL.md) | 代码或方案做好了，不确定对不对 | 几个 AI 来挑错，只留下能跑出证据的问题 |
| [hold-on](skills/dev/hold-on/SKILL.md)（自己写的） | 跟不上进度，或想推倒重来 | 先停手，讲清进度和原因。想换方向时，再查哪些要求变了、什么还能复用 |
| [sleep-time](skills/dev/sleep-time/SKILL.md)（自己写的） | 要去睡觉，想让 AI 继续做 | 先把问题一次问完，再做到约定的地方，最后留一份交代 |
| [swarm](skills/dev/swarm/SKILL.md) | 活很多，而且能分开做 | 分给多个 AI 并行做，最后汇总成一份报告 |

arena、interrogate、swarm、stand-on-shoulders 和 second-look 可能会同时启动多个 AI，用量会明显增加，小事不值得用。几个 AI 意见一致，也不等于答案就对，还是要看证据。

## 安装

复制给能操作本机文件的 Agent，比如 Claude Code 或 Codex。只装仓库收录的 skill，其他推荐的工具和插件需要另装。

```text
请从 https://github.com/Keyneswu/keynes-skills 为当前 Agent 安装 skill，供我在所有项目中使用。
只装 .claude-plugin/plugin.json 的 skills 清单里的目录，保留全部文件和手动调用设置。
先检查已有安装。遇到重名或无法保留手动调用设置时，跳过该项并说明原因，不要覆盖。
不要运行仓库脚本或触发 skill。装完核对清单，告诉我装了哪些、跳过了哪些、是否需要重启，以及怎么调用 reframe。
```

装好后，按 Agent 给出的方式调用 `reframe`，试着说「我想做一个工具，能记住我问过 AI 什么，下次不用重新解释」。

## 我常用的其他 skill

这些请到原作者那里安装：

| skill | 我用来做什么 |
|---|---|
| [superpowers](https://github.com/obra/superpowers) | 建议整个插件一起装。我最常用里面的 brainstorming：刚开始讨论一个问题时，先弄清要什么。它还带了写计划、测试、找 bug、代码审核等 skill |
| [dispatching-parallel-agents](https://github.com/obra/superpowers/tree/main/skills/dispatching-parallel-agents) | Superpowers 里的并行分工。把能分开查的问题交给不同子代理，再让它们讨论分歧 |
| [i-have-adhd](https://github.com/ayghri/i-have-adhd) | 让回答先说重点 |
| [humanizer-zh](https://github.com/op7418/Humanizer-zh) | 去掉中文里的 AI 味 |
| [impeccable](https://github.com/pbakaus/impeccable) | 做前端页面：设计、检查和打磨界面 |
| [agents-md](https://github.com/getsentry/skills/tree/main/skills/agents-md)（Sentry，试用中） | 有了代码以后，写或更新 `AGENTS.md` |
| [improve-codebase-architecture](https://github.com/mattpocock/skills/tree/main/skills/engineering/improve-codebase-architecture)（Matt Pocock，试用中） | 项目变大、越改越费劲时，看看模块该怎么重新划分。要和 codebase-design、grilling、domain-modeling 一起装 |

## 我用的 AI 工具

| 工具 | 解决什么问题 |
|---|---|
| [Orca](tools/orca.md) | 订阅了好几家的 coding agent，要同时开很多个 IDE，对话和上下文很难管 |
| [微信输入法](tools/wechat-input.md) | 跟 AI 讲需求要打很多字，还总是中英文混着说 |
| [Context7](tools/context7.md) | 想知道项目用的这个版本怎么写，让 AI 先查文档 |
| [Grok Bot](tools/grok-bot.md) | 有些小事要一直惦记着，比如等电影票降价 |

## 出处和更新

stand-on-shoulders、second-look、learn-by-task、openspec-workflow、hold-on 和 sleep-time 是我自己写的，其余的来自两位作者，都是 MIT 许可证，原许可证放在各自的文件夹里：

- Lauren Tan（poteto）的 [pstack](https://github.com/cursor/plugins/tree/main/pstack)：in-your-own-words、reframe、sharpen、principle-attack-the-premise、arena、interrogate、swarm。
- Matt Pocock 的 [skills](https://github.com/mattpocock/skills)：grilling、prototype、diagnosing-bugs。

其中：

- **有改动**：arena、interrogate、swarm。原文是为 Cursor 写的，我改成了 Claude Code 能用的写法。
- **调用设置**：pstack 的 7 个 skill 都加了 Codex 手动调用配置。除上面三个外，正文未改。Matt 的 skill 原样复制。

具体版本和改动见 [sources.json](sources.json)。检查上游有没有更新：

```bash
python scripts/check-upstream.py
```

它只报告，不会改文件。

## 许可证

本仓库自己的内容使用 [MIT](LICENSE)，收录的 skill 遵循各自的许可证。
