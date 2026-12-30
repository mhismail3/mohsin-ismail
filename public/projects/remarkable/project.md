---
title: "Tron on reMarkable"
slug: remarkable
date: 2026-10-13
summary: "A notebook on my reMarkable Paper Pro Move where Tron writes back in ink."
status: "Experiment"
cover: cover.jpg
excludeCoverFromCarousel: true
gallery:
  - fonts.png
  - src: pause.png
    caption: "How long to wait after I lift the pen, using the adaptive setting. Illustrative examples."
tags:
  - python
  - hardware
  - tron
---

I wanted to be able to write a question in a notebook, put the pen down for a few seconds and have the answer written underneath it.

I have two ways of getting text onto my reMarkable. One is to edit a document and let it sync. That works pretty well for typed text. The one I had a lot more fun with was getting the tablet to draw the answer while I had the notebook open.

### When am I done writing?

I don't have a Send button on a sheet of paper. If I finish a sentence with a question mark I probably want an answer pretty soon. If I stop in the middle of writing a word I might just be thinking.

In the version I tried, a question mark gets the message on its way in about a second and a half. Otherwise I can have up to six seconds. I can also put `>>` at the end of a line.

### Picking a font

I tried a bunch of handwriting fonts. If you follow the outline of a letter with a pen, you get a hollow letter. With a single line font I get a path I can actually draw.

I even had the computer read its own handwriting. I rendered random strings in different fonts and sizes and ran them back through OCR. Relief SingleLine did pretty well at the smaller sizes. The picture at the top is from the font comparison, not somebody's notebook.

### Running out of room

If the answer's going to run off the screen, Tron waits for the tip of my pen to get out of the way before trying to scroll. Otherwise the tablet can ignore the swipe. If it can't tell that the page moved, it stops drawing. I can still read the rest of the answer in [Tron](/portfolio/tron).

[I wrote about getting rid of three dots without erasing the rest of the page.](/posts/2026-12-29-writing-back-on-paper)
