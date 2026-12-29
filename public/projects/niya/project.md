---
title: "Niya"
slug: niya
date: 2026-04-03
status: "Shipped"
summary: "An iPhone app for reading the Quran, looking up hadith and duas, and keeping track of prayer times."
tags:
  - ios
  - swiftui
  - swift
  - widgetkit
github: https://github.com/mhismail3/niya
live: https://apps.apple.com/us/app/niya-quran-hadith-dua/id6759700883
cover: cover.png
---

I wanted one app I could use to read the Quran and check prayer times, without having to create an account or look at ads. I also wanted to be able to look things up while I was reading without having to switch apps and then find my place again.

### Looking up a word

Long press on a word and you can see its root and where else it occurs in the Quran. You can also read a translation alongside the Arabic or pull up a tafsir for more context.

One thing that makes this a little tricky is that the Arabic text I use for display and the text the tajweed annotations were originally made for don't necessarily have the same characters at the same positions. If you just copy the offsets over you can end up coloring the wrong letter. I do the work of matching those up ahead of time in Python.

### Listening

You can play a recitation and follow along with the words highlighted as they're read. The audio itself is streamed or downloaded separately from the timing data.

I've been working on what happens when the reciter goes back and repeats part of an ayah. In the development build, if I can't match a stretch of audio to a particular word I'd rather leave the highlight off for a few seconds than have you following along with the wrong word.

### Prayer times

Niya calculates prayer times on the device based on the position of the sun. The app and the widget share the calculation code. There's also a Qiblah compass. In version 1.0.2 I added a little bit of haptic feedback and a gold highlight when you're lined up.

[Niya is on the App Store](https://apps.apple.com/us/app/niya-quran-hadith-dua/id6759700883). The more recent reader and audio changes are still being tested.
