---
title: "I had the same model on my chart twice"
date: "2026-12-29T10:52:27-08:00"
workDate: "2026-08-28"
tags:
  - ai
  - visualization
---

I built a little [website](https://mhismail3.github.io/frontier-economics/) in August to see how much cheaper I could go on a model before I started giving up too much in terms of quality.

Pick a leaderboard and plot the score against the price. Now pick any dot on the chart. If there's another dot above it and to the left, there's a model that did better on that benchmark and costs less. The ones left over make up the Pareto frontier.

I wanted to be able to change the ratio of input to output tokens too. I can send an agent a ton of context and get a few lines back, and the pricing for that looks pretty different from having it write a whole bunch of code.

Anyways, a much bigger issue with my comparison was that I had 23 extra dots on the chart.

I was pulling data from a few different places, so I had to figure out that `openai/gpt-oss-120b` and `accounts/fireworks/models/gpt-oss-120b`, for example, are the same model. The code that stripped off the provider name worked great as long as there was exactly one slash.

I also had a bug where if every provider listed a different price, I'd pick the most expensive one.^[I was using the most common price and breaking ties by price, highest first. If nobody agrees on the price, everybody's tied.]

Claude Opus 5 helped fix both of these. The chart went from 225 to 202 dots, and if there's no clear winner on price I use the lower median now.

The [data](https://github.com/mhismail3/frontier-economics) is still from August 27th, so don't go picking a model based on the prices on there today.
