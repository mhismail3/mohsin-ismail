---
title: "How well can my phone spell reMarkable?"
date: "2026-12-29T12:41:04-08:00"
workDate: "2026-11-29"
tags:
  - voice
  - experiments
  - ios
---

Say I dictate “open the reMarkable app” and what I get back is “open the remarkable app”.

I'd probably leave that alone in a text message. If I'm dictating the name of a variable I might have to go and fix every occurrence of it.

I've been playing around with the idea of fine-tuning a speech recognition model to run on my phone. The model I picked is called Whistle, from Cactus. I put together a list of words I use a lot that I'd like it to get right, down to the capitalization.^[The reMarkable example is made up. I haven't measured how well my phone spells it.]

I have two ways of scoring a transcript. For the first one I run both versions of the text through the same English normalizer and calculate the word error rate. So I don't penalize the model for things like punctuation.

For the second one I go back to the original text. If a word on my list came up in 12 recordings, how many of those 12 transcripts had it spelled the way I wanted? Getting everything else in a long sentence right doesn't help you with that score.

I have 395 prompts to read. 315 are for training, 40 are for picking the model and the other 40 are for testing it. Which set a prompt belongs to is decided before I read it. Otherwise I could do two takes of the same sentence and end up testing on one I'd trained on.

One of the things I had to fix was getting the recording to play back on my iPhone. The recorder was done, but the page was still using the microphone.

```js
stream.getTracks().forEach(t => t.stop());
```

I still need a full set of recordings. Once I've got enough of it I can try the same test with the model as it comes, with a list of keywords and with a version trained on my voice.
