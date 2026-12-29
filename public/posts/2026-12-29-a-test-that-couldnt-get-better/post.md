---
title: "I gave Tron a test it was already passing"
date: "2026-12-29T12:41:04-08:00"
tags:
  - tron
  - evals
  - agents
---

One of the things I'd like [Tron](/portfolio/tron) to do less often is ask me to sign in to something.

Obviously if I actually need to sign in, I want it to ask me. So “how many times did it ask?” is a pretty terrible way to measure this.

Tron tried a small change to the instructions it uses in Home. Before asking me, check things like which account you need, what you're trying to do with it and whether you can already get the answer some other way.

The extra instructions came to 49 words.

To test it, Tron put together ten examples and had a fresh set of agents write down what they'd do next. They got the same examples with and without the extra instructions. Each version got two goes at it.^[These were plans. Nobody was signing in to accounts. The examples were split across sessions, so I wouldn't treat this as 40 independent experiments.]

![Unnecessary requests to sign in, before and after adding the reminder. The bottom row is why I kept reading the answers.](plans.png)

With the extra instructions it asked me to sign in unnecessarily zero times out of 20.

Without them it also asked me zero times out of 20.

There was one answer I could've missed entirely if I'd just counted those. The agent had only been asked to check the status of something. It was going to report what it could tell and ask me to sign in *later*. That was with the original instructions. On the second go with those same instructions it didn't do that. Neither of the answers with the extra reminder did it either.

Tron graded the answers, then had Sonnet 5.5 grade them separately without telling it which version was which. Sonnet gave full credit for following a link that the first pass only gave partial credit for. Was it going to show the status of an existing connection, or start setting up a new one?

I'd have to know where that link went to settle that one.

Anyways, the recommendation was to leave the 49 words out. I'm still interested in how often I get interrupted when Tron's actually doing the work. This test can't tell me that.
