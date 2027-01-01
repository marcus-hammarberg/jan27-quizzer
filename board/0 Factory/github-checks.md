---
status: live
type: story
---
# GitHub checks every commit

As the owner of the factory
I want GitHub to run the sensors on a clean machine after every push
So that the builder's computer is not the only judge

**Starting point:**

- Runs the locks, scenarios, types, lint and security checks. The reviewer stays local, because on GitHub it would need a paid key stored there.
- We are trunk-based, so this does not block a commit. It raises an alarm, and only a version that is green on GitHub may be released.
- GitHub refuses rewriting or deleting the history of `main`.
- Releasing goes through `npm run release`, which refuses a version that is not green and asks the owner first.
- Sending to the test site goes through `npm run testsite`, which uploads exactly one commit, so the version and its commit always match.
- The workflow file is locked like the other sensors.

**Does this need to record anything new?** Possibly: how often GitHub disagrees with the local check.

## Changelog

- 2027-01-01T11:59:58Z claude card: created
- 2027-01-01T12:05:28Z claude status: idea → approve
- 2027-01-01T12:05:28Z claude status: approve → building
- 2027-01-01T12:11:07Z claude status: building → try
- 2027-01-01T12:14:28Z claude status: try → live
