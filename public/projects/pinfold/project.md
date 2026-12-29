---
title: "Pinfold: Ball Trap"
slug: pinfold
date: 2026-11-09
status: "Shipped"
summary: "A game for iPhone and iPad where you draw lines to trap bouncing balls."
tags:
  - ios
  - games
  - swift
  - spritekit
live: https://apps.apple.com/us/app/pinfold-ball-trap/id6825185066
cover: campaign.jpg
excludeCoverFromCarousel: true
gallery:
  - draw.jpg
  - stars.jpg
  - endless.jpg
---

The first level of Pinfold is called First Fold. There's one ball bouncing around and you have to fill 70% of the board. Start a line near an edge, wait for it to finish, and the bit you cut off fills in.

You can get through that level without having to think too much about which side of the line the ball's on. As soon as there are two balls you can draw a line straight down the middle, pull it off perfectly and get almost nothing for it. There's a ball on either side.

### What gets filled in?

I keep a grid of the board in memory. Once a wall's in place I start at each ball and work my way out through all the open squares I can get to. Whatever's left over gets filled in. That also works if there's a little opening on the other side of the board that you didn't notice.

I give you a bonus for getting a ball off by itself. So that line down the middle can still be worth doing, and now you have two much simpler problems to solve.

### Getting the game to play itself

I kept the simulation in a Swift package separate from the SpriteKit scene that draws it. There's a little autopilot in there that tries out horizontal and vertical lines and estimates where the balls will be while each line grows.

I use it to check levels and to let the game play itself in a debug build. For the latter I can actually tell it to go for smaller cuts. Otherwise it'll just pick the biggest chunk it thinks it can get away with.

Pinfold is [on the App Store](https://apps.apple.com/us/app/pinfold-ball-trap/id6825185066) with 100 levels and an Endless mode. I added another 200 levels in December. That build's in internal testing.
