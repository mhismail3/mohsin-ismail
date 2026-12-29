---
title: "A message you can’t see in Tron"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-12-18"
tags:
  - tron
  - agents
  - mac
---

If you open a conversation in [Tron](/portfolio/tron) on my Mac and on my phone, there's a message missing from both of them.

The agent runs in a process on my Mac called the Gateway. I can close the app on my phone while the agent's working and open the same session later on. The Gateway keeps the conversation on disk, including this message.

It's a little bit of context I send along with a request to the model. Things like what day it is and what model it's talking to me as.

I used to add that message just before sending the request. It never made it into the session file.

Here's a simplified version of a request on Monday:

```text
Me:      Why is this test failing?
Context: Monday
Agent:   ...
```

I come back on Tuesday and ask a follow-up. When the Gateway on my Mac put the conversation back together, this is what it had:

```text
Me:      Why is this test failing?
Agent:   ...
Me:      Can you fix it?
Context: Tuesday
```

Monday's gone. The actual answer is still there, and the conversation on my phone looks exactly right.

The problem was with the reasoning that went along with the answer. The code I was using to talk to Anthropic and OpenAI checks what came *before* it. If that doesn't match the request that produced it, the reasoning can get dropped when the conversation is sent back.

Tron ran a set of requests through both of Pi's adapters with the network call stubbed out. For each bit of reasoning, compare the beginning of the new request to the one that produced it. On the old version it got 0 out of 28 matches with Anthropic and 0 out of 28 with OpenAI.

I now write the extra message to the session file on the Mac before I send the request. Pi picks it up in the right spot next time. If the most recent one is identical I don't have to add it again.

That got me 28 out of 28 on both. [There's a separate problem with how much of the conversation I send the phone.](/posts/2026-12-29-opening-the-same-chat)
