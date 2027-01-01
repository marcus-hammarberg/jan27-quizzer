# How a story gets built

```mermaid
sequenceDiagram
    actor You as You (owner)
    participant Builder as Builder (Claude in the chat)
    participant Checks as Automatic checks
    participant Reviewer as Reviewer (a separate Claude)
    participant GitHub as GitHub
    participant Sites as Test site and live site

    rect rgb(235, 243, 255)
    Note over You,Sites: 1. Agree on the story (card: idea, approve)
    You->>Builder: Describe the story
    Builder->>You: Challenge it, draft the scenarios
    You->>Builder: Agree to the scenarios
    Builder->>Builder: Draft the step definitions
    Builder->>Reviewer: Do they honestly test the scenarios?
    Reviewer-->>Builder: Pass, or block with reasons
    Builder->>You: May I lock these? (yes/no prompt)
    You->>Checks: Yes: scenarios and steps are locked
    end

    rect rgb(255, 247, 230)
    Note over You,Sites: 2. Build it (card: building)
    Note over Builder: App code is written by a cheaper model (Sonnet)
    loop One scenario at a time
        Builder->>Checks: Run the scenario, see it fail
        Builder->>Builder: Write just enough code
        Builder->>Checks: Run it again, see it pass
    end
    loop Until everything passes
        par Side by side
            Builder->>Checks: Scenarios, code checks, locks
            Checks-->>Builder: Pass or fail
        and
            Builder->>Reviewer: The story and the code, not the reasoning behind it
            Reviewer-->>Builder: Pass, or block with reasons
        end
        Builder->>Builder: Fix what failed
    end
    Builder->>GitHub: Commit to main (releases nothing)
    GitHub->>GitHub: Repeat the checks on a clean machine
    end

    rect rgb(235, 250, 238)
    Note over You,Sites: 3. Try it (card: try, live, learned)
    Builder->>Sites: Send that version to the test site
    Builder->>You: Here is the link
    You->>Sites: Try it on your phone
    alt You accept
        You->>Builder: Accept
        Builder->>GitHub: Is this version green?
        GitHub-->>Builder: Yes (if not, it stops here)
        Builder->>You: May I release it? (yes/no prompt)
        You->>Sites: Yes: the same version goes live
        Builder->>Sites: Check the live site
        Builder->>You: May I mark it as accepted? (yes/no prompt)
        You->>Builder: Say what surprised you
    else You reject
        You->>Builder: Reject, and say why
        Builder->>You: Which check should have caught this?
        Note over You,Builder: Improve the check if you agree, then back to step 2
    end
    end
```

## Who does what

- **You** decide whether it is the right thing. You step in twice: approving the scenarios, which includes a yes to locking them, and trying the app.
- **The builder** is two Claudes. The one in the chat challenges your story and writes the scenarios and step definitions. A cheaper one (Sonnet) writes the app code.
- **The automatic checks** are programs. They have no opinions: something passes or it fails.
- **The reviewer** is a separate Claude that starts fresh each time. It judges the code against the story, and can block it. It does not judge whether the story is a good idea.

## The app and the factory

- **The app** is what players use: `app/`.
- **The spec** is your scenarios and their step definitions: `features/`. Locked.
- **The factory** is the checks, the reviewer and the locks: `factory/`, and the cheaper builder's instructions in `.claude/agents/`. Locked.

The lock is a sealed envelope around the exam questions. The builder can change its answers (the app), but not the questions (the spec and the factory). When the prompt asks you to lock something, ask yourself: did I agree to change the questions?
