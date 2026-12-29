---
title: "Frontier Economics"
slug: frontier-economics
date: 2026-08-28
status: "Public snapshot"
summary: "An interactive chart for comparing language models at different input and output prices."
tags:
  - python
  - javascript
  - ai
github: https://github.com/mhismail3/frontier-economics
live: https://mhismail3.github.io/frontier-economics/
cover: chart.png
---

If you're comparing two language models, how much weight do you give to the cost of the input vs. the output?

I built Frontier Economics so I could play around with that. The default chart assumes you're sending in three tokens for every one you get back. Switch to “Cost at your token mix” and you can change that ratio and watch which models end up on the blue line.

### Reading the chart

Higher is better on the default chart, and further left is cheaper. The blue staircase is the best score you can get at each price in this dataset. You can narrow it down to open weights, or change the benchmark if you care more about coding than the overall Arena score.

One of the other views I added plots score against release date. Here I actually want to give a model credit for being old. If a new model comes out and gets the same score as one from two years ago, it doesn't get to be on that line.

### Where the numbers come from

I used Python to join Arena ratings with models.dev and OpenRouter listings, and pulled in LiveBench results, including their measured cost per question. That last number's useful because two models with the exact same price per token can take very different numbers of tokens to answer a question.

The build sticks the data right in the HTML file, so I can host the whole thing on GitHub Pages. The [chart](https://mhismail3.github.io/frontier-economics/) is a snapshot using the August 27, 2026 Arena data. It doesn't fetch new prices when you open it.
