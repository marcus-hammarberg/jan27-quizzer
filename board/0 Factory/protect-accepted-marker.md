---
status: live
type: story
---
# Only the owner moves the accepted marker

As the owner of the factory
I want to be asked before the "accepted" marker in git is moved
So that no code can slip past the reviewer

**How we know it works** (a factory story, so no Gherkin):

- When the builder tries to set or move a git tag, Claude Code asks the owner first.
- If the owner says no, the marker stays where it was.
- The new rule is locked with the others, so weakening it fails the lock check.

**Does this need to record anything new?** No.

**Known limit:** it covers the normal way of moving the marker. Protecting the copy on GitHub belongs to the story about GitHub checks.

## Changelog

- 2027-01-01T11:59:58Z claude card: created
- 2027-01-01T11:59:58Z claude status: idea → approve
- 2027-01-01T12:01:01Z claude status: approve → building
- 2027-01-01T12:03:52Z claude status: building → try
- 2027-01-01T12:03:52Z claude status: try → live
