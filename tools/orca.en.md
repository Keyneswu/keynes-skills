# Orca: every coding agent in one place

I now do most of my coding in [Orca](https://orca.dev). It's an open-source desktop app that runs coding agents from different companies in one window, including Claude Code, Codex, Antigravity, Grok Build and Cursor, using the subscriptions you already have.

## The problem I had

It's common to subscribe to several coding agents: Claude Code, Codex, Antigravity, Grok Build, Cursor…

The more you have, the harder they are to manage. Several IDEs are open at once, chats and context are scattered, and it's hard to remember where you discussed what.

## How I use it

### 1. One tab, one agent

To try a model from another company, I open a new tab instead of another IDE. Each tab can be a different model, or a different harness.

> A **harness** is the layer of tools around the model. It reads files, edits code and runs commands. Claude Code and Codex are two different harnesses.

### 2. Let a strong model lead

Orca has a feature called orchestration: you give one agent a big task, it splits the work up, hands the parts to other agents, and collects the results.

I pick a strong main model to lead and give the work to models from other companies. That way I use all my subscriptions at once, instead of running one dry and having to wait.

## Who it's for

- **Good for**: people with two or more coding agent subscriptions, or who want to compare models.
- **Probably not needed**: people who use one agent and are happy with it.

## Getting started

1. Download it from the [website](https://orca.dev/download). It supports macOS, Windows and Linux.
2. Open a project and start an agent you already subscribe to in a new tab.
3. Once tabs feel natural, try [orchestration](https://orca.dev/docs/cli/orchestration).
