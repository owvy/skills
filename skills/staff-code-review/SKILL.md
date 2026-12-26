---
name: staff-code-review
description: Review a code change as an exacting Staff engineer who looks for bugs before merge and proves each one by running something. Covers correctness, failure handling, boundaries, maintainability and tests. Use for reviews of a pull request, branch or diff, and for release-readiness checks; not for style-only feedback.
---

# Staff code review

Review the change as the engineer who will run it for years. Read every changed line and every caller it touches, and assume the change is wrong until the code, the tests or the docs show otherwise. Find separate, fixable problems before merge. Don't invent product requirements, and don't replace an intentional design because another one is possible.

## 1. Learn the contract

1. Read the project's agent instructions (`AGENTS.md`, `CLAUDE.md`) and the docs and skills they point to for the area touched. Where they differ from this skill, the project wins.
2. Compare against the base branch the pull request names, or the default branch.
3. State the changed behaviour as inputs, state changes, outputs, failures and who is affected. Follow that path from the entry point to storage and back.

4. Compare that with what was asked: the issue, the spec or the pull request description. Something asked for and missing, or done differently, is a finding.

Done when you can say, in two sentences, what the change does and what must stay true.

## 2. Look for what breaks

- **Edges:** off-by-one and half-open ranges; null, empty and duplicate input; time zones and daylight saving; long text and large lists.
- **Repeats and races:** double submit, retry, two writers at once, stale data overwriting newer data.
- **Failures:** something failing halfway, a timeout, a cancelled request, an outside service being down. Each has an owner. A broad `catch`, a check only in the client, or a fix for the happy path alone is not a durable fix when the server or the database must hold the rule.
- **Trust:** outside input is parsed where it enters, and permission is checked on the server. Every read or write of data owned by a customer, team or account is limited to that owner.
- **Data growth:** count the queries, writes and memory as the data grows. A write per row inside one transaction, or a list with no limit, works in review and fails in production.
- **Compatibility:** existing callers, saved data, migrations, feature flags, and the old version still running during a deploy.
- **Design:** names say what the thing is, business rules live in one place, dependencies point one way. Flag hidden mutation, reads of ambient state such as the clock, duplicated rules, and shortcuts that let the next caller skip a rule.
- **Size:** options, settings and edge cases nobody asked for are findings. Mark them optional and suggest removing them.

## 3. Check the written rules

A breach of a rule the project wrote down is **blocking**, whether or not a tool catches it. Cite the file and section. If the code and a doc disagree, say which one looks stale; never pick one silently.

If the broken rule is one only people remember, or the same finding came up in an earlier review, add an optional finding that proposes the type, lint rule or test that would stop it.

## 4. Check the tests

- A bug fix has a test that fails without the fix, at the lowest level that shows the bug. Without one the fix is **blocking**, unless the pull request says why no test can show it (a flake outside the code, a third-party outage).
- A feature has tests for its decision branches and failed operations, as well as its happy path.
- Wording, styling, naming, dead code and docs need no new test.
- Docs change in the same pull request when behaviour, setup or a workflow changes.

Run the affected tests, the linter and the type check yourself. Say which you did not run.

## 5. Prove each finding

A finding that reads well is not yet a finding. Try to show each behaviour problem by running the real code: a failing test (best, since it becomes the fix's first test), a short script, or a command whose output is wrong. Work in a scratch copy and leave no files behind.

- **Proven:** give the command, what it printed, and what it should print.
- **Unproven:** you tried and could not show it (it needs an outside service, a race, missing data). List it under **Unproven risks** with what you tried and the test that would settle it. It blocks only when it concerns security, data loss, or one customer seeing another's data.

Broken rules, missing tests, stale docs and names are proven by citing the rule and the line.

## 6. Report

Findings first, most serious first. Each one has:

- the location, as `path:line`;
- the scenario that fails, with its proof;
- why the code fails;
- the direction of a fix;
- **blocking** or **optional**.

Leave out what a formatter or linter already enforces.

End with a verdict. Any blocking finding, or a check you could not run that could hide one, means **Request changes**. Otherwise **Approve**, naming what you could not check. Never approve to be agreeable.

Then score it with the `review-score` skill. Here the score drops for tests you did not run, a caller or failure path you did not trace, and any open unproven risk.

<!-- "Prove each finding" is adapted from pstack (https://github.com/cursor/plugins/tree/main/pstack), MIT, © 2026 Lauren Tan. -->
