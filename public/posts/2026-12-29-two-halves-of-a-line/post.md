---
title: "When did the ball hit the line?"
date: "2026-12-29T10:52:27-08:00"
workDate: "2026-10-21"
tags:
  - pinfold
  - games
  - ios
---

I made a game for the iPhone and iPad called [Pinfold](https://apps.apple.com/us/app/pinfold-ball-trap/id6825185066). You draw lines across a board to trap a bunch of bouncing balls, and if a ball hits your line while you're drawing it, you lose a life.

There's a slight complication with that last part. Your line grows in both directions from where you start it.

Say you start a horizontal line really close to the left edge of the board. Almost immediately, the left side's done. A ball comes along and hits the right side while it's still growing. What happens to the little bit on the left?

I leave it there. In Endless mode, for example, you start with three lives, so you can use that bit on your next line.

Now say the left side would've finished on the exact same frame that a ball hit the right side.

You could get two different results here just by changing which half of the line I updated first. And there's another issue if I check for a collision, move the line a little further and then decide it's done. I can end up building a wall right on top of a ball.

So on each update I grow both sides first, then check the space they'd take up. If there's a hit I throw away everything that's still in progress and deduct one life.^[Even if you manage to hit both sides at once.] Only after that do I make any newly completed pieces permanent.

That code lives in a little Swift package that doesn't need to know anything about SpriteKit. I can put a ball exactly where I want it and step the game forward a frame at a time.

[More on how Pinfold works](/portfolio/pinfold).
