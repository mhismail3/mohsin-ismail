---
title: "Can the new version of Tron open a chat?"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-12-28"
tags:
  - tron
  - mac
  - tools
---

I use [Tron](/portfolio/tron) to work on Tron.

Which is pretty convenient right up until the bit where I want to replace the copy of the app that's doing the work.

The Mac app has a copy of Node in it, along with the JavaScript for the Gateway. I can have all the tests pass in the repo and still get something quite different when I launch the app.

I had a check that ran on the signed Mac app. To see what it'd catch, Tron took a release build and made two deliberately broken copies of it.

In one, a JavaScript file was missing. In the other the file was there but the constructor threw an exception.

It signed the test copies again. Both passed the check.

The interesting one is the second one. You can start a process, ask it a question and get a perfectly good answer back without running the bit of code that's going to throw. You have to get as far as creating a session to find out.

So before I ask the running copy to wind down its work, I take the new one and use *its* copy of Node to load *its* copy of the Gateway. It gets a temporary home directory. I have it start up, create a session and open it. This all works offline. I don't need to send a prompt to a model to find out if I can open a chat.

There's one other way for that test to pass without opening a chat. The program can exit successfully before it gets to the test. So I check for a message it only writes when it's finished.

The first broken copy now fails on startup. The second one gets as far as `session.create`. The unmodified app passes.

I still have to approve replacing the running copy on my Mac.
