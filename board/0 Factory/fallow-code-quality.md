---
status: try
type: story
---
# Watch code quality with fallow

As the owner of the factory
I want a sensor for unused code, duplication and complexity
So that the code stays easy to change, also when a cheaper model writes it

**How we know it works** (a factory story, so no Gherkin):

- `npm run check` and GitHub fail on unused, duplicated or overly complicated code.
- Deliberately duplicated code is noticed, also when a comment tries to silence the check.
- The limits are locked with the other sensors.

**Changed from the first idea:** it judges the whole project instead of comparing with the last accepted version. The project is clean today, so this is simpler, and it works on GitHub too, where the accepted marker is out of date.

**Left out for now:** the trend per story, fallow's security hints (they need someone to judge them), styling checks and test coverage.

**Tried on 2027-01-01, version 4.2.0:** about a second to run. Nothing wrong in the app and no duplication. It flagged the factory itself: some scripts as unused, because it cannot see that they are started by name, and the fault test as too complex. So it needs a little setup first.

**Does this need to record anything new?** Yes: the trend in size, duplication and complexity per story.

**The owner's own ideas:** to be added.

**Next time the lock is open:** add fault tests for plain unused code and for an overly complicated function. Both were tried by hand on 2027-01-01 and noticed.

## Changelog

- 2027-01-01T11:59:58Z claude card: created
- 2027-01-01T12:32:04Z claude status: idea → approve
- 2027-01-01T12:32:04Z claude status: approve → building
- 2027-01-01T12:43:29Z claude status: building → try
