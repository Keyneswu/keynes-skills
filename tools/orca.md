# Orca：在一个地方用所有的 coding agent

我现在主要用 [Orca](https://orca.dev) 写代码。它是一个开源的桌面应用，能在同一个窗口里运行 Claude Code、Codex、Antigravity、Grok Build、Cursor 等不同厂家的 coding agent，用的是你自己已有的订阅。

## 我遇到的问题

我们经常会订阅好几家的 coding agent：Claude Code、Codex、Antigravity、Grok Build、Cursor……

订阅一多，管理就很麻烦：要同时开着好几个 IDE，对话和上下文散在各处，很难记得哪件事是在哪里聊的。

## 我怎么用

### 1. 一个标签页，一个 agent

想换一家的模型，就开一个新标签页，不用换 IDE。每个标签页可以是不同的模型，也可以是不同的 harness。

> **harness** 是包在模型外面的那层工具，负责读文件、改代码、运行命令。Claude Code 和 Codex 就是两套不同的 harness。

### 2. 让一个强的模型当指挥

Orca 有 orchestration 功能：把一件大事交给一个 agent，由它拆开，分给其他 agent 做，再把结果收回来。

我会选一个比较强的主力模型来指挥，把活分给其他厂家的模型。这样几家订阅的额度能同时用起来，不会只盯着一家用，用完了就得停下来等。

## 适合谁

- **适合**：订阅了两家以上的 coding agent，或者想比较不同模型的人。
- **可能用不上**：只用一家，而且用得很顺手的人。

## 开始用

1. 从[官网](https://orca.dev/download)下载，支持 macOS、Windows 和 Linux。
2. 打开一个项目，在新标签页里启动你已经订阅的 agent。
3. 用熟了标签页，再试 [orchestration](https://orca.dev/docs/cli/orchestration)。
