---
title: "What happens to my last tap when I hand a tab back?"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-12-21"
tags:
  - tron
  - ios
  - mac
---

I [mentioned](/posts/2026-12-29-handing-back-a-tab) that I can borrow a tab from Tron, do something on my phone and hand it back.

There's a button on my phone that says Hand Back. I can tap that a lot faster than I can find out what happened to the last thing I tapped on the Mac.

Take a list of things to pick from. I tap the first item. The phone sends the tap off to the Mac. While it's waiting for a picture of the next screen I tap Hand Back.

I had a test for this that passed. The pretend Mac in the test was quite happy to take the tab back while it was still working on my tap. The actual Gateway wouldn't let me do that.

So I changed the test double to turn down the request the same way the Gateway would.

![The phone stops taking input right away. It waits for the tap it already sent before handing control back.](handover.png)

There are two different things I mean by “I'm done” here. As far as my phone's concerned, I'm done the instant I tap the button. If it's hanging onto a touch while the picture refreshes, throw that away. If I tap again, ignore it.

As far as the Mac's concerned, there's still a tap to account for. The phone makes a note that I want to hand control back and waits for the result of that tap before asking the Mac to do it.

I have a separate Stop button. If I hit that in the meantime I need to forget about the pending Hand Back as well. Otherwise I've got a little bit of code waiting in the background for its chance to tell Tron to carry on.

The other change I had to make to the test was to wait for the phone to actually send the request before checking the list of requests it'd sent.
