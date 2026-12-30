---
title: "Glass Lab"
slug: glass-lab
date: 2026-11-06
summary: "An iPhone app for playing around with the way a sheet opens, moves and closes."
status: "Prototype"
cover: cover.jpg
excludeCoverFromCarousel: true
gallery:
  - button.png
  - src: title.png
    caption: "The close button and the title while the sheet grows."
  - src: surfaces.png
    caption: "Four experiments using the same sheet. The contents are test data."
  - src: tools.png
    caption: "A short sheet sized to a single tool call."
tags:
  - swiftui
  - ios
  - design
---

There's a button in Glass Lab that opens a sheet. I can try the transition that comes with iOS or play around with my own version of it. I can also grab the sheet halfway through the animation and see what happens if I change my mind.

On the custom one I wanted the button to grow into the sheet. As you drag it further up the screen the close button gets absorbed into the top corner. [That took a few attempts.](/posts/2026-12-29-the-first-frame-of-a-drag)

### Getting out of Settings

I put in a fake Settings screen where you can go seven levels deep. There's a developer option to keep going if for whatever reason seven isn't enough.

I wanted a way to close the whole stack without having to go back through each screen. So if you pull up, a little drop of glass starts to come out of the top of the sheet. Keep pulling and it turns red and breaks away. Let go and everything closes. If you didn't mean to do that, you can move your finger back down a bit before you let go.

That works pretty well until there's enough stuff in the sheet that you have to scroll. Now you're doing exactly the same thing to read the rest of the page as you'd do to close it. So on a sheet that scrolls you have to start that pull on the header.

How fast you flick it doesn't count. I have different settings for how far you have to drag and I can slow the whole thing down to see what happened.

It's a test app. The screenshots are from the simulator.
