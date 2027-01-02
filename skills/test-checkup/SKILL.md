---
name: test-checkup
description: Checks a whole test suite once in a while and reports which tests protect nothing, which are slow, and which to fix, speed up, merge, move or delete, with proof for each. Changes nothing until the owner agrees. Use when asked to review, clean up, prune or speed up existing tests, to find useless, slow or skipped tests, or to say whether the tests would really catch a bug; not for writing tests for a new change.
---

# Test checkup

Find out what the suite really protects, what it costs, and what to change. A test is worth keeping when it fails if the behaviour breaks and nothing else would. Deleting is the smallest part of this job: a test that looks like protection and isn't does more harm than a useless one.

**Report first.** Change no test, open no pull request and set no number of tests to remove until the owner has read the report and agreed. A target makes good tests look deletable. Work in a scratch copy, and leave the repository as you found it.

## 1. Measure

1. Read the project's agent instructions, its test config and its CI files. Note which suites CI really runs, and whether its last runs finished.
2. Run every suite once with a machine-readable report. Write down the count, the time, the failures, the flaky tests and the **skipped** ones.
3. Run nothing heavy beside a browser suite. A server that runs out of memory fails every test after it. Rerun those alone before you call anything broken.
4. Compare the time of the whole run with the sum of the test bodies. The difference is setup: imports, starting a database, migrations, starting a server.

Done when you can say how many tests there are, how long they take, where the time goes and what didn't run.

## 2. Look for false protection

This comes first, because it's where the bugs get through.

- **Tests that don't run.** For each skip, ask whether its condition can still come true. A date that has passed, a promotion that ended, an environment variable no CI job sets, and a platform nobody runs all mean "never". Make it run, then judge it.
- **Tests that can't see the failure.** The stand-in behaves better than the real thing: an embedded database with one connection can't show a race, and a mock can return what the real service never would.
- **Limits that hide the bug.** An earlier guard stops the test before it reaches the rule it names, such as a one-use code in a test about counting twice.
- **Expected values from the code under test**, or from a copy of its formula. Use a known value instead.
- **"This never happens"** with no case beside it where it does happen.
- **Names that promise more than they check.** Judge the assertions, not the title.

**Break the code behind everything that matters**, also where nobody wants to delete a test: money, private data, permissions, deleting data, races, and every bug that was fixed before. Use [break-the-code.md](break-the-code.md). If everything stays green, you found a hole.

## 3. Look for lost time

Fix shared setup before single tests: it's paid by every file.

- The same database, server or fixture built again in each file: build it once, then copy or reset it.
- Heavy imports for a small function.
- Real waiting: use a fake clock or wait for the event.
- Being slow is no reason to delete. If nothing else would catch the break, make the test faster or leave it.

Try the best idea in the scratch copy. Run before and after in turn, at least twice each, on the same machine, with every test passing. Report seconds, not guesses.

## 4. Judge the rest

Look for copies of another test, cases that all take the same path, checks of private functions or internal calls, checks that a constant is itself, and code that exists only for a test.

Before you judge a test, read all of it, the code it covers, the tests near it, and why it was added. Then give one verdict:

| Verdict      | When                                                                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Keep**     | It's the only one that catches something, or you aren't sure.                                                                                                        |
| **Fix**      | It should protect something and doesn't.                                                                                                                             |
| **Speed up** | It's worth keeping and costs too much.                                                                                                                               |
| **Merge**    | Another test does almost the same. Say which one stays and which checks move into it.                                                                                |
| **Move**     | It's in the wrong file, or at the wrong level: a browser test for a rule a unit test can show, or a unit test with a fake for something only the real service shows. |
| **Delete**   | You can name the test that catches the same break, and you saw it fail.                                                                                              |

Be strict with tests for money, private data and past bugs: they stay unless the proof is complete. A small overlap there is cheap.

Two tests can look the same and differ in one detail, such as a screen width where the layout changes. Look for that detail before you write "merge".

## 5. Report

Lead with what matters, in this order:

1. **Now:** how many tests, how long, the slowest, what didn't run.
2. **Fix, speed up, delete, merge, move.** Each one has the test, the reason and the proof: what you broke and what noticed.
3. **Keep, although it looks redundant,** so nobody deletes it next time.
4. **The gain** if all is accepted, in seconds, number of tests and holes closed. If deleting gains almost nothing, say so.
5. **Not checked:** what you didn't read or run, and verdicts without proof. An unproven delete is not a delete.

## 6. After the owner agrees

- Put the fixes and the speed-up first, and deletions in the same change only when they are few.
- Break the code again: each fixed test must fail now. Each test named as the one that stays must still fail too.
- Delete helpers, fixtures and exports that only the deleted tests used.
- Run what's left in random order, or each changed file alone, to find a test that needed a deleted one to run first.
- When the same kind of bad test keeps coming back, propose a rule or a check that stops it.

<!-- The list of bad tests and the rule to name the test that stays are adapted from `test-audit` by mblode (https://github.com/mblode/agent-skills) and OpenClaw (https://github.com/openclaw/openclaw), MIT, © 2026 Matthew Blode, © 2026 OpenClaw Foundation. -->
