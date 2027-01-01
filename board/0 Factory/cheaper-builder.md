---
status: try
type: story
---
# Build with a cheaper model, and record how it goes

As the owner of the factory
I want app code to be built by a cheaper model in its own subagent
So that stories cost less without getting worse

**How we know it works** (a factory story, so no Gherkin):

- A builder subagent on Sonnet exists, and is told to write only app code.
- Changing its model or instructions without the owner's approval fails the lock check, and the reviewer sees the change.
- The numbers go in a "Build" section on each app story's card, as described in `DECISIONS.md`. Tokens stand in for cost.

**Does this need to record anything new?** Yes, per story: which model built it, how often it bounced and from which sensor, build time and cost. Without this we can't tell whether cheaper is good enough.

**Starting point:**

- Opus challenges stories and writes the scenarios and step definitions.
- Sonnet builds the app code, and refactors once the scenarios pass.
- The reviewer stays on Sonnet. It is the safety net, so it does not get cheaper.
- After three failed attempts at a scenario, Opus tries once before the owner is asked.

**Smallest version:** one builder subagent on Sonnet with short instructions, locked like the sensors, and one line per story with the numbers above. Refactoring and the extra Opus attempt can wait.

**Try it on:** the story about joining with a nickname.

**Watch out for:** a subagent reads up on the project each time, so tiny stories may save little.

## Changelog

- 2027-01-01T11:39:24Z claude card: created
- 2027-01-01T12:21:51Z claude status: idea → approve
- 2027-01-01T12:21:51Z claude status: approve → building
- 2027-01-01T12:26:30Z claude status: building → try
