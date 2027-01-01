---
status: live
type: story
---
# Hello Quizzer

As the owner of the factory
I want a hello page to travel all the way from approval to live
So that I know the factory works before it builds anything real

**Scenarios:** `features/hello-quizzer.feature`

**Does this need to record anything new?** No. It tests the factory, not an outcome for players.

**Approved by the owner** on 2026-12-31. Build it locally first; nothing goes online until the owner has connected GitHub and Vercel.

**Part of this story:**

- the hello page
- the four sensors, run by one command
- locks that stop the builder from changing approved scenarios or the sensors
- a check that each sensor fails when it should

## Changelog

- 2026-12-31T13:13:42Z claude card: created
- 2026-12-31T13:13:42Z claude status: idea → approve
- 2026-12-31T13:21:16Z claude status: approve → building
- 2027-01-01T11:11:13Z claude status: building → try
- 2027-01-01T11:57:14Z claude status: try → live
