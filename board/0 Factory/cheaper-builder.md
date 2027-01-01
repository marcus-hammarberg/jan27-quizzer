---
status: idea
type: story
---
# Build with a cheaper model, and record how it goes

As the owner of the factory
I want app code to be built by a cheaper model in its own subagent
So that stories cost less without getting worse

**Scenarios:** not written yet.

**Does this need to record anything new?** Yes, per story: which model built it, how often it bounced and from which sensor, build time and cost. Without this we can't tell whether cheaper is good enough.

**Starting point:**

- Opus challenges stories and writes the scenarios and step definitions.
- Sonnet builds the app code, and refactors once the scenarios pass.
- The reviewer stays on Sonnet. It is the safety net, so it does not get cheaper.
- After three failed attempts at a scenario, Opus tries once before the owner is asked.

**Watch out for:** a subagent reads up on the project each time, so tiny stories may save little.

## Changelog

- 2027-01-01T11:39:24Z claude card: created
