# Learnings

Raw material for writing. Newest last. "Owner" lines are the owner's own thoughts, "Factory" lines are drafted by Claude.

## 2026-12-31: Designing the factory, before any code

- **Owner:** Done should mean at least ready to be used by users.
- **Owner:** The software factory story is only focused on output, with nothing on outcome. Each feature needs a definition of success, and a way to track it from the get-go.
- **Owner:** The quality of what the factory makes can be followed through metadata, such as how often work bounces in test and whether build time goes up over time.
- **Factory:** The Claude Code article ends with "give Claude big tasks and let it run". This factory deliberately goes the other way, with small validated steps. Worth comparing once there is data.
- **What surprised you?**
  - The smaller step are still good work being done. In the first step the factory was about 230 lines of code. I did read it and understood it.
  - I deliberately took smaller steps and read the prompts more carefully.

## 2026-12-31: Story zero, built locally (draft)

- **Factory:** The page took two small steps. Nearly all the work was the machinery that checks it.
- **Factory:** The fresh reviewer blocked the first version of the factory itself, with four fair objections. One was that an extra settings file could quietly switch off a code check. None of the other sensors saw any of them.
- **Factory:** Deliberately breaking things showed why the reviewer is needed: a version number typed in by hand passes every scenario, and only the reviewer noticed.
- **Factory:** The lock shut out its own builder. A later improvement to the locks now has to wait for the owner, which is the point.
- **What surprised you?**
  - I had a hard time distinguish between the factory and the app. And that is probably as it should. The factory is grown to build my app - not to be generic.
  - I expect this to be better going forward.
  - Still not sure I understand the lock-ing mechanism.
  - Getting a visualized map of the factory made a lot of sense.
  - Markanban worked really well

## 2027-01-01: Story zero goes live (draft)

- **Factory:** The route works from start to end: approve, build, check, try on the test site, accept, release, check the live site.
- **Factory:** Vercel had its own opinion. It puts the first version of a new project straight on the live site, so our "try before live" rule needed an exception on its first day.
- **Factory:** The owner asked why approval needed a terminal command when everything else is a conversation. That led to a better design than the one the builder had made alone.
- **What surprised you?** This works better than having to paste commands.

## 2027-01-01: Only the owner moves the accepted marker (draft)

- **Factory:** The first test failed because the owner pressed yes by accident. The lock worked, but a yes/no prompt is only as good as the attention of the person answering it.
- **Factory:** Answering no stops the builder completely, until the owner says how to go on. That is a good default for a lock.
- **What surprised you?** VERY easy to become complacent and just press yes on everything.

## 2027-01-01: GitHub checks every commit (draft)

- **Factory:** The reviewer found a real hole that every other sensor missed. The release rule trusted a commit number that the builder typed in by hand, so unchecked code could have been released as checked.
- **Factory:** A promise ("only green goes live") became a rule the builder cannot quietly skip. The first draft was only a promise with a script around it.
- **Factory:** The builder closed the lock before the reviewer was done, so the owner had to open it twice. Review first, lock last.
- **What surprised you?** I would never have caught this. The factory really works.

## 2027-01-01: A cheaper builder (draft)

- **Factory:** The owner asked why the numbers needed a file of their own. They went onto the story cards instead, which was simpler.
- **Factory:** The reviewer skipped every document file, so it would never have seen the new builder's instructions. Instructions to an agent are part of the factory, also when they look like a document.
- **Factory:** The builder was refused three times, and twice blamed the wrong thing. The likely cause was one unnecessary line that the owner's own rules forbid. Without that line it went through.
- **Factory:** Whether cheaper is good enough is still unknown. The nickname story gives the first numbers.
- **What surprised you?** Still not sure about how this lock thing works. Need to read up on that.

## 2027-01-01: Watch code quality with fallow (draft)

- **Factory:** The owner asked for checks on GitHub that were already there. With this many changes in a day, the factory is hard to keep in your head, also for the one who owns it.
- **Factory:** Adding the check was quick. Most of the work was finding the ways around it: comments, a hidden plugin folder, and files that only look like tests. The reviewer found the last two.
- **Factory:** The reviewer does not find the same things every time. It passed a hole once and blocked it on the next run, after the owner had already approved. Suggestion: run it three times on factory changes before the owner opens the lock.
- **Factory:** Checking the whole project turned out simpler than comparing with the last version, because the project was still clean. That is a reason to add such a check early.
- **What surprised you?** (owner to fill in)
