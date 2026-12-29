---
type: mini
date: "2026-12-29T10:37:04-08:00"
tags:
  - agents
  - pi
---

Say an agent finishes editing a file and I hit Stop while it's telling me about the edit. In Tron that edit could show up as a failed tool call. I made a change in [my fork of the Antigravity provider for Pi](https://github.com/mhismail3/pi-antigravity-acp-provider/commit/223f780) so after I hit Stop, Tron can still show the result of the edit.
