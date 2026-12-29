---
title: "Teaching my agent to look after this site"
date: "2026-12-29T10:52:27-08:00"
workDate: "2026-10-15"
tags:
  - website update
  - tron
  - agents
---

The last time I posted on here was in March. In October I had Tron do a bunch of work on the site to make it easier for it to write posts for me.

I then proceeded to not post anything for another two months.

The posts on here are Markdown files, and adding a new one is pretty straightforward. Make a folder, put a `post.md` file in it, and drop in whatever images you want to use.

One thing I hadn't accounted for was that I could flag a post with `exclude: true` and it'd disappear from the blog, but you'd still be able to read the whole thing if you knew the URL to the Markdown file.^[Vite copies everything in the public folder into the build, including the files my blog decides to ignore.]

So there's a separate folder for drafts now. Git ignores it and the local dev server renders the posts in it just like the rest of the site. I can see how a post looks on my phone before there's anything in the public repo.

I also had Tron set up a script that opens the site in Chrome at desktop and iPhone widths, in light and dark mode. It checks for things like broken images and horizontal scrolling, and takes screenshots before and after a change.

And then there's `npm run lint:voice`, which checks whether the agent used too many exclamation marks or put an em dash in a post it's writing for me.

The first draft of this post was Tron's test run in October. It left two blanks for me to fill in, including one asking whether or not I thought it sounded like me.

[Source for the site](https://github.com/mhismail3/mohsin-ismail)
