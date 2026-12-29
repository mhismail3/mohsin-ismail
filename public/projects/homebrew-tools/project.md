---
title: "Homebrew Tools"
slug: homebrew-tools
date: 2025-12-19
status: "Public"
summary: "My Homebrew tap for small command line tools, including things3 and tron-twitter."
tags:
  - homebrew
  - cli
  - tools
github: https://github.com/mhismail3/homebrew-tools
cover: cover.png
---

When I [first wrote about this tap](/posts/2025-12-19-from-html-tools-to-homebrew-cli-tools), the example I used was a command for extracting text from screenshots. If you try to install it using the instructions in that post today, you won't find it. I took the OCR tools out in January.

The two formulas in there now are `things3`, for working with Things from the terminal, and [tron-twitter](https://github.com/mhismail3/tron-twitter), a command line interface to X built on top of [Twikit](https://github.com/d60/twikit).

### Keeping track of what I've seen

Say I have a script that checks for new mentions and does something with them. The CLI can tell me what it found, but it doesn't know whether the rest of my script actually finished.

In version 0.6.0 I moved the responsibility for saving that state out of the CLI. Pass in the bookmark from the previous run as an environment variable and you get back the new items and an updated bookmark as JSON. Now the script can wait until it's done processing the results before saving its place.

The [formulas are on GitHub](https://github.com/mhismail3/homebrew-tools).
