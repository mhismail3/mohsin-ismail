---
title: "Why send my phone the same 589 KiB again?"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-12-15"
tags:
  - tron
  - ios
  - swift
---

I can be halfway through reading a long reply in the [Tron](/portfolio/tron) app, switch to something else on my iPhone and come back to exactly the same spot in the conversation.

I was sending the whole page of messages over from my Mac again to do that.

The fairly obvious thing to do is tell the Mac what the last message on my phone is and ask for anything after that. Except I can have the last message and only have the first three words of it. I stream the replies as they're being written.

![A made-up chat. The last message has the same ID on both devices. The phone needs the rest of that message as well as the new one.](delta.png)

There's also a difference between opening a chat I was just in and trying to get back into one I already have open.

In October I had a test that cut the connection while the chat was on screen. There was text in the composer I hadn't sent yet. I wanted to keep typing while the phone was disconnected, and if I'd scrolled up to read something I didn't want the app helpfully scrolling me to the bottom.

One of the things that broke was that the little notice telling me what was wrong would go away while the thing it was telling me about was still wrong. If the Mac actually turned down the request to open the chat, I needed a way to retry it. If the connection just dropped, the phone could take care of that on its own.

So by December I already had code to deal with getting a page of messages back and figuring out what to do with it. I didn't particularly want two versions of that code.

I added a `transcriptKey` to the response. It describes the exact slice of the conversation I sent the phone, down to the contents of the messages. Next time the phone asks to open that chat it can send the key back.

If the Mac remembers that version, it can tell the phone which messages to replace and which ones to tack onto the end. The Swift code puts the page back together *before* it hands it to the rest of the app.

If I've gone back to an earlier point in the conversation, or restarted the Gateway on the Mac, I just get the whole page again. And if the phone can't put the pieces together it leaves the key off the retry.

In the test I was using, the response to `session.open` went from 588.79 KiB to 3.21 KiB.^[Three runs of the reopen test. That's the size of that response, not all the traffic between the two devices.]
