---
title: "I don’t want Tron to remember that about me"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-12-12"
tags:
  - tron
  - agents
  - tools
---

Here's a made-up instruction I could give [Tron](/portfolio/tron). “Run the link checker before you put up a blog post.”

A fairly reasonable thing for it to remember would be “Mohsin likes to have the links in his blog posts checked before publishing.”

I have a file full of information about me that I can give to the agent. I could put that sentence in there and now the agent helping me with my iPhone app knows how I feel about broken links on my blog.

Meanwhile I have a perfectly good place to check links. When I run `npm run build` on this site, a script goes through the Markdown and checks, amongst other things, that if I link to another post I've actually got a post at the other end of it. For a published post it even checks whether I've hidden the post I'm linking to.

So where should the agent put something I tell it?

I had Tron go through some of the instructions I'd accumulated for Home. Just the bit that told Home how to do its job came to 10,627 bytes. Some of it was explaining to the agent what tools it had, which is quite a funny thing to put in the instructions for a model you send a list of tools to on every request.

That particular bit came down to 4,727 bytes. I also had a check that went through the notes about me looking for mentions of things like workers and subagents. It gave me a list to look through. I didn't want it deciding that any sentence with the word “agent” in it should be deleted.^[I've been writing about agents on here for a year. It'd have quite a bit of work to do.]

In December I moved the instructions into a Git repo. If Tron learns something useful about working on the site it can change the instructions for that project, or the skill it used. I can see the diff and undo it. Part of making that change is getting rid of wherever else we'd written the same thing down.

The bit I was more concerned about was what happens when I tell Tron it can improve its own instructions. There's a list of things it needs to ask me about before it does them. Editing the file with that list in it doesn't change what I've agreed to. I get to see the old and new versions on my phone, and until I approve the change it keeps using the one I agreed to.
