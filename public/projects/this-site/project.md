---
title: "This website"
slug: this-site
date: 2025-11-23
status: "Active"
summary: "A Markdown blog and portfolio with inline footnotes, mini posts and a private place to try things out."
tags:
  - react
  - vite
  - css
github: https://github.com/mhismail3/mohsin-ismail
cover: desktop.png
gallery:
  - phone.png
---

My [first website](/posts/2025-11-30-welcome-this-is-my-website) was a bunch of HTML files I uploaded to Hostinger. I got to be really particular about what each page looked like, but I also had to write each page.

This version's a React app built with Vite. I worked on it in Cursor, initially going back and forth between GPT-5.1 and Gemini 3 Pro and then mostly using Opus 4.5.

### The little numbered bubbles

I borrowed the idea for the footnotes from Wait But Why. I wanted to be able to go off on a tangent in the middle of a sentence without making you read it to get to the rest of the sentence.

I just put the aside in square brackets with a caret in front and the site figures out the numbering. You can [try it here](/posts/2025-12-10-post-notes-a-small-blog-feature). And if the entire post is about the length of a footnote, I can leave off the title and have it show up in full in the blog list.

### Sharing a post

One issue with having the whole site in a single page app is that if you send somebody a link to a specific post, the app may be the only thing that knows which post that is.

So the build writes out an HTML file for each post and project with its own preview tags. A crawler can get the title and image without running the app. I use the same Markdown files to generate the sitemap and check for broken internal links.

The [code for this site](https://github.com/mhismail3/mohsin-ismail) is public. I keep the drafts out of the repo.
