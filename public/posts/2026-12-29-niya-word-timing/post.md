---
title: "What should Niya highlight when the reciter repeats himself?"
date: "2026-12-29T10:52:27-08:00"
workDate: "2026-12-27"
tags:
  - niya
  - ios
  - audio
---

If you tap play in [Niya](/portfolio/niya), you can follow along with the recitation of the Quran word by word. I wrote on the project page that the app had “millisecond-accurate word timing data”.

I should've probably left it at “timestamps in milliseconds”.

There's a spot in Mishary Al-Afasy's recitation of Surah Al-Baqarah, in ayah 14, where he gets to the 11th word and goes back to the 7th. He recites those five words again before moving on to the 12th.

So if you're working your way through a list of words looking for the next one to highlight, there's a stretch of almost 6 seconds where you can be on the right ayah, have the right audio playing, and be showing the wrong word.^[In this particular recording the repeat starts at 2:54.805 and word 12 starts at 3:00.665.]

One of the things that complicates this is that I also use timing data to move around in the audio. If you tap on an ayah I need somewhere to seek to, even if the data for an individual word is missing or two words overlap. I can work around some of that by filling in gaps in the timeline.

But I was then using that timeline to tell you which word you were hearing.

In the version I'm working on now I keep those two things separate. The player can keep its place, but for a word to light up I need timing for that particular occurrence. If I can't tell which word it is, I leave it unhighlighted.

There's a test for that repeat in Al-Baqarah now. It checks that word 12 doesn't light up early.
