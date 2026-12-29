---
title: "I forgot to show you what you guessed"
date: "2026-12-29T13:23:48-08:00"
workDate: "2026-11-26"
tags:
  - games
  - javascript
---

I made a little game called [Gapyear](/portfolio/gapyear). You get two events and you have to guess how many years apart they happened. There are six pairs a day and everybody gets the same six.

Here's the results page from the second day of the Pop culture game.

![November 25th. The number on the left is the answer. The one on the right is the score.](results.png)

The first question was how many years there were between The Clash releasing London Calling and France beating Croatia in the World Cup final in Moscow.

The answer's 39. The guess was worth 54 points out of 100.

What was the guess?

I can actually work this out to a point. If neither hint was used, the guess was off by 18 years. That could be 21 or it could be 57.

The really silly thing about this is how much thought I put into what to show you *before* you make your guess.

If you have absolutely no idea when either of those things happened, you can spend 10 points to find out the year of one of them. Or you can spend 10 points to narrow down the range of years on the slider.

That second hint has a slight problem. If I take the right answer and give you eight years on either side of it, I've just told you the answer.

So I offset the window. How far off center it is depends on the date and which of the six questions you're on. I can go back to that particular game and tell you exactly what hint you would've got. The slider would've gone from 35 to 51 years.^[If you left it right in the middle at 43 and didn't use the other hint, you'd get 90 points for the guess, minus 10 for the hint.]

Anyways, I added a little “you said” next to the answer on the results page. If you go back to a game you played before I made that change it'll still be missing.

I was saving the points and which hints you'd used. I wasn't saving your guess.
