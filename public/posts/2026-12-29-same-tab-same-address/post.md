---
title: "Same tab, same URL, wrong page"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-12-27"
tags:
  - tron
  - browser
  - mac
---

If I'm going to let [Tron](/portfolio/tron) show me something on my Mac so I can click on it from my phone, I need to know what I'm clicking on.

I have two ways of doing this. For a Mac app I can get a picture of a particular window. For a website I can get a picture of the tab Tron's using in Chrome.

You might reasonably ask why I'd bother with the second one. Chrome has a window.

I could have two tabs open in the same window. Tron asks me to take over the first one and by the time I get around to it the second one's selected. It's the same app, the same window, and all four corners of it are right where I left them.

So I keep track of the tab too.

Here's a slightly less obvious version of the same problem. Take a page with a form on it. Fill in a couple of the fields, then reload the page and assume it clears the form. The tab number's the same. The address hasn't changed. If you were looking at a picture I took a second ago you'd think you were about to submit a filled in form.

![A made-up example of a reload. The browser can tell the two documents apart without looking at the form.](reload.png)

Chrome gives the document in the tab its own ID. I take note of that ID when Tron offers me the tab, before I get to see it on the phone. If the document's been replaced while the offer was sitting there, I don't even want a preview of the new one.

I added two cases to the test for this. One switches to a different site. The other replaces the document at the exact same URL. Both used to give me a picture. Now they're both turned down before the picture's taken.

The Mac version has a different problem. I can get a lovely unobstructed picture of a particular window even when there's another window sitting on top of it. So for a handoff I also check where the window is and what's in front of it. If I can't tell which one's on top, I don't offer it.
