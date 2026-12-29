---
title: "Why did the close button jump?"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-11-06"
tags:
  - ios
  - design
  - swift
---

I have an iPhone app called [Glass Lab](/portfolio/glass-lab) that's mostly different ways of opening and closing a sheet.

In one of them there's a little x floating above the sheet. As you drag the sheet up, the x gets closer and closer to it until the two bits of glass join up and the x ends up inside the sheet.

At least that was the idea. Here's what the first bit of a slow drag looked like.

![Four frames from each drag in the simulator. Look at how much higher the top edge of the sheet starts in the top row.](frames.png)

The really annoying thing about this bug is that if you started with the sheet open a little further, the exact same thing was happening and it was pretty hard to tell.

I was using a SwiftUI `DragGesture` to move the sheet. I also wanted to be able to tap the x, so I had an `onTapGesture` on there.

For a while after your finger touches the screen either one of those is a perfectly reasonable thing you might be doing. In this case SwiftUI was waiting for the tap to fail before handing things over to the drag. By the time I got the first update, my finger had already moved about 36 points. So I moved the sheet 36 points.

I had 64 points to do the whole animation of the x merging into the sheet. I'd just skipped over half of it.^[On a taller sheet the x was already inside it, so all you saw was the sheet getting a little taller.]

![Height of the sheet and how far the x has merged into it, sampled once per frame in the simulator. Red is before, green is after.](trace.png)

I ended up using one gesture recognizer. It keeps track of the touch right from the start. If you lift your finger without moving it much I check what you tapped. Once you've moved 6 points I treat it as a drag.

If I start measuring how far you've dragged from where you put your finger down, I've just made a version of the same bug that jumps 6 points. I start measuring from where I decided you were dragging.

```swift
case .possible:
    if hypot(point.x - downPoint.x, point.y - downPoint.y) >= slop {
        dragOrigin = point.y
        translation = 0
        state = .began
    }
case .began, .changed:
    translation = point.y - dragOrigin
    state = .changed
```

On that particular drag the biggest change in height from one frame to the next went from 38 points to 2.3. That's a test in the simulator, so those numbers depend on how quickly the test is dragging.

A few days later I had another bug in a test that was supposed to swipe up 140 points. It was starting 119 points from the top of the screen. I shortened the swipe to 110 points so the whole thing would actually fit.
