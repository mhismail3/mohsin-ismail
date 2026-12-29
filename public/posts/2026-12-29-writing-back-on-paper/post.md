---
title: "I gave Tron an eraser"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-10-15"
tags:
  - tron
  - remarkable
  - experiments
---

I got [Tron](/portfolio/tron) to write back to me in a notebook on my reMarkable Paper Pro Move. While it's figuring out what to say, it draws a little doodle.

It managed to erase some of my writing.

The doodle started out as three dots. In the iPhone app, if I want to get rid of a typing indicator I just stop rendering it. On the reMarkable those dots are pen strokes on the same page as everything else. I was getting rid of them by scribbling over them with the other end of the pen.^[There's no little robot holding a pen. The code sends the tablet the sort of input it'd get from the pen, including which end is touching the screen.]

![Illustration with made-up handwriting. The shaded area is where the eraser would go. The tail of the g is in the way.](eraser.png)

I can check whether there's anything else under the eraser. I have a copy of the page and I know where I put the dots.

Except, say I've scrolled down half a page. I now have two perfectly good answers to the question of where the tip of my pen is. One is relative to the top of the screen and the other is relative to the top of the page. I need the difference between the two.

One way of figuring that out is to wait for the tablet to save a stroke I've just made and find the same stroke in the stream of pen input. I use the beginning of the stroke to match them up. The tablet can trim the other end.

That's also how I can write a question in a bit of empty space halfway up a page and get a reply *below* the notes I'd already written further down. In that first version I threw out the offset as soon as I touched the screen again, in case I'd scrolled.

If the reply's ready and I still can't tell whether it's safe to erase the doodle, I just leave it there.

Writing the reply had its own set of problems. I wanted it to come out fairly quickly, so I tried taking out the delays between the pen touching the screen, moving and lifting off again.

![The same bit of test text sent at different speeds. The line at the top is missing most of its letters.](pacing.png)

Of the 63 strokes in the test, 18 made it onto the page. Putting a 4 millisecond pause at each touch down and lift got all 63 in about 1.1 seconds. I could still move the pen pretty much as fast as I wanted in between.

I did the work on the pen in October. In December I added a little marker to the session list in Tron on my phone so I could tell which conversations came from the notebook. Each page gets its own conversation, so I can pick up where I left off in the app.

[More on how the notebook works](/portfolio/remarkable).
