---
title: "I made a worktree for a command that didn’t run"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-11-30"
tags:
  - git
  - tools
  - agents
---

One of the things I like about Git worktrees is that I can have a bunch of coding agents working on the same repo without having to coordinate what branch everyone's on.

I found a fairly easy way to end up with an extra one.

Ask an agent to start another agent in its own worktree and give it an invalid path for the file it's supposed to write its answer to. You get an error back. Run `git worktree list` and you have two worktrees.

I was setting up the directory for the new agent before I'd decided whether or not I was going to let it run.

There was another version of this bug that was a bit harder to see. I had a limit on how many agents could run at a time. If I resumed an agent with a few more steps for it to do, I'd reserve one of those spots. One of the steps could have a bad output path.

I already had code to give the spot back when a step failed. It expected to get a result telling it what had gone wrong. The code figuring out how to start the step threw an exception instead.

I fixed both of these in the fork of the Pi subagent extension I was using at the time. For a single agent I could just check the path before making the worktree. For the chain of steps I had to make sure an invalid output came back as one of the failures the caller knew how to handle.

The test I like for the first one starts with a repo with one worktree, tries to start the agent and counts the worktrees again. Before the fix it counted two.
