# Quizzer: decisions

Working notes from the grilling session, started 2026-12-31. Nothing is built yet.

## Why this exists

A dark software factory: the owner writes user stories and Gherkin acceptance criteria, and never writes or reads code. Quizzer, a quiz app, is the example we learn from. The main purpose is to learn, and maybe to write about it. Easy and fun over complicated and professional.

## The factory

1. **The owner steps in twice per story.** Approve the Gherkin before the build, then try the running app and accept or reject it. One story at a time.
2. **Two questions, two owners.** "Building the right thing" is judged by the owner. "Building it right" is judged by the factory's sensors, and the owner decides what the sensors are.
3. **Start with four sensors:**
   - the approved Gherkin runs as real browser tests
   - all earlier scenarios still pass
   - basic automatic code checks (types, lint, known security holes, and since 2027-01-01 unused, duplicated or complicated code)
   - a fresh reviewer agent that did not write the code
4. **The factory grows from its misses.** For each rejected story or escaped bug, ask "which sensor should have caught this?" before fixing it. Sensor changes need the owner's approval, described in plain language.
5. **Small steps.** About five scenarios per story at most; above that the factory stops and proposes a split. It builds one scenario at a time, and everything must pass before the next begins.
6. **The factory challenges stories** before the owner approves them.
7. **Done means ready for users.** Finished stories land on a test site. Accepting releases that same code to the live site. We can return to the last accepted version.
8. **Story zero** is a "Hello quiz" page that travels all the way from approval to live.
9. **Stories start in the chat.** The owner describes, the factory challenges and drafts, the owner approves.
10. **Issues are markdown files in `board/`**, viewed with `npx markanban ./board`. Each feature is a swimlane, with a feature card holding its definition of success. Columns: idea, approve, building, try, live, learned.
11. **Scenarios live in `features/`**, apart from the cards, so approved ones can be locked while cards keep moving.
12. **The factory writes each move into the card's changelog** in markanban's format, because markanban only records moves made on the board itself. Its stats then give us lead time.

## Where it runs

- The owner's personal GitHub and Vercel accounts. No client or company data. Moving to Umain later stays possible.
- Test site is a Vercel preview, live site is Vercel production, each with its own data. Vercel rebuilds the code when a preview goes live, so the factory runs a quick check on the live site after each release.
- Previews require a Vercel login by default. That has to be opened up so phones can reach the test site.
- Vercel closes live connections after at most 5 minutes on the free plan, and its servers do not share memory. Phones must reconnect by themselves, and the game state lives in a database.
- Unchecked: whether the free plan's terms allow use at work events.
- Fallback: the owner can create projects in Umain's Vercel. Decide before the first event, or sooner if the free plan gets in the way.

## Stack

Chosen by Claude, since the owner does not read the code. Kept boring.

- Next.js and TypeScript: one app for phones, host and big screen, and it runs on Vercel.
- Playwright runs the Gherkin in a real browser, at phone size.
- TypeScript, ESLint, fallow and `npm audit` are the basic code checks.
- Fallow (`npm run check quality`) fails on unused code and packages, code written twice (also when only the names differ), circular dependencies, functions with more than 10 paths or that are hard to follow, and files over 300 lines. It judges the whole project, not only the latest change. The limits are in `.fallowrc.json`, which is locked.
- The reviewer is a separate Claude agent that gets the story and the change, not the builder's reasoning.
- No database until a story needs one.

## Outcome, not only output

The owner's observation: the software factory story today is only about output, and says nothing about outcome.

- Every feature (which may span several stories) has a definition of success.
- How we track it is defined from the start, not added afterwards.
- Asking about and defining this is part of the work on every story: each story names its feature and answers "does this need to record anything new?"
- Done and successful are separate states. A story is done when it is live. A feature stays open until its outcome is checked, then we keep, change or remove it.
- Signals are as real as possible. Some may be faked to keep moving; those are always labelled simulated and never mixed with real ones.

### Feature: play a live quiz together

- **Success, for now:** they stay to the end. At a real event, at least 80% of those who join also answer the last question. The 80% is a guess until the first event gives a baseline.
- **Listen for:** someone asks to play again or to host their own.
- **Tracking:** anonymous counts of joins and answers, no names.

### The factory itself

- **Goal:** learning. Each story teaches something about running a factory that is worth writing about. Kept in `LEARNINGS.md`; the owner adds one line per story on what surprised them.
- **Number:** trust. Stories are accepted without looking at the code, and rejections get rarer.
- **Health data, recorded automatically per story:** how often work bounces back and from which sensor, build time per scenario, time waiting for the owner (kept separate), rejections, and bugs found after release.
- These are for spotting trends, not targets for the factory to hit.

## The quiz app

- An admin (logged in) makes quizzes. Participants join without a login.
- Live and host-paced: big screen, host controls, everyone on their own phone.
- Individual play, Kahoot style: faster correct answers score more.
- First real test: a small, friendly group on a fixed date. Date not set.

## Assumptions, not confirmed

- Up to 50 people in one room, one quiz running at a time.
- The admin login and quiz editor wait until after the first event. Until then the owner supplies questions as plain text, and the host page has a secret link.
- After three failed attempts at the same scenario, the factory stops and explains the problem in plain language.

## Open

- The points formula. To be settled in the Gherkin for that story.
- The date and group for the first event.

## Running the factory

- `npm run check` runs all sensors side by side.
- `npm run prove` breaks copies of the project on purpose and checks that the sensors notice.
- `npm run approve` locks the scenarios and sensors as they are. The builder asks to run it, and Claude Code asks the owner yes or no in the chat.
- Known limit: the locks refuse the builder's normal editing tools and report any change afterwards. A builder set on cheating through other commands could still forge an approval.

## From story 1 on

Decided by the owner on 2026-12-31, after story zero mixed the two.

- **Factory changes and app changes go in separate stories**, so the board shows how much effort goes into each.
- **Step definitions before code.** `features/steps/` holds the step definitions, which turn the Gherkin sentences into browser actions (run by playwright-bdd). After the owner approves the scenarios, the chat writes the step definitions, the reviewer checks that they are honest, and the owner locks both together. Only then is app code written. Both are drafted in `drafts/`, and approving moves them into `features/`, which stays closed to the builder.
- **Trunk-based.** Work is committed straight to `main`, in small steps, without story branches.

## Who builds

- The chat challenges stories and writes the scenarios and step definitions. The `builder` subagent, on Sonnet, writes the app code, one scenario at a time. The reviewer stays on Sonnet.
- The chat runs the full `npm run check` after the builder. When an app story reaches "try", the chat adds a `## Build` section above the card's changelog, with four lines: built by, bounces (per sensor, or the owner), build time and tokens.
- Build time and tokens are added up from what Claude Code reports for each builder run. Tokens stand in for cost.

## Releasing

- Live site: https://jan27-quizzer.vercel.app, in the owner's personal Vercel space.
- Vercel is not connected to GitHub on purpose, so a commit to `main` never releases anything. `npm run testsite` sends one exact commit to the test site. `npm run release` puts that version live, but only if GitHub is green for its commit and the owner says yes in the prompt.
- GitHub repeats every check except the reviewer after each push, and refuses to rewrite or delete the history of `main`.
- The version number goes up with every release, so it is clear which one is being tried.
- Each test version gets its own address, open to anyone who has the link.
- **One exception, approved by the owner on 2027-01-01:** Vercel always puts the first version of a new project on the live site, so the hello page was live before it had been tried on the test site.

## Changing the factory itself

1. Prepare and test the change in a copy of the project, and let the reviewer pass it there.
2. The owner opens the lock: `! mv .claude/settings.json .claude/settings.off.json`
3. The builder brings in the tested files and closes the lock.
4. The builder runs `npm run approve`, and the owner says yes in the prompt.

Review first, lock last, so the owner only opens it once. When the owner answers no to a prompt, the builder stops and waits.

Suggested, not decided: a new marker for each accepted version, such as `accepted-0.1.1`, because GitHub's copy of the `accepted` marker cannot be moved without force. The reviewer uses the local one.
