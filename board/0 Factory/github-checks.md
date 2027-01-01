---
status: idea
type: story
---
# GitHub checks every commit

As the owner of the factory
I want GitHub to run the sensors on a clean machine after every push
So that the builder's computer is not the only judge

**Starting point:**

- Runs the locks, scenarios, types, lint and security checks. The reviewer stays local, because on GitHub it would need a paid key stored there.
- We are trunk-based, so this does not block a commit. It raises an alarm, and only a version that is green on GitHub may be released.
- GitHub refuses rewriting or deleting the history of `main`, and moving the accepted marker without the owner.
- The workflow file is locked like the other sensors.

**Does this need to record anything new?** Possibly: how often GitHub disagrees with the local check.

## Changelog

- 2027-01-01T11:59:58Z claude card: created
