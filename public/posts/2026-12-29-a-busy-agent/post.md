---
title: "Tron was busy. What was it doing?"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-12-18"
tags:
  - tron
  - agents
---

If I leave a coding agent running for half an hour and it hasn't said anything, there are a few things I can do.

I can open the chat, scroll through the tool calls and see if it's stuck. I can ask it how it's going. Or I can leave it alone and come back in another half hour to find out that it's spent the entire time running variations of the same test.

I have a chat in [Tron](/portfolio/tron) called Home. I can give it something to do and it'll start a separate session to work on it. That session can get another agent to review the change. In the meantime I can keep talking to Home about something completely unrelated.

So I had Home do some of the checking up on these sessions for me.

The first thing I had to sort out was what I meant by “hasn't said anything”. If the agent's running a command every few seconds, Tron's getting a pretty steady stream of updates. Each one is evidence that the agent's still going. None of them necessarily tells Home what it's figured out.

I ask the worker to check in with what it's done and what it's going to do next. If it's been busy for 30 minutes without doing that, Home gets a message with the last step and how long it's been.

The first version of that went back and forth three times in review. One of the questions was what to do with a worker that'd already gone quiet long enough to wake Home. It starts working again but still hasn't checked in. Do I tell Home a second time?

I ended up with two separate clocks. A tool call can break the silence. It can't reset the clock on a check-in.

I also don't want to wake Home every time I go through the list of running tasks and find the same agent is still overdue. So the notification belongs to the gap since the last check-in. Once I've sent it, I need a new check-in before I can send another one for that reason.

There's a fairly good example of when I want neither of those things to happen. The agent working on this site had to wait for another one to finish using the Mac for an iPhone simulator test. It could tell Tron exactly what it was waiting for and go to sleep until the Mac was available.
