# Context7: Ask AI to check the docs first

I use [Context7](https://github.com/upstash/context7) to help AI look up documentation. It connects through MCP, a standard way for AI to use external tools.

## The problem I ran into

Say I want to add a language switcher to a website. The configuration AI suggests looks reasonable, but the project reports an unknown option. Did I put it in the wrong place, or did AI give me instructions for another version?

## How I use it

I ask AI to **check the installed version before looking up the docs**. For a site built with Astro, I’d ask:

```text
Check which version of Astro this project has installed. Use Context7 to find how to set the default language in that version.
I want the Chinese homepage at / and the English one at /en/. Show me a minimal configuration and link to the docs. Leave the files alone for now.
If the docs cover a different version, tell me what differs.
```

I open the link and check whether the example uses the same option AI suggested.

## Who it’s for

If an option from a tutorial doesn’t work, check the version first. A question like “Should we refund a canceled order?” is a decision you still have to make yourself.

## Get started

Send this to an agent with access to your computer. Installing the skills on this site leaves Context7 as a separate connection.

```text
Follow the official instructions at https://github.com/upstash/context7 to check whether this agent is connected to Context7 MCP.
Connect it if needed. Let me handle any sign-in. Then use it to look up Astro’s default language setting and send me the documentation link.
```
