---
title: "Tron"
slug: tron
date: 2026-02-05
status: "Active"
summary: "My coding agent runs on my Mac. The main way I use it is from my iPhone."
tags:
  - ios
  - macos
  - swiftui
  - typescript
  - ai
github: https://github.com/mhismail3/tron
cover: cover.png
---

I started Tron because I wanted to use Claude Code from my phone. My [first attempt](/posts/2025-12-20-an-experiment-) involved getting a Telegram bot to talk to a terminal on my Mac mini. I ended up building my own agent and writing a native iOS app for it.

I've since replaced most of what I described in my [March post](/posts/2026-03-08-tron-got-a-lot-more-real), including the Rust backend.

### What runs where

The Mac app runs a TypeScript server I call the Gateway. It embeds [Pi](https://pi.dev/), which handles the agent loop and keeps the conversation in a JSONL file. I used to keep a separate SQLite event history and reconstruct sessions from it. I don't do that anymore.

The iPhone app is written in SwiftUI. I can attach a photo, send a prompt and put my phone away. The Mac keeps working, and when I open the app again it gets the current session from the Gateway. I can also open a terminal on the Mac from my phone if I want to do something myself.

### Home

I have one conversation called Home that I can keep coming back to. If I ask it to work on a project it can give that work its own session. That session can in turn ask another agent to review a change, for example, and get the review back when it's done.

One thing I wanted to avoid was having to go through every one of those conversations just to find the one that's waiting for me. So there's a Decision Center in the app. For a design change I can see the screenshots and pick an option right there.

I've also been working on letting the agent hand me the browser tab it's using on my Mac. I can take over from my iPhone and hand it back when I'm done. In a December test that worked for taps and scrolling. Private typing was still an issue.

The [source](https://github.com/mhismail3/tron) and [Mac builds](https://github.com/mhismail3/tron/releases) are on GitHub.
