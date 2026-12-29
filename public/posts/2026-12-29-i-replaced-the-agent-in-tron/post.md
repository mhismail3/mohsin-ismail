---
title: "I replaced the agent in Tron"
date: "2026-12-29T10:52:27-08:00"
workDate: "2026-08-12"
tags:
  - tron
  - agents
  - ios
---

In January I [wrote about building my own agent from scratch](/posts/2026-01-21-from-claude-code-wrappers-to-building-my-own-agent). In March I wrote a [pretty long post](/posts/2026-03-08-tron-got-a-lot-more-real) about rewriting the backend in Rust.

So naturally in August I replaced it with [Pi](https://pi.dev/).^[The Gateway is back in TypeScript.]

The thing I wanted to do when I started all of this was use Claude Code on my phone. I had a process running on my Mac mini and was trying to figure out from its terminal output whether it was asking me a question. Then I'd have to get my reply all the way back to the right prompt, through Telegram or Discord.

I'm using somebody else's agent again, but this time I'm embedding the SDK. I get an actual tool call, for example, so I can decide how I want to render it in the iOS app. And if I don't like the way the agent edits files I can change the tool it gets to use.

There are a bunch of problems Pi doesn't have to care about. Say I send a prompt from my phone, lock it and come back 20 minutes later. Maybe the agent's done. Maybe it asked me something 19 minutes ago. Or maybe my phone lost its connection right as I hit send.

In that last case I really don't want the app to just send the prompt again. Imagine asking it to append a paragraph to a file and getting the paragraph twice.

The Mac keeps running the session once it's accepted the work. When the app reconnects it asks the Mac for the current state of the session, so it doesn't have to piece together what happened from whichever bits of the response made it to my phone.

I have a native iPhone app and a Mac app now, and quite a bit of the code in [Tron](https://github.com/mhismail3/tron) is for getting the two to agree on what just happened.
