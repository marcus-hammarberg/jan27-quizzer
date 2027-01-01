---
status: idea
type: story
---
# Watch code quality with fallow

As the owner of the factory
I want a sensor for unused code, duplication and complexity
So that the code stays easy to change, also when a cheaper model writes it

**Starting point:** compare each story with the last accepted version, and fail only on problems the story adds. This relies on the accepted marker being protected.

**Tried on 2027-01-01, version 4.2.0:** about a second to run. Nothing wrong in the app and no duplication. It flagged the factory itself: some scripts as unused, because it cannot see that they are started by name, and the fault test as too complex. So it needs a little setup first.

**Does this need to record anything new?** Yes: the trend in size, duplication and complexity per story.

**The owner's own ideas:** to be added.

## Changelog

- 2027-01-01T11:59:58Z claude card: created
