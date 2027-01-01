# How a story gets built

```mermaid
sequenceDiagram
    actor You as You (owner)
    participant Builder as Builder (Claude in the chat)
    participant Checks as Automatic checks
    participant Reviewer as Reviewer (a separate Claude)

    rect rgb(235, 243, 255)
    Note over You,Reviewer: 1. Agree on the story (card: idea, approve)
    You->>Builder: Describe the story
    Builder->>You: Challenge it, draft the scenarios
    You->>Builder: Approve the scenarios
    Note over You,Checks: Scenarios are locked
    end

    rect rgb(255, 247, 230)
    Note over You,Reviewer: 2. Build it (card: building)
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
    end

    rect rgb(235, 250, 238)
    Note over You,Reviewer: 3. Try it (card: try, live, learned)
    Builder->>You: Ready to try
    alt You accept
        You->>Builder: Accept
        Builder->>You: Release it (not built yet)
        You->>Builder: Say what surprised you
    else You reject
        You->>Builder: Reject, and say why
        Builder->>You: Which check should have caught this?
        Note over You,Builder: Improve the check if you agree, then back to step 2
    end
    end
```

## Who does what

- **You** decide whether it is the right thing. You step in twice: approving the scenarios and trying the app.
- **The builder** challenges your story, then writes the code.
- **The automatic checks** are programs. They have no opinions: something passes or it fails.
- **The reviewer** is a separate Claude that starts fresh each time. It judges the code against the story, and can block it. It does not judge whether the story is a good idea.
